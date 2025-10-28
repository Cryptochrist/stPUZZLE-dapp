import React, { useState, useEffect } from 'react';
import { redeemLP, getAssetBalance } from '../wavesKeeper';

// You'll need to get this from contract state after initialization
const LP_ASSET_ID = 'PLACEHOLDER_LP_ASSET_ID'; // Update this after contract initialization

function RedeemLP({ address }) {
  const [amount, setAmount] = useState('');
  const [lpBalance, setLpBalance] = useState(0);
  const [loading, setLoading] = useState(false);
  const [txStatus, setTxStatus] = useState(null);
  const [estimatedPuzzle, setEstimatedPuzzle] = useState(0);

  useEffect(() => {
    loadBalance();
  }, [address]);

  useEffect(() => {
    // Calculate estimated PUZZLE tokens (simplified - 1:1 ratio for now)
    if (amount && !isNaN(amount)) {
      setEstimatedPuzzle(parseFloat(amount));
    } else {
      setEstimatedPuzzle(0);
    }
  }, [amount]);

  const loadBalance = async () => {
    const balance = await getAssetBalance(address, LP_ASSET_ID);
    setLpBalance(balance);
  };

  const handleRedeem = async (e) => {
    e.preventDefault();

    if (!amount || parseFloat(amount) <= 0) {
      setTxStatus({ type: 'error', message: 'Please enter a valid amount' });
      return;
    }

    if (parseFloat(amount) > lpBalance) {
      setTxStatus({ type: 'error', message: 'Insufficient LP token balance' });
      return;
    }

    setLoading(true);
    setTxStatus(null);

    try {
      const result = await redeemLP(parseFloat(amount), LP_ASSET_ID);
      setTxStatus({
        type: 'success',
        message: `Successfully redeemed LP tokens! TX: ${result.id}`,
        txId: result.id
      });
      setAmount('');
      await loadBalance();
    } catch (error) {
      setTxStatus({
        type: 'error',
        message: error.message || 'Transaction failed. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMaxClick = () => {
    setAmount(lpBalance.toString());
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2>Redeem LP Tokens 🐢</h2>
        <p className="card-subtitle">
          Burn your LP tokens to withdraw PUZZLE + earned rewards
        </p>
      </div>

      <form onSubmit={handleRedeem} className="form">
        <div className="balance-row">
          <span>Available LP Tokens:</span>
          <span className="balance">{lpBalance.toFixed(8)} PZL.</span>
        </div>

        <div className="input-group">
          <label htmlFor="redeem-amount">Amount to Redeem</label>
          <div className="input-with-button">
            <input
              id="redeem-amount"
              type="number"
              step="0.00000001"
              min="0"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={loading}
              className="input"
            />
            <button
              type="button"
              onClick={handleMaxClick}
              disabled={loading}
              className="button button-small"
            >
              MAX
            </button>
          </div>
        </div>

        {estimatedPuzzle > 0 && (
          <div className="estimate-box">
            <span>Estimated PUZZLE Return:</span>
            <span className="estimate-value">~{estimatedPuzzle.toFixed(8)} PUZZLE</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !amount}
          className="button button-primary button-full"
        >
          {loading ? 'Processing...' : 'Redeem LP Tokens'}
        </button>
      </form>

      {txStatus && (
        <div className={`alert alert-${txStatus.type}`}>
          {txStatus.message}
          {txStatus.txId && (
            <a
              href={`https://wavesexplorer.com/tx/${txStatus.txId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tx-link"
            >
              View Transaction
            </a>
          )}
        </div>
      )}

      <div className="info-box">
        <h3>Redemption Details:</h3>
        <ul>
          <li>LP tokens are burned when you redeem</li>
          <li>You receive your proportional share of the treasury</li>
          <li>Includes your initial deposit plus accumulated staking rewards</li>
          <li>The LP price increases over time as staking rewards compound</li>
        </ul>
      </div>
    </div>
  );
}

export default RedeemLP;
