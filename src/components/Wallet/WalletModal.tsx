import React, { useEffect, useState } from 'react';
import { Wallet } from 'lucide-react';
import { connectMetaMask, isMetaMaskInstalled, truncateAddress } from '../../utils/wallet';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnected: (address: string) => void;
  currentAddress?: string | null;
}

export const WalletModal: React.FC<WalletModalProps> = ({ isOpen, onClose, onConnected, currentAddress }) => {
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connectedAddress, setConnectedAddress] = useState<string | null>(currentAddress || null);

  useEffect(() => {
    setConnectedAddress(currentAddress || null);
  }, [currentAddress]);

  const handleConnectMetaMask = async () => {
    setError(null);
    setConnecting(true);
    try {
      const addr = await connectMetaMask();
      setConnectedAddress(addr);
      onConnected(addr);
    } catch (e: any) {
      setError(e?.message || 'Failed to connect');
    } finally {
      setConnecting(false);
    }
  };

  if (!isOpen) return null;

  const installed = isMetaMaskInstalled();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold">Connect Wallet</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>

        <div className="p-6 space-y-4">
          {!connectedAddress && (
            <p className="text-sm text-gray-600">Select a wallet to connect. For this test, MetaMask is supported.</p>
          )}

          <div className="space-y-3">
            {/* MetaMask Option */}
            <button
              onClick={handleConnectMetaMask}
              disabled={connecting || !installed}
              className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all ${installed ? 'hover:border-blue-400 hover:bg-blue-50' : 'border-gray-200 bg-gray-50'} ${connecting ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center space-x-3">
                <Wallet className="w-5 h-5 text-blue-600" />
                <div>
                  <div className="font-medium">MetaMask</div>
                  <div className="text-xs text-gray-600">Browser Ethereum wallet</div>
                </div>
              </div>
              <div className="text-sm font-medium text-blue-600">{connecting ? 'Connecting…' : installed ? 'Connect' : 'Not Installed'}</div>
            </button>

            {!installed && (
              <div className="text-sm text-red-600">
                MetaMask is not detected. Please install it: {' '}
                <a href="https://metamask.io/download/" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">metamask.io/download</a>
              </div>
            )}
          </div>

          {connectedAddress && (
            <div className="mt-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700">
              Connected as <span className="font-mono break-all">{truncateAddress(connectedAddress)}</span>
            </div>
          )}

          {error && (
            <div className="mt-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t flex justify-end space-x-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50">Close</button>
          {connectedAddress && (
            <button onClick={onClose} className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Done</button>
          )}
        </div>
      </div>
    </div>
  );
};