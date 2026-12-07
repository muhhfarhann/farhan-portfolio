"""
Custom Convolutional Neural Network (CNN) — Designed & Trained from Scratch in Pure NumPy on MNIST.
Architecture:
  Input(1, 28, 28)
  -> Conv2D(1 -> 8, 3x3) -> ReLU -> MaxPool2D(2x2)   [Output: 8 x 13 x 13]
  -> Conv2D(8 -> 12, 3x3) -> ReLU -> MaxPool2D(2x2)  [Output: 12 x 5 x 5]
  -> Flatten(300) -> Dense(32, ReLU) -> Dense(10, Softmax)
"""

from __future__ import annotations

import json
import math
import time
import urllib.request
from pathlib import Path

import numpy as np

ROOT_DIR = Path(__file__).resolve().parent.parent
MNIST_PATH = Path(__file__).resolve().parent / "data" / "mnist.npz"
MNIST_URL = "https://storage.googleapis.com/tensorflow/tf-keras-datasets/mnist.npz"
OUTPUT_PATH = ROOT_DIR / "farhan-frontend" / "public" / "ml" / "cnn-mnist-model.json"


def load_mnist() -> tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    MNIST_PATH.parent.mkdir(parents=True, exist_ok=True)
    if not MNIST_PATH.exists():
        print(f"Downloading MNIST dataset to {MNIST_PATH}...")
        urllib.request.urlretrieve(MNIST_URL, MNIST_PATH)

    with np.load(MNIST_PATH) as data:
        x_train = data["x_train"].astype(np.float32) / 255.0
        y_train = data["y_train"].astype(np.int64)
        x_test = data["x_test"].astype(np.float32) / 255.0
        y_test = data["y_test"].astype(np.int64)

    return x_train[:, None, :, :], y_train, x_test[:, None, :, :], y_test


def im2col_3x3(x: np.ndarray) -> np.ndarray:
    """Extract 3x3 patches with stride=1, padding=0 -> shape (N * H_out * W_out, C * 9)."""
    n, c, h, w = x.shape
    h_out, w_out = h - 2, w - 2
    s_n, s_c, s_h, s_w = x.strides
    windows = np.lib.stride_tricks.as_strided(
        x,
        shape=(n, h_out, w_out, c, 3, 3),
        strides=(s_n, s_h, s_w, s_c, s_h, s_w),
    )
    return windows.reshape(n * h_out * w_out, c * 9)


def col2im_3x3(cols: np.ndarray, x_shape: tuple[int, int, int, int]) -> np.ndarray:
    n, c, h, w = x_shape
    h_out, w_out = h - 2, w - 2
    patches = cols.reshape(n, h_out, w_out, c, 3, 3)
    dx = np.zeros(x_shape, dtype=np.float32)
    for ky in range(3):
        for kx in range(3):
            dx[:, :, ky : ky + h_out, kx : kx + w_out] += patches[:, :, :, :, ky, kx].transpose(0, 3, 1, 2)
    return dx


class Conv2D3x3:
    def __init__(self, in_ch: int, out_ch: int, rng: np.random.Generator) -> None:
        fan_in = in_ch * 9
        self.W = rng.normal(0.0, math.sqrt(2.0 / fan_in), size=(out_ch, in_ch, 3, 3)).astype(np.float32)
        self.b = np.zeros((out_ch,), dtype=np.float32)
        self.in_ch = in_ch
        self.out_ch = out_ch

    def forward(self, x: np.ndarray) -> tuple[np.ndarray, tuple]:
        n, _, h, w = x.shape
        h_out, w_out = h - 2, w - 2
        cols = im2col_3x3(x)  # (N*H_out*W_out, C*9)
        w_mat = self.W.reshape(self.out_ch, -1).T  # (C*9, out_ch)
        out = cols @ w_mat + self.b  # (N*H_out*W_out, out_ch)
        out = out.reshape(n, h_out, w_out, self.out_ch).transpose(0, 3, 1, 2)
        return out, (x.shape, cols)

    def backward(self, dout: np.ndarray, cache: tuple) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
        x_shape, cols = cache
        n, c_out, h_out, w_out = dout.shape
        dout_flat = dout.transpose(0, 2, 3, 1).reshape(n * h_out * w_out, c_out)

        db = np.sum(dout_flat, axis=0)
        dw_mat = cols.T @ dout_flat  # (C*9, out_ch)
        dW = dw_mat.T.reshape(self.W.shape)

        w_mat = self.W.reshape(self.out_ch, -1)  # (out_ch, C*9)
        dcols = dout_flat @ w_mat  # (N*H_out*W_out, C*9)
        dx = col2im_3x3(dcols, x_shape)
        return dx, dW, db


class MaxPool2x2:
    def forward(self, x: np.ndarray) -> tuple[np.ndarray, tuple]:
        n, c, h, w = x.shape
        h_even = (h // 2) * 2
        w_even = (w // 2) * 2
        x_crop = x[:, :, :h_even, :w_even]
        reshaped = x_crop.reshape(n, c, h_even // 2, 2, w_even // 2, 2)
        out = reshaped.max(axis=(3, 5))
        return out, (x.shape, x_crop, out)

    def backward(self, dout: np.ndarray, cache: tuple) -> np.ndarray:
        x_shape, x_crop, out = cache
        n, c, h_even, w_even = x_crop.shape
        reshaped = x_crop.reshape(n, c, h_even // 2, 2, w_even // 2, 2)
        max_expanded = out[:, :, :, None, :, None]
        mask = reshaped == max_expanded
        # Break ties cleanly by dividing gradient across max positions
        mask_sum = np.maximum(mask.sum(axis=(3, 5), keepdims=True), 1.0)
        d_reshaped = (mask / mask_sum) * dout[:, :, :, None, :, None]
        dx = np.zeros(x_shape, dtype=np.float32)
        dx[:, :, :h_even, :w_even] = d_reshaped.reshape(n, c, h_even, w_even)
        return dx


class Dense:
    def __init__(self, in_dim: int, out_dim: int, rng: np.random.Generator) -> None:
        self.W = rng.normal(0.0, math.sqrt(2.0 / in_dim), size=(in_dim, out_dim)).astype(np.float32)
        self.b = np.zeros((out_dim,), dtype=np.float32)

    def forward(self, x: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
        return x @ self.W + self.b, x

    def backward(self, dout: np.ndarray, x: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
        dW = x.T @ dout
        db = np.sum(dout, axis=0)
        dx = dout @ self.W.T
        return dx, dW, db


class CustomCNN:
    def __init__(self, seed: int = 42) -> None:
        rng = np.random.default_rng(seed)
        self.conv1 = Conv2D3x3(1, 8, rng)
        self.pool1 = MaxPool2x2()
        self.conv2 = Conv2D3x3(8, 12, rng)
        self.pool2 = MaxPool2x2()
        self.fc1 = Dense(12 * 5 * 5, 32, rng)
        self.fc2 = Dense(32, 10, rng)

        self.param_refs = [
            ("conv1.W", self.conv1, "W"),
            ("conv1.b", self.conv1, "b"),
            ("conv2.W", self.conv2, "W"),
            ("conv2.b", self.conv2, "b"),
            ("fc1.W", self.fc1, "W"),
            ("fc1.b", self.fc1, "b"),
            ("fc2.W", self.fc2, "W"),
            ("fc2.b", self.fc2, "b"),
        ]
        self.m = {name: np.zeros_like(getattr(obj, attr)) for name, obj, attr in self.param_refs}
        self.v = {name: np.zeros_like(getattr(obj, attr)) for name, obj, attr in self.param_refs}
        self.t = 0

    def forward(self, x: np.ndarray) -> tuple[np.ndarray, dict]:
        c1, c1_cache = self.conv1.forward(x)
        r1 = np.maximum(0.0, c1)
        p1, p1_cache = self.pool1.forward(r1)

        c2, c2_cache = self.conv2.forward(p1)
        r2 = np.maximum(0.0, c2)
        p2, p2_cache = self.pool2.forward(r2)

        flat_shape = p2.shape
        flat = p2.reshape(x.shape[0], -1)

        z1, fc1_cache = self.fc1.forward(flat)
        a1 = np.maximum(0.0, z1)
        logits, fc2_cache = self.fc2.forward(a1)

        shifted = logits - np.max(logits, axis=1, keepdims=True)
        exp_l = np.exp(shifted)
        probs = exp_l / np.sum(exp_l, axis=1, keepdims=True)

        cache = {
            "c1": c1,
            "c1_cache": c1_cache,
            "p1_cache": p1_cache,
            "c2": c2,
            "c2_cache": c2_cache,
            "p2_cache": p2_cache,
            "flat_shape": flat_shape,
            "z1": z1,
            "fc1_cache": fc1_cache,
            "fc2_cache": fc2_cache,
            "probs": probs,
        }
        return probs, cache

    def train_step(self, x: np.ndarray, y: np.ndarray, lr: float = 0.003) -> tuple[float, float]:
        probs, cache = self.forward(x)
        n = x.shape[0]

        clipped = np.clip(probs[np.arange(n), y], 1e-7, 1.0)
        loss = float(-np.mean(np.log(clipped)))
        acc = float(np.mean(np.argmax(probs, axis=1) == y))

        dlogits = probs.copy()
        dlogits[np.arange(n), y] -= 1.0
        dlogits /= n

        da1, dfc2_W, dfc2_b = self.fc2.backward(dlogits, cache["fc2_cache"])
        dz1 = da1 * (cache["z1"] > 0)
        dflat, dfc1_W, dfc1_b = self.fc1.backward(dz1, cache["fc1_cache"])

        dp2 = dflat.reshape(cache["flat_shape"])
        dr2 = self.pool2.backward(dp2, cache["p2_cache"])
        dc2 = dr2 * (cache["c2"] > 0)
        dp1, dc2_W, dc2_b = self.conv2.backward(dc2, cache["c2_cache"])

        dr1 = self.pool1.backward(dp1, cache["p1_cache"])
        dc1 = dr1 * (cache["c1"] > 0)
        _, dc1_W, dc1_b = self.conv1.backward(dc1, cache["c1_cache"])

        grads = {
            "conv1.W": dc1_W,
            "conv1.b": dc1_b,
            "conv2.W": dc2_W,
            "conv2.b": dc2_b,
            "fc1.W": dfc1_W,
            "fc1.b": dfc1_b,
            "fc2.W": dfc2_W,
            "fc2.b": dfc2_b,
        }

        self.t += 1
        beta1, beta2, eps = 0.9, 0.999, 1e-8
        for name, obj, attr in self.param_refs:
            g = grads[name]
            self.m[name] = beta1 * self.m[name] + (1.0 - beta1) * g
            self.v[name] = beta2 * self.v[name] + (1.0 - beta2) * (g ** 2)
            m_hat = self.m[name] / (1.0 - beta1 ** self.t)
            v_hat = self.v[name] / (1.0 - beta2 ** self.t)
            val = getattr(obj, attr) - lr * m_hat / (np.sqrt(v_hat) + eps)
            setattr(obj, attr, val.astype(np.float32))

        return loss, acc

    def evaluate(self, x: np.ndarray, y: np.ndarray, batch_size: int = 512) -> float:
        correct = 0
        for start in range(0, len(x), batch_size):
            xb = x[start : start + batch_size]
            yb = y[start : start + batch_size]
            probs, _ = self.forward(xb)
            correct += int(np.sum(np.argmax(probs, axis=1) == yb))
        return correct / len(x)


def main() -> None:
    x_train, y_train, x_test, y_test = load_mnist()
    print(f"Loaded MNIST: train={x_train.shape}, test={x_test.shape}")

    cnn = CustomCNN(seed=42)
    epochs = 6
    batch_size = 128
    rng = np.random.default_rng(42)

    start_time = time.time()
    final_train_loss = 0.0
    test_acc = 0.0

    for epoch in range(1, epochs + 1):
        ep_start = time.time()
        perm = rng.permutation(len(x_train))
        ep_losses: list[float] = []
        ep_accs: list[float] = []

        for start in range(0, len(x_train), batch_size):
            idx = perm[start : start + batch_size]
            loss, acc = cnn.train_step(x_train[idx], y_train[idx], lr=0.003)
            ep_losses.append(loss)
            ep_accs.append(acc)

        final_train_loss = float(np.mean(ep_losses))
        train_acc = float(np.mean(ep_accs))
        test_acc = cnn.evaluate(x_test, y_test)
        print(
            f"Epoch {epoch}/{epochs} ({time.time() - ep_start:.1f}s) | "
            f"Loss: {final_train_loss:.4f} | Train Acc: {train_acc * 100:.2f}% | "
            f"Test Acc (10k): {test_acc * 100:.2f}%"
        )

    total_time = time.time() - start_time

    def round_arr(arr: np.ndarray) -> list:
        return np.round(arr.astype(np.float64), 5).tolist()

    total_params = sum(int(getattr(obj, attr).size) for _, obj, attr in cnn.param_refs)
    payload = {
        "modelName": "Farhan Digit CNN (Trained from Scratch)",
        "architecture": "Input(1x28x28) -> Conv2D(8,3x3)+ReLU -> MaxPool(2x2) -> Conv2D(12,3x3)+ReLU -> MaxPool(2x2) -> Dense(32,ReLU) -> Dense(10,Softmax)",
        "weights": {
            "conv1W": round_arr(cnn.conv1.W),
            "conv1b": round_arr(cnn.conv1.b),
            "conv2W": round_arr(cnn.conv2.W),
            "conv2b": round_arr(cnn.conv2.b),
            "fc1W": round_arr(cnn.fc1.W),
            "fc1b": round_arr(cnn.fc1.b),
            "fc2W": round_arr(cnn.fc2.W),
            "fc2b": round_arr(cnn.fc2.b),
        },
        "metrics": {
            "dataset": "MNIST Handwritten Digits (60,000 train / 10,000 test)",
            "epochs": epochs,
            "testAccuracy": round(test_acc * 100, 2),
            "finalTrainLoss": round(final_train_loss, 4),
            "totalParameters": total_params,
            "trainingTimeSeconds": round(total_time, 1),
        },
    }

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(json.dumps(payload, separators=(",", ":")), encoding="utf-8")
    size_kb = OUTPUT_PATH.stat().st_size / 1024.0
    print(f"Exported custom CNN model to {OUTPUT_PATH} ({size_kb:.1f} KB, {total_params} params)")


if __name__ == "__main__":
    main()
