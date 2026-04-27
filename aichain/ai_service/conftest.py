# Disable web3's broken pytest_ethereum plugin (ContractName not in eth_typing 6.x)
collect_ignore_glob = []


def pytest_configure(config):
    pass
