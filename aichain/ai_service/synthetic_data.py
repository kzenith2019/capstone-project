import numpy as np

def generate_synthetic_dataset() -> tuple:
    """Returns (X, y) where X is (500, 6) float array, y is int labels 0-3.
    Labels: 0=normal, 1=spam, 2=whale, 3=contract
    Features: [value_eth, gas_price_gwei, gas_limit, input_data_length, to_reuse, is_contract]
    """
    rng = np.random.default_rng(42)
    rows = []

    # Normal (0): 200 samples
    for _ in range(200):
        rows.append([rng.uniform(0.001, 1.0), rng.uniform(1, 10), 21000,
                     0, rng.integers(0, 3), 0, 0])

    # Spam (1): 150 samples
    for _ in range(150):
        rows.append([0.0, rng.uniform(0.1, 0.5), 21000,
                     rng.integers(4, 68), rng.integers(5, 50), 0, 1])

    # Whale (2): 100 samples
    for _ in range(100):
        rows.append([rng.uniform(50, 1000), rng.uniform(5, 20),
                     21000, 0, rng.integers(0, 2), 0, 2])

    # Contract (3): 50 samples
    for _ in range(50):
        rows.append([0.0, rng.uniform(1, 5), rng.integers(100000, 3000000),
                     rng.integers(200, 10000), 0, 1, 3])

    arr = np.array(rows)
    X = arr[:, :6].astype(float)
    y = arr[:, 6].astype(int)
    idx = rng.permutation(len(y))
    return X[idx], y[idx]
