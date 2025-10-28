// Waves Keeper integration module
// Contract address - UPDATE THIS with your deployed contract address
export const CONTRACT_ADDRESS = '3P...YourContractAddress';
export const PUZZLE_ASSET_ID = 'HEB8Qaw9xrWpWs8tHsiATYGBWDBtP2S7kcPALrMu43AS';
export const REF_CODE = 'cowabunga';

// Check if Waves Keeper is available
export const checkWavesKeeper = async () => {
  return new Promise((resolve) => {
    if (typeof window.WavesKeeper !== 'undefined') {
      resolve(true);
    } else {
      // Wait for Waves Keeper to load
      const checkInterval = setInterval(() => {
        if (typeof window.WavesKeeper !== 'undefined') {
          clearInterval(checkInterval);
          resolve(true);
        }
      }, 100);

      // Timeout after 3 seconds
      setTimeout(() => {
        clearInterval(checkInterval);
        resolve(false);
      }, 3000);
    }
  });
};

// Connect wallet
export const connectWallet = async () => {
  try {
    const authData = await window.WavesKeeper.publicState();
    if (authData.account) {
      return authData.account.address;
    }
    return null;
  } catch (error) {
    console.error('Error connecting wallet:', error);
    return null;
  }
};

// Get account balance for specific asset
export const getAssetBalance = async (address, assetId = null) => {
  try {
    const balances = await window.WavesKeeper.publicState();
    if (!balances.account) return 0;

    const balance = balances.account.balance;
    if (assetId === null) {
      return balance.available / 100000000; // WAVES
    }

    // Get specific asset balance from account
    const assets = balance.assets || {};
    const assetBalance = assets[assetId] || 0;
    return assetBalance / 100000000; // Assuming 8 decimals
  } catch (error) {
    console.error('Error getting balance:', error);
    return 0;
  }
};

// Mint LP tokens (enforces ref code)
export const mintLP = async (amount) => {
  try {
    const amountInCoins = Math.floor(amount * 100000000); // Convert to 8 decimals

    const txData = {
      type: 16,
      data: {
        dApp: CONTRACT_ADDRESS,
        call: {
          function: 'mintLP',
          args: [
            { type: 'string', value: REF_CODE } // Enforced ref code
          ]
        },
        payment: [
          {
            assetId: PUZZLE_ASSET_ID,
            amount: amountInCoins
          }
        ],
        fee: {
          assetId: 'WAVES',
          tokens: '0.005'
        }
      }
    };

    const result = await window.WavesKeeper.signAndPublishTransaction(txData);
    return result;
  } catch (error) {
    console.error('Error minting LP:', error);
    throw error;
  }
};

// Redeem LP tokens
export const redeemLP = async (amount, lpAssetId) => {
  try {
    const amountInCoins = Math.floor(amount * 100000000); // Convert to 8 decimals

    const txData = {
      type: 16,
      data: {
        dApp: CONTRACT_ADDRESS,
        call: {
          function: 'redeemLP',
          args: []
        },
        payment: [
          {
            assetId: lpAssetId,
            amount: amountInCoins
          }
        ],
        fee: {
          assetId: 'WAVES',
          tokens: '0.005'
        }
      }
    };

    const result = await window.WavesKeeper.signAndPublishTransaction(txData);
    return result;
  } catch (error) {
    console.error('Error redeeming LP:', error);
    throw error;
  }
};

// Get LP price from contract
export const getLPPrice = async () => {
  try {
    // This would typically use Waves node API to read contract state
    // For now, returning placeholder - you'll need to integrate with Waves API
    const response = await fetch(
      `https://nodes.wavesnodes.com/addresses/data/${CONTRACT_ADDRESS}`
    );
    const data = await response.json();

    // Parse LP price from contract state
    // This is a simplified version - adjust based on actual state structure
    return 1.0; // Placeholder
  } catch (error) {
    console.error('Error getting LP price:', error);
    return 1.0;
  }
};

// Get contract stats
export const getContractStats = async () => {
  try {
    const response = await fetch(
      `https://nodes.wavesnodes.com/addresses/data/${CONTRACT_ADDRESS}`
    );
    const data = await response.json();

    // Parse relevant data from contract state
    const stats = {
      totalLPSupply: 0,
      treasuryBalance: 0,
      lpPrice: 1.0,
      maxLPCap: 20000
    };

    data.forEach(item => {
      if (item.key === 'setup_lpId') {
        // Get LP asset info
      }
      // Parse other relevant state variables
    });

    return stats;
  } catch (error) {
    console.error('Error getting contract stats:', error);
    return {
      totalLPSupply: 0,
      treasuryBalance: 0,
      lpPrice: 1.0,
      maxLPCap: 20000
    };
  }
};
