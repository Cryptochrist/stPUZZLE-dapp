import React, { useState, useEffect } from 'react';
import { mintLP, getAssetBalance, PUZZLE_ASSET_ID, REF_CODE } from '../wavesKeeper';

function MintLP({ address }) {
  const [amount, setAmount] = useState('');
  const [puzzleBalance, setPuzzleBalance] = useState(0);
  const [loading, setLoading] = useState(false);
  const [txStatus, setTxStatus] = useState(null);
  const [estimatedLP, setEstimatedLP] = useState(0);

  useEffect(() => {
    loadBalance();
  }, [address]);

  useEffect(() => {
    // Calculate estimated LP tokens (simplified - 1:1 ratio for now)
    if (amount && !isNaN(amount)) {
      setEstimatedLP(parseFloat(amount));
    } else {
      setEstimatedLP(0);
    }
  }, [amount]);

  const loadBalance = async () => {
    const balance = await getAssetBalance(address, PUZZLE_ASSET_ID);
    setPuzzleBalance(balance);
  };

  const handleMint = async (e) => {
    e.preventDefault();

    if (!amount || parseFloat(amount) <= 0) {
      setTxStatus({ type: 'error', message: 'Please enter a valid amount' });
      return;
    }

    if (parseFloat(amount) > puzzleBalance) {
      setTxStatus({ type: 'error', message: 'Insufficient PUZZLE balance' });
      return;
    }

    setLoading(true);
    setTxStatus(null);

    try {
      const result = await mintLP(parseFloat(amount));
      setTxStatus({
        type: 'success',
        message: `Successfully minted LP tokens! TX: ${result.id}`,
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
    setAmount(puzzleBalance.toString());
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2>Mint LP Tokens 🍕</h2>
        <p className="card-subtitle">
          Deposit PUZZLE tokens to receive LP tokens and earn yield!
        </p>
      </div>

      <div className="ref-notice">
        <strong>Referral Code Applied:</strong> {REF_CODE}
        <br />
        <small>This code is automatically included with every deposit to support the protocol.</small>
      </div>

      <form onSubmit={handleMint} className="form">
        <div className="balance-row">
          <span>Available PUZZLE:</span>
          <span className="balance">{puzzleBalance.toFixed(8)} PUZZLE</span>
        </div>

        <div className="input-group">
          <label htmlFor="mint-amount">Amount to Deposit</label>
          <div className="input-with-button">
            <input
              id="mint-amount"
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

        {estimatedLP > 0 && (
          <div className="estimate-box">
            <span>Estimated LP Tokens:</span>
            <span className="estimate-value">~{estimatedLP.toFixed(8)} PZL.</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !amount}
          className="button button-primary button-full"
        >
          {loading ? 'Processing...' : 'Mint LP Tokens'}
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
        <h3>How it works:</h3>
        <ul>
          <li>Deposit PUZZLE tokens into the stPUZZLE protocol</li>
          <li>Receive LP tokens representing your share of the treasury</li>
          <li>Your PUZZLE is automatically staked for yield</li>
          <li>Redeem LP tokens anytime to get your PUZZLE back plus rewards</li>
          <li>Referral code "cowabunga" is automatically applied to support development</li>
        </ul>
      </div>
    </div>
  );
}

export default MintLP;
