export interface RawTx {
  hash: string;
  from: string;
  to: string | null;
  value: string;
  gas: string;
  gasPrice: string;
  input: string;
  blockNumber: string;
}

export interface Block {
  hash: string;
  number: string;
  timestamp: string;
  gasUsed: string;
  gasLimit: string;
  miner: string;
  transactions: RawTx[];
}
