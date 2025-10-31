export const hasEthereum = typeof window !== 'undefined' && (window as any).ethereum;

export const isMetaMaskInstalled = (): boolean => {
  return !!(hasEthereum && (window as any).ethereum.isMetaMask);
};

export const connectMetaMask = async (): Promise<string> => {
  if (!hasEthereum || !(window as any).ethereum.isMetaMask) {
    throw new Error('MetaMask not installed');
  }
  try {
    const accounts: string[] = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
    if (accounts && accounts.length > 0) {
      return accounts[0];
    }
    throw new Error('No accounts found');
  } catch (err: any) {
    // 4001 is EIP-1193 user rejected request error code
    if (err?.code === 4001) {
      throw new Error('User rejected connection');
    }
    throw err;
  }
};

export const truncateAddress = (address: string): string => {
  if (!address || address.length < 10) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const onAccountsChanged = (cb: (address: string | null) => void): (() => void) => {
  if (!hasEthereum) return () => {};
  const handler = (accounts: string[]) => {
    if (accounts && accounts.length > 0) {
      cb(accounts[0]);
    } else {
      cb(null);
    }
  };
  (window as any).ethereum.on('accountsChanged', handler);
  return () => {
    try {
      (window as any).ethereum.removeListener('accountsChanged', handler);
    } catch {}
  };
};