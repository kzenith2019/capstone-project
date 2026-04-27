import sys, os, tempfile
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import numpy as np
from classifier import TxClassifier
from synthetic_data import generate_synthetic_dataset

def get_trained_classifier():
    clf = TxClassifier()
    X, y = generate_synthetic_dataset()
    clf.train(X[:400], y[:400])
    return clf, X[400:], y[400:]

def test_accuracy_above_threshold():
    clf, X_test, y_test = get_trained_classifier()
    preds = [clf.predict(x)["label"] for x in X_test]
    label_map = {0:"normal",1:"spam",2:"whale",3:"contract"}
    correct = sum(p == label_map[t] for p, t in zip(preds, y_test))
    assert correct / len(y_test) > 0.85

def test_predict_returns_required_keys():
    clf, X_test, _ = get_trained_classifier()
    result = clf.predict(X_test[0])
    assert "label" in result
    assert "confidence" in result
    assert "top_features" in result

def test_confidence_range():
    clf, X_test, _ = get_trained_classifier()
    result = clf.predict(X_test[0])
    assert 0.0 <= result["confidence"] <= 1.0

def test_top_features_structure():
    clf, X_test, _ = get_trained_classifier()
    result = clf.predict(X_test[0])
    assert len(result["top_features"]) == 2
    for f in result["top_features"]:
        assert "name" in f
        assert "importance" in f

def test_label_is_valid():
    clf, X_test, _ = get_trained_classifier()
    result = clf.predict(X_test[0])
    assert result["label"] in ("normal", "spam", "whale", "contract")

def test_save_and_load():
    clf, X_test, _ = get_trained_classifier()
    with tempfile.NamedTemporaryFile(suffix=".pkl", delete=False) as f:
        path = f.name
    clf.save(path)
    clf2 = TxClassifier()
    clf2.load(path)
    r1 = clf.predict(X_test[0])
    r2 = clf2.predict(X_test[0])
    assert r1["label"] == r2["label"]
