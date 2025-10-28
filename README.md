# Cowabunga! stPUZZLE LP dApp

A Cowabunga-themed React dApp for interacting with the stPUZZLE smart contract on Waves blockchain using Waves Keeper.

## Features

- Dark theme with Cowabunga styling
- Waves Keeper wallet integration
- Mint LP tokens by depositing PUZZLE
- Redeem LP tokens to withdraw PUZZLE + rewards
- Automatic referral code enforcement ("cowabunga")
- Real-time contract statistics
- Responsive design for mobile and desktop

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Contract Address

Open `src/wavesKeeper.js` and update the following:

```javascript
export const CONTRACT_ADDRESS = 'YOUR_DEPLOYED_CONTRACT_ADDRESS';
```

Replace `YOUR_DEPLOYED_CONTRACT_ADDRESS` with your actual deployed stPUZZLE contract address.

### 3. Get LP Asset ID

After initializing your contract with the `init()` function, you'll need to update the LP asset ID:

1. Call the `init()` function on your deployed contract
2. Check the contract state for `setup_lpId`
3. Update `LP_ASSET_ID` in `src/components/RedeemLP.jsx`:

```javascript
const LP_ASSET_ID = 'YOUR_LP_ASSET_ID';
```

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Required Browser Extension

Users need to install **Waves Keeper** browser extension:
- [Chrome/Brave](https://chrome.google.com/webstore/detail/waves-keeper/lpilbniiabackdjcionkobglmddfbcjo)
- [Firefox](https://addons.mozilla.org/en-US/firefox/addon/waves-keeper/)

## How It Works

### Minting LP Tokens

1. Connect Waves Keeper wallet
2. Enter amount of PUZZLE tokens to deposit
3. Click "Mint LP Tokens"
4. Approve transaction in Waves Keeper
5. Receive LP tokens representing your share of the treasury

**Note:** The referral code "cowabunga" is automatically included with every mint transaction.

### Redeeming LP Tokens

1. Enter amount of LP tokens to redeem
2. Click "Redeem LP Tokens"
3. Approve transaction in Waves Keeper
4. Receive PUZZLE tokens (original deposit + staking rewards)

## Smart Contract Functions

- `mintLP(ref: String)` - Deposit PUZZLE, receive LP tokens (ref code enforced)
- `redeemLP()` - Burn LP tokens, withdraw PUZZLE
- `init()` - Initialize contract and create LP token (admin only)

## Referral System

All deposits automatically use the referral code **"cowabunga"** to support protocol development. This is hardcoded in the application and cannot be changed by users.

## Tech Stack

- React 18
- Vite
- Waves Keeper
- @waves/waves-transactions
- Custom CSS with dark Cowabunga theme

## Network

This dApp is configured for **Waves Mainnet**. Make sure your Waves Keeper is set to Mainnet.

## Support

For issues or questions, please refer to the Waves documentation or Waves Keeper support.

---

**Cowabunga!** 🐢🍕
