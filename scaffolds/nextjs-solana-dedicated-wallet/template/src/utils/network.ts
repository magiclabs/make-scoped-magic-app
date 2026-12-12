export enum Network {
  SOLANA_DEVNET = 'solana-testnet',
  SOLANA_MAINNET_BETA = 'solana-mainnet',
}

export const getNetworkUrl = () => {
  const rpcUrl = process.env.NEXT_PUBLIC_RPC_URL?.trim();
  switch (process.env.NEXT_PUBLIC_BLOCKCHAIN_NETWORK) {
    case Network.SOLANA_DEVNET:
      return rpcUrl || 'https://api.devnet.solana.com';
    case Network.SOLANA_MAINNET_BETA:
      return rpcUrl || 'https://solana-rpc.publicnode.com';
    default:
      throw new Error('Network not supported');
  }
};

export const getNetworkName = () => {
  switch (process.env.NEXT_PUBLIC_BLOCKCHAIN_NETWORK) {
    case Network.SOLANA_DEVNET:
      return 'Solana (Devnet)';
    case Network.SOLANA_MAINNET_BETA:
      return 'Solana (Mainnet Beta)';
  }
};

export const getBlockExplorer = (address: string) => {
  switch (process.env.NEXT_PUBLIC_BLOCKCHAIN_NETWORK) {
    case Network.SOLANA_DEVNET:
      return `https://explorer.solana.com/address/${address}?cluster=devnet`;
    case Network.SOLANA_MAINNET_BETA:
      return `https://explorer.solana.com/address/${address}`;
  }
};
