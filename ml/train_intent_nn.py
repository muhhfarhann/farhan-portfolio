"""
Custom NLP Intent Classifier Neural Network — Trained from Scratch in Pure NumPy.
Architecture:
  TF-IDF (Word Unigram + Bigram + Char 4-gram) -> Dense(48, ReLU) -> Dense(24, ReLU) -> Dense(8, Softmax)
Optimizer: Adam with L2 weight decay and Cross-Entropy loss.
"""

from __future__ import annotations

import json
import math
import re
from collections import Counter
from pathlib import Path

import numpy as np

ROOT_DIR = Path(__file__).resolve().parent.parent
DATASET_PATH = Path(__file__).resolve().parent / "data" / "intent_dataset.json"
OUTPUT_PATH = ROOT_DIR / "farhan-frontend" / "lib" / "ml" / "intent-model.json"

CHAR_NGRAM_WEIGHT = 0.55


def tokenize(text: str) -> list[str]:
    """Extract word unigrams, word bigrams, and boundary-aware char 4-grams."""
    cleaned = re.sub(r"[^a-z0-9]+", " ", text.lower()).strip()
    if not cleaned:
        return []
    words = [w for w in cleaned.split() if len(w) >= 2]
    bigrams = [f"{words[i]}_{words[i + 1]}" for i in range(len(words) - 1)]

    char_ngrams: list[str] = []
    for w in words:
        if len(w) >= 4:
            padded = f"^{w}$"
            for i in range(len(padded) - 3):
                char_ngrams.append(f"c4:{padded[i : i + 4]}")

    return words + bigrams + char_ngrams


def build_vocab_and_idf(texts: list[str]) -> tuple[list[str], np.ndarray]:
    df: Counter[str] = Counter()
    for text in texts:
        df.update(set(tokenize(text)))

    vocab_list: list[str] = []
    for tok, count in df.items():
        if tok.startswith("c4:"):
            if count >= 5:
                vocab_list.append(tok)
        elif "_" in tok:
            if count >= 2:
                vocab_list.append(tok)
        else:
            if count >= 1:
                vocab_list.append(tok)

    vocab = sorted(vocab_list)
    n_docs = len(texts)
    idf = np.array(
        [math.log((n_docs + 1.0) / (df[tok] + 1.0)) + 1.0 for tok in vocab],
        dtype=np.float64,
    )
    return vocab, idf


def vectorize(texts: list[str], vocab_index: dict[str, int], idf: np.ndarray, vocab: list[str]) -> np.ndarray:
    x = np.zeros((len(texts), len(vocab_index)), dtype=np.float64)
    for row_idx, text in enumerate(texts):
        counts = Counter(tokenize(text))
        for tok, cnt in counts.items():
            col_idx = vocab_index.get(tok)
            if col_idx is not None:
                tf = 1.0 + math.log(cnt)
                weight = CHAR_NGRAM_WEIGHT if vocab[col_idx].startswith("c4:") else 1.0
                x[row_idx, col_idx] = tf * idf[col_idx] * weight
        norm = np.linalg.norm(x[row_idx])
        if norm > 0:
            x[row_idx] /= norm
    return x


class CustomIntentMLP:
    def __init__(self, input_dim: int, h1: int, h2: int, num_classes: int, seed: int = 42) -> None:
        rng = np.random.default_rng(seed)
        self.W1 = rng.normal(0.0, math.sqrt(2.0 / input_dim), size=(input_dim, h1))
        self.b1 = np.zeros((1, h1), dtype=np.float64)
        self.W2 = rng.normal(0.0, math.sqrt(2.0 / h1), size=(h1, h2))
        self.b2 = np.zeros((1, h2), dtype=np.float64)
        self.W3 = rng.normal(0.0, math.sqrt(2.0 / h2), size=(h2, num_classes))
        self.b3 = np.zeros((1, num_classes), dtype=np.float64)

        self.params = ["W1", "b1", "W2", "b2", "W3", "b3"]
        self.m = {k: np.zeros_like(getattr(self, k)) for k in self.params}
        self.v = {k: np.zeros_like(getattr(self, k)) for k in self.params}
        self.t = 0

    @staticmethod
    def relu(z: np.ndarray) -> np.ndarray:
        return np.maximum(0.0, z)

    @staticmethod
    def softmax(z: np.ndarray) -> np.ndarray:
        shifted = z - np.max(z, axis=1, keepdims=True)
        exp_z = np.exp(shifted)
        return exp_z / np.sum(exp_z, axis=1, keepdims=True)

    def forward(self, x: np.ndarray) -> tuple[np.ndarray, dict[str, np.ndarray]]:
        z1 = x @ self.W1 + self.b1
        a1 = self.relu(z1)
        z2 = a1 @ self.W2 + self.b2
        a2 = self.relu(z2)
        z3 = a2 @ self.W3 + self.b3
        probs = self.softmax(z3)
        cache = {"x": x, "z1": z1, "a1": a1, "z2": z2, "a2": a2, "probs": probs}
        return probs, cache

    def step(
        self,
        cache: dict[str, np.ndarray],
        y_indices: np.ndarray,
        lr: float = 0.008,
        l2_lambda: float = 5e-3,
    ) -> float:
        n = cache["x"].shape[0]
        probs = cache["probs"]

        clipped = np.clip(probs[np.arange(n), y_indices], 1e-12, 1.0)
        ce_loss = float(-np.mean(np.log(clipped)))
        l2_loss = 0.5 * l2_lambda * float(
            np.sum(self.W1 ** 2) + np.sum(self.W2 ** 2) + np.sum(self.W3 ** 2)
        )
        total_loss = ce_loss + l2_loss

        dz3 = probs.copy()
        dz3[np.arange(n), y_indices] -= 1.0
        dz3 /= n

        grads = {}
        grads["W3"] = cache["a2"].T @ dz3 + l2_lambda * self.W3
        grads["b3"] = np.sum(dz3, axis=0, keepdims=True)

        da2 = dz3 @ self.W3.T
        dz2 = da2 * (cache["z2"] > 0)
        grads["W2"] = cache["a1"].T @ dz2 + l2_lambda * self.W2
        grads["b2"] = np.sum(dz2, axis=0, keepdims=True)

        da1 = dz2 @ self.W2.T
        dz1 = da1 * (cache["z1"] > 0)
        grads["W1"] = cache["x"].T @ dz1 + l2_lambda * self.W1
        grads["b1"] = np.sum(dz1, axis=0, keepdims=True)

        self.t += 1
        beta1, beta2, eps = 0.9, 0.999, 1e-8
        for name in self.params:
            g = grads[name]
            self.m[name] = beta1 * self.m[name] + (1.0 - beta1) * g
            self.v[name] = beta2 * self.v[name] + (1.0 - beta2) * (g ** 2)
            m_hat = self.m[name] / (1.0 - beta1 ** self.t)
            v_hat = self.v[name] / (1.0 - beta2 ** self.t)
            updated = getattr(self, name) - lr * m_hat / (np.sqrt(v_hat) + eps)
            setattr(self, name, updated)

        return total_loss

    def predict(self, x: np.ndarray) -> np.ndarray:
        probs, _ = self.forward(x)
        return np.argmax(probs, axis=1)


def stratified_kfold_indices(labels: np.ndarray, k: int = 5, seed: int = 42) -> list[np.ndarray]:
    rng = np.random.default_rng(seed)
    folds: list[list[int]] = [[] for _ in range(k)]
    for cls in np.unique(labels):
        cls_indices = np.where(labels == cls)[0]
        rng.shuffle(cls_indices)
        for i, idx in enumerate(cls_indices):
            folds[i % k].append(int(idx))
    return [np.array(f, dtype=np.int64) for f in folds]


def train_and_evaluate() -> None:
    raw = json.loads(DATASET_PATH.read_text(encoding="utf-8"))
    classes: list[str] = raw["classes"]
    samples: list[dict[str, str]] = raw["samples"]
    class_to_idx = {c: i for i, c in enumerate(classes)}

    texts = [s["text"] for s in samples]
    labels = np.array([class_to_idx[s["label"]] for s in samples], dtype=np.int64)

    epochs = 150
    hidden1, hidden2 = 48, 24

    # 5-Fold Stratified Cross-Validation for honest generalization score
    folds = stratified_kfold_indices(labels, k=5, seed=42)
    fold_accs: list[float] = []

    for fold_idx in range(5):
        val_idx = folds[fold_idx]
        train_idx = np.concatenate([folds[j] for j in range(5) if j != fold_idx])

        train_texts = [texts[i] for i in train_idx]
        val_texts = [texts[i] for i in val_idx]
        y_train = labels[train_idx]
        y_val = labels[val_idx]

        vocab, idf = build_vocab_and_idf(train_texts)
        vocab_index = {tok: i for i, tok in enumerate(vocab)}
        x_train = vectorize(train_texts, vocab_index, idf, vocab)
        x_val = vectorize(val_texts, vocab_index, idf, vocab)

        model = CustomIntentMLP(len(vocab), hidden1, hidden2, len(classes), seed=42 + fold_idx)
        for _ in range(epochs):
            _, cache = model.forward(x_train)
            model.step(cache, y_train, lr=0.008, l2_lambda=5e-3)

        val_preds = model.predict(x_val)
        acc = float(np.mean(val_preds == y_val))
        fold_accs.append(acc)

    cv_val_accuracy = float(np.mean(fold_accs))
    print(f"5-Fold CV Validation Accuracy: {cv_val_accuracy * 100:.2f}% (folds: {[round(a * 100, 1) for a in fold_accs]})")

    # Train final production model on all curated samples
    vocab, idf = build_vocab_and_idf(texts)
    vocab_index = {tok: i for i, tok in enumerate(vocab)}
    x_all = vectorize(texts, vocab_index, idf, vocab)

    final_model = CustomIntentMLP(len(vocab), hidden1, hidden2, len(classes), seed=42)
    final_loss = 0.0
    for epoch in range(1, epochs + 1):
        _, cache = final_model.forward(x_all)
        final_loss = final_model.step(cache, labels, lr=0.008, l2_lambda=5e-3)
        if epoch in (1, 50, 100, epochs):
            preds = final_model.predict(x_all)
            acc = float(np.mean(preds == labels))
            print(f"Epoch {epoch:3d}/{epochs} | Loss: {final_loss:.4f} | Train Acc: {acc * 100:.2f}%")

    train_acc = float(np.mean(final_model.predict(x_all) == labels))

    def round_list(arr: np.ndarray) -> list:
        return np.round(arr, 4).tolist()

    export_payload = {
        "modelName": "Farhan Intent Neural Network v2 (MLP + Char4)",
        "architecture": f"TF-IDF({len(vocab)}, Word+Char4) -> Dense({hidden1}, ReLU) -> Dense({hidden2}, ReLU) -> Dense({len(classes)}, Softmax)",
        "charWeight": CHAR_NGRAM_WEIGHT,
        "classes": classes,
        "vocab": vocab,
        "idf": round_list(idf),
        "weights": {
            "W1": round_list(final_model.W1),
            "b1": round_list(final_model.b1[0]),
            "W2": round_list(final_model.W2),
            "b2": round_list(final_model.b2[0]),
            "W3": round_list(final_model.W3),
            "b3": round_list(final_model.b3[0]),
        },
        "metrics": {
            "datasetSamples": len(samples),
            "vocabSize": len(vocab),
            "epochs": epochs,
            "cvValidationAccuracy": round(cv_val_accuracy * 100, 2),
            "trainAccuracy": round(train_acc * 100, 2),
            "finalLoss": round(final_loss, 4),
            "totalParameters": int(
                final_model.W1.size
                + final_model.b1.size
                + final_model.W2.size
                + final_model.b2.size
                + final_model.W3.size
                + final_model.b3.size
            ),
        },
    }

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(json.dumps(export_payload, separators=(",", ":")), encoding="utf-8")
    size_kb = OUTPUT_PATH.stat().st_size / 1024.0
    print(f"Exported custom NLP model to {OUTPUT_PATH} ({size_kb:.1f} KB, {export_payload['metrics']['totalParameters']} params)")


if __name__ == "__main__":
    train_and_evaluate()
