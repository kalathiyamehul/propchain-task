import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Navbar } from './components/Layout/Navbar';
import { HomePage } from './pages/HomePage';
import { ListingsPage } from './pages/ListingsPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { DashboardPage } from './pages/DashboardPage';
import { WalletModal } from './components/Wallet/WalletModal';
import { onAccountsChanged } from './utils/wallet';

const AppContent: React.FC = () => {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const walletConnected = !!walletAddress;
  const [favorites, setFavorites] = useState(['1', '4']);
  const [isWalletModalOpen, setWalletModalOpen] = useState(false);
  const navigate = useNavigate();
  
  useEffect(() => {
    const cleanup = onAccountsChanged((addr) => setWalletAddress(addr));
    return cleanup;
  }, []);

  const handleConnectWallet = () => {
    setWalletModalOpen(true);
  };

  const handleToggleFavorite = (propertyId: string) => {
    setFavorites(prev => 
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handlePropertyClick = (propertyId: string) => {
    navigate(`/property/${propertyId}`);
  };

  return (
    <>
      <Navbar 
        onConnectWallet={handleConnectWallet}
        walletConnected={walletConnected}
        walletAddress={walletAddress}
      />
      
      <Routes>
        <Route 
          path="/" 
          element={
            <HomePage 
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          } 
        />
        <Route 
          path="/listings" 
          element={
            <ListingsPage 
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          } 
        />
        <Route 
          path="/property/:id" 
          element={<PropertyDetailPage onToggleFavorite={handleToggleFavorite} />} 
        />
        <Route 
          path="/favorites" 
          element={
            <FavoritesPage 
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            <DashboardPage 
              walletConnected={walletConnected}
              onConnectWallet={handleConnectWallet}
              walletAddress={walletAddress}
            />
          } 
        />
      </Routes>

      <WalletModal 
        isOpen={isWalletModalOpen}
        onClose={() => setWalletModalOpen(false)}
        onConnected={(addr) => {
          setWalletAddress(addr);
        }}
        currentAddress={walletAddress}
      />
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;