import React, { useState, useEffect } from 'react';
import { connectWallet, checkWavesKeeper } from './wavesKeeper';
import MintLP from './components/MintLP';
import RedeemLP from './components/RedeemLP';
import Stats from './components/Stats';

function App() {
  const [address, setAddress] = useState(null);
  const [keeperAvailable, setKeeperAvailable] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('mint');

  useEffect(() => {
    const checkKeeper = async () => {
      const available = await checkWavesKeeper();
      setKeeperAvailable(available);
      setLoading(false);
    };
    checkKeeper();
  }, []);

  const handleConnect = async () => {
    const userAddress = await connectWallet();
    if (userAddress) {
      setAddress(userAddress);
    }
  };

  if (loading) {
    return (
      <div className="app">
        <div className="container">
          <div className="loading">Loading Cowabunga...</div>
        </div>
      </div>
    );
  }

  if (!keeperAvailable) {
    return (
      <div className="app">
        <div className="container">
          <div className="header">
            <h1 className="title">COWABUNGA!</h1>
            <div className="subtitle">stPUZZLE LP Protocol</div>
          </div>
          <div className="error-box">
            <h2>Waves Keeper Not Found</h2>
            <p>Please install the Waves Keeper browser extension to use this dApp.</p>
            <a
              href="https://chrome.google.com/webstore/detail/waves-keeper/lpilbniiabackdjcionkobglmddfbcjo"
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              Install Waves Keeper
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1 className="title">COWABUNGA!</h1>
          <div className="subtitle">stPUZZLE LP Protocol</div>
          <div className="turtle-emoji">🐢🍕</div>
        </div>

        {!address ? (
          <div className="connect-section">
            <p className="connect-text">Connect your Waves Keeper wallet to start earning with stPUZZLE LP tokens!</p>
            <button onClick={handleConnect} className="button button-primary">
              Connect Waves Keeper
            </button>
          </div>
        ) : (
          <>
            <div className="wallet-info">
              <span className="label">Connected:</span>
              <span className="address">{address.slice(0, 8)}...{address.slice(-6)}</span>
            </div>

            <Stats address={address} />

            <div className="tabs">
              <button
                className={`tab ${activeTab === 'mint' ? 'active' : ''}`}
                onClick={() => setActiveTab('mint')}
              >
                Mint LP Tokens
              </button>
              <button
                className={`tab ${activeTab === 'redeem' ? 'active' : ''}`}
                onClick={() => setActiveTab('redeem')}
              >
                Redeem LP Tokens
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'mint' && <MintLP address={address} />}
              {activeTab === 'redeem' && <RedeemLP address={address} />}
            </div>
          </>
        )}

        <footer className="footer">
          <p>Powered by Waves Blockchain | Ref Code: <strong>cowabunga</strong></p>
        </footer>
      </div>
    </div>
  );
}

export default App;
