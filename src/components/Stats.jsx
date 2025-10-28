import React, { useState, useEffect } from 'react';
import { getContractStats } from '../wavesKeeper';

function Stats() {
  const [stats, setStats] = useState({
    totalLPSupply: 0,
    treasuryBalance: 0,
    lpPrice: 1.0,
    maxLPCap: 20000
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
    const interval = setInterval(loadStats, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const loadStats = async () => {
    try {
      const contractStats = await getContractStats();
      setStats(contractStats);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const utilizationPercent = (stats.totalLPSupply / stats.maxLPCap) * 100;

  return (
    <div className="stats-container">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">LP Price</div>
          <div className="stat-value">{stats.lpPrice.toFixed(8)}</div>
          <div className="stat-unit">PUZZLE per LP</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total LP Supply</div>
          <div className="stat-value">{stats.totalLPSupply.toFixed(2)}</div>
          <div className="stat-unit">PZL. tokens</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Treasury Balance</div>
          <div className="stat-value">{stats.treasuryBalance.toFixed(2)}</div>
          <div className="stat-unit">PUZZLE</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Pool Utilization</div>
          <div className="stat-value">{utilizationPercent.toFixed(1)}%</div>
          <div className="stat-unit">of {stats.maxLPCap.toLocaleString()} max</div>
        </div>
      </div>

      {utilizationPercent > 90 && (
        <div className="alert alert-warning">
          Pool is nearing capacity! Only {(stats.maxLPCap - stats.totalLPSupply).toFixed(2)} LP tokens remaining.
        </div>
      )}
    </div>
  );
}

export default Stats;
