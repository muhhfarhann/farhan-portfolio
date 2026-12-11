export interface CnnWeights {
  conv1W: number[][][][]; // [8][1][3][3]
  conv1b: number[];       // [8]
  conv2W: number[][][][]; // [12][8][3][3]
  conv2b: number[];       // [12]
  fc1W: number[][];       // [300][32]
  fc1b: number[];         // [32]
  fc2W: number[][];       // [32][10]
  fc2b: number[];         // [10]
}

export interface CnnModelPayload {
  modelName: string;
  architecture: string;
  weights: CnnWeights;
  metrics: {
    dataset: string;
    epochs: number;
    testAccuracy: number;
    finalTrainLoss: number;
    totalParameters: number;
    trainingTimeSeconds: number;
  };
}

export interface BoundingBox {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface CnnInferenceResult {
  prediction: number;
  confidence: number;
  probabilities: number[];
  preprocessed28x28: Float32Array;
  conv1Maps: Float32Array[]; // 8 maps of 26x26
  conv2Maps: Float32Array[]; // 12 maps of 11x11
  inferenceMs: number;
}

export interface SegmentedDigitResult {
  box: BoundingBox;
  inference: CnnInferenceResult;
}

export interface MultiDigitInferenceResult {
  combinedText: string;
  averageConfidence: number;
  digits: SegmentedDigitResult[];
  totalInferenceMs: number;
}

/**
 * Normalize raw canvas grayscale intensities [0..1] (w x h) into MNIST-format 28x28:
 * crop bounding box -> scale longest side to 20px -> center by center-of-mass in 28x28.
 */
export function preprocessCanvasTo28x28(
  raw: Float32Array,
  width: number,
  height: number,
): Float32Array | null {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (raw[y * width + x] > 0.08) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return null;
  }

  const boxW = maxX - minX + 1;
  const boxH = maxY - minY + 1;
  const maxSide = Math.max(boxW, boxH);
  const scale = 20.0 / maxSide;
  const scaledW = Math.max(1, Math.round(boxW * scale));
  const scaledH = Math.max(1, Math.round(boxH * scale));

  const patch = new Float32Array(28 * 28);
  const startX = Math.floor((28 - scaledW) / 2);
  const startY = Math.floor((28 - scaledH) / 2);

  // Bilinear sampling from raw bounding box into centered 20x20 region
  for (let py = 0; py < scaledH; py++) {
    const srcY = minY + (py + 0.5) / scale - 0.5;
    const y0 = Math.max(0, Math.min(height - 1, Math.floor(srcY)));
    const y1 = Math.max(0, Math.min(height - 1, y0 + 1));
    const wy = Math.max(0, Math.min(1, srcY - y0));

    for (let px = 0; px < scaledW; px++) {
      const srcX = minX + (px + 0.5) / scale - 0.5;
      const x0 = Math.max(0, Math.min(width - 1, Math.floor(srcX)));
      const x1 = Math.max(0, Math.min(width - 1, x0 + 1));
      const wx = Math.max(0, Math.min(1, srcX - x0));

      const v00 = raw[y0 * width + x0];
      const v01 = raw[y0 * width + x1];
      const v10 = raw[y1 * width + x0];
      const v11 = raw[y1 * width + x1];

      const val =
        (v00 * (1 - wx) + v01 * wx) * (1 - wy) +
        (v10 * (1 - wx) + v11 * wx) * wy;

      const dstY = startY + py;
      const dstX = startX + px;
      if (dstY >= 0 && dstY < 28 && dstX >= 0 && dstX < 28) {
        patch[dstY * 28 + dstX] = Math.min(1, Math.max(0, val));
      }
    }
  }

  // Shift by center of mass so centroid aligns with (13.5, 13.5)
  let mass = 0;
  let sumX = 0;
  let sumY = 0;
  for (let y = 0; y < 28; y++) {
    for (let x = 0; x < 28; x++) {
      const v = patch[y * 28 + x];
      mass += v;
      sumX += x * v;
      sumY += y * v;
    }
  }

  if (mass <= 1e-6) return null;

  const shiftX = Math.round(13.5 - sumX / mass);
  const shiftY = Math.round(13.5 - sumY / mass);

  const out = new Float32Array(28 * 28);
  for (let y = 0; y < 28; y++) {
    for (let x = 0; x < 28; x++) {
      const srcY = y - shiftY;
      const srcX = x - shiftX;
      if (srcY >= 0 && srcY < 28 && srcX >= 0 && srcX < 28) {
        out[y * 28 + x] = patch[srcY * 28 + srcX];
      }
    }
  }

  return out;
}

function conv2dRelu(
  inputs: Float32Array[],
  inH: number,
  inW: number,
  weights: number[][][][],
  bias: number[],
): { maps: Float32Array[]; outH: number; outW: number } {
  const outCh = weights.length;
  const inCh = inputs.length;
  const outH = inH - 2;
  const outW = inW - 2;
  const maps: Float32Array[] = [];

  for (let oc = 0; oc < outCh; oc++) {
    const outMap = new Float32Array(outH * outW);
    const b = bias[oc];
    const wOc = weights[oc];

    for (let y = 0; y < outH; y++) {
      for (let x = 0; x < outW; x++) {
        let sum = b;
        for (let ic = 0; ic < inCh; ic++) {
          const inp = inputs[ic];
          const wIc = wOc[ic];
          for (let ky = 0; ky < 3; ky++) {
            const rowOffset = (y + ky) * inW + x;
            const wRow = wIc[ky];
            sum +=
              inp[rowOffset] * wRow[0] +
              inp[rowOffset + 1] * wRow[1] +
              inp[rowOffset + 2] * wRow[2];
          }
        }
        outMap[y * outW + x] = sum > 0 ? sum : 0;
      }
    }
    maps.push(outMap);
  }

  return { maps, outH, outW };
}

function maxPool2x2(
  inputs: Float32Array[],
  inH: number,
  inW: number,
): { maps: Float32Array[]; outH: number; outW: number } {
  const outH = Math.floor(inH / 2);
  const outW = Math.floor(inW / 2);
  const maps: Float32Array[] = [];

  for (let c = 0; c < inputs.length; c++) {
    const inp = inputs[c];
    const outMap = new Float32Array(outH * outW);
    for (let y = 0; y < outH; y++) {
      const sy = y * 2;
      for (let x = 0; x < outW; x++) {
        const sx = x * 2;
        const v0 = inp[sy * inW + sx];
        const v1 = inp[sy * inW + sx + 1];
        const v2 = inp[(sy + 1) * inW + sx];
        const v3 = inp[(sy + 1) * inW + sx + 1];
        outMap[y * outW + x] = Math.max(v0, v1, v2, v3);
      }
    }
    maps.push(outMap);
  }

  return { maps, outH, outW };
}

export function runCnnInference(
  input28x28: Float32Array,
  model: CnnModelPayload,
): CnnInferenceResult {
  const t0 = performance.now();
  const { conv1W, conv1b, conv2W, conv2b, fc1W, fc1b, fc2W, fc2b } =
    model.weights;

  // Block 1: Conv2D(1->8, 3x3)+ReLU -> MaxPool2D(2x2)
  const c1 = conv2dRelu([input28x28], 28, 28, conv1W, conv1b);
  const p1 = maxPool2x2(c1.maps, c1.outH, c1.outW); // 8 x 13 x 13

  // Block 2: Conv2D(8->12, 3x3)+ReLU -> MaxPool2D(2x2)
  const c2 = conv2dRelu(p1.maps, p1.outH, p1.outW, conv2W, conv2b);
  const p2 = maxPool2x2(c2.maps, c2.outH, c2.outW); // 12 x 5 x 5

  // Flatten 12 x 5 x 5 -> 300
  const flatLen = p2.maps.length * p2.outH * p2.outW;
  const flat = new Float32Array(flatLen);
  let ptr = 0;
  for (let c = 0; c < p2.maps.length; c++) {
    flat.set(p2.maps[c], ptr);
    ptr += p2.outH * p2.outW;
  }

  // Dense 1: 300 -> 32 + ReLU
  const h1 = new Float32Array(fc1b.length);
  for (let j = 0; j < fc1b.length; j++) {
    let sum = fc1b[j];
    for (let i = 0; i < flatLen; i++) {
      const f = flat[i];
      if (f !== 0) {
        sum += f * fc1W[i][j];
      }
    }
    h1[j] = sum > 0 ? sum : 0;
  }

  // Dense 2: 32 -> 10 + Softmax
  const logits = new Array<number>(fc2b.length);
  for (let k = 0; k < fc2b.length; k++) {
    let sum = fc2b[k];
    for (let j = 0; j < h1.length; j++) {
      if (h1[j] !== 0) {
        sum += h1[j] * fc2W[j][k];
      }
    }
    logits[k] = sum;
  }

  const maxLogit = Math.max(...logits);
  const exps = logits.map((v) => Math.exp(v - maxLogit));
  const sumExp = exps.reduce((a, b) => a + b, 0);
  const probabilities = exps.map((v) => v / sumExp);

  let prediction = 0;
  let bestProb = -1;
  for (let i = 0; i < probabilities.length; i++) {
    if (probabilities[i] > bestProb) {
      bestProb = probabilities[i];
      prediction = i;
    }
  }

  const inferenceMs = Math.round((performance.now() - t0) * 100) / 100;

  return {
    prediction,
    confidence: Math.round(bestProb * 1000) / 10,
    probabilities,
    preprocessed28x28: input28x28,
    conv1Maps: c1.maps,
    conv2Maps: c2.maps,
    inferenceMs,
  };
}

/**
 * Segment multi-digit canvas strokes via 8-connected component labeling +
 * horizontal-overlap stroke merging (e.g. detached top bar on '5'), then classify left-to-right.
 */
export function segmentAndPredictCanvas(
  raw: Float32Array,
  width: number,
  height: number,
  model: CnnModelPayload,
): MultiDigitInferenceResult | null {
  const tStart = performance.now();
  const totalPixels = width * height;
  const visited = new Uint8Array(totalPixels);
  const queue = new Int32Array(totalPixels);

  interface RawComponent {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
    area: number;
  }

  const components: RawComponent[] = [];
  const threshold = 0.1;

  for (let startY = 0; startY < height; startY++) {
    for (let startX = 0; startX < width; startX++) {
      const startIdx = startY * width + startX;
      if (visited[startIdx] || raw[startIdx] <= threshold) continue;

      visited[startIdx] = 1;
      let head = 0;
      let tail = 0;
      queue[tail++] = startIdx;

      let minX = startX;
      let maxX = startX;
      let minY = startY;
      let maxY = startY;
      let area = 0;

      while (head < tail) {
        const idx = queue[head++];
        const cy = Math.floor(idx / width);
        const cx = idx - cy * width;
        area++;

        if (cx < minX) minX = cx;
        if (cx > maxX) maxX = cx;
        if (cy < minY) minY = cy;
        if (cy > maxY) maxY = cy;

        for (let dy = -1; dy <= 1; dy++) {
          const ny = cy + dy;
          if (ny < 0 || ny >= height) continue;
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nx = cx + dx;
            if (nx < 0 || nx >= width) continue;
            const nIdx = ny * width + nx;
            if (!visited[nIdx] && raw[nIdx] > threshold) {
              visited[nIdx] = 1;
              queue[tail++] = nIdx;
            }
          }
        }
      }

      if (area >= 12) {
        components.push({ minX, minY, maxX, maxY, area });
      }
    }
  }

  if (components.length === 0) return null;

  components.sort((a, b) => a.minX - b.minX);

  // Merge components that belong to the same digit (vertical stroke overlap)
  const merged: BoundingBox[] = [];
  for (const comp of components) {
    let attached = false;
    for (const box of merged) {
      const overlap = Math.min(box.maxX, comp.maxX) - Math.max(box.minX, comp.minX) + 1;
      const minW = Math.min(box.maxX - box.minX + 1, comp.maxX - comp.minX + 1);
      if (overlap > 0 && overlap / Math.max(1, minW) >= 0.42) {
        box.minX = Math.min(box.minX, comp.minX);
        box.minY = Math.min(box.minY, comp.minY);
        box.maxX = Math.max(box.maxX, comp.maxX);
        box.maxY = Math.max(box.maxY, comp.maxY);
        attached = true;
        break;
      }
    }
    if (!attached) {
      merged.push({
        minX: comp.minX,
        minY: comp.minY,
        maxX: comp.maxX,
        maxY: comp.maxY,
      });
    }
  }

  merged.sort((a, b) => a.minX - b.minX);
  const cappedBoxes = merged.slice(0, 12);

  const digits: SegmentedDigitResult[] = [];
  for (const box of cappedBoxes) {
    const pad = 2;
    const x0 = Math.max(0, box.minX - pad);
    const y0 = Math.max(0, box.minY - pad);
    const x1 = Math.min(width - 1, box.maxX + pad);
    const y1 = Math.min(height - 1, box.maxY + pad);
    const subW = x1 - x0 + 1;
    const subH = y1 - y0 + 1;

    const subRaw = new Float32Array(subW * subH);
    for (let sy = 0; sy < subH; sy++) {
      const srcRow = (y0 + sy) * width + x0;
      const dstRow = sy * subW;
      for (let sx = 0; sx < subW; sx++) {
        subRaw[dstRow + sx] = raw[srcRow + sx];
      }
    }

    const norm28 = preprocessCanvasTo28x28(subRaw, subW, subH);
    if (!norm28) continue;

    const inference = runCnnInference(norm28, model);
    digits.push({ box, inference });
  }

  if (digits.length === 0) return null;

  const combinedText = digits.map((d) => String(d.inference.prediction)).join("");
  const avgConf =
    digits.reduce((acc, d) => acc + d.inference.confidence, 0) / digits.length;
  const totalInferenceMs = Math.round((performance.now() - tStart) * 100) / 100;

  return {
    combinedText,
    averageConfidence: Math.round(avgConf * 10) / 10,
    digits,
    totalInferenceMs,
  };
}
