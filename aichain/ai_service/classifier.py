import pickle
import numpy as np
from sklearn.ensemble import RandomForestClassifier as RFC
from features import FEATURE_NAMES

LABEL_MAP = {0: "normal", 1: "spam", 2: "whale", 3: "contract"}

class TxClassifier:
    def __init__(self):
        self._model = RFC(n_estimators=100, random_state=42)
        self._trained = False

    def train(self, X: np.ndarray, y: np.ndarray) -> None:
        self._model.fit(X, y)
        self._trained = True

    def predict(self, features: np.ndarray) -> dict:
        if not self._trained:
            raise RuntimeError("Classifier not trained")
        x = features.reshape(1, -1)
        pred_class = int(self._model.predict(x)[0])
        proba = self._model.predict_proba(x)[0]
        confidence = float(proba[pred_class])
        importances = self._model.feature_importances_
        top2_idx = np.argsort(importances)[-2:][::-1]
        top_features = [
            {"name": FEATURE_NAMES[i], "importance": float(importances[i])}
            for i in top2_idx
        ]
        return {
            "label": LABEL_MAP[pred_class],
            "confidence": confidence,
            "top_features": top_features,
        }

    def save(self, path: str) -> None:
        with open(path, "wb") as f:
            pickle.dump(self._model, f)

    def load(self, path: str) -> None:
        with open(path, "rb") as f:
            self._model = pickle.load(f)
        self._trained = True
