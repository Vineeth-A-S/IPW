import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Apple, Activity, BarChart3, ArrowLeft } from 'lucide-react';
import { batches, calculateStats } from '../dummyData';
import '../index.css';

function Dashboard() {
  const { batchId } = useParams();
  const navigate = useNavigate();

  const [selectedBatch, setSelectedBatch] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    ripe: 0,
    unripe: 0,
    overripe: 0,
    ripePercentage: 0
  });
  const [animatedPercentage, setAnimatedPercentage] = useState(0);

  useEffect(() => {
    const batch = batches.find(b => b.id === batchId);
    if (batch) {
      setSelectedBatch(batch);
      // Load stats from selected batch data
      const currentStats = calculateStats(batch.data);
      setStats(currentStats);

      // Animate percentage
      let start = 0;
      const duration = 1500;
      const stepTime = currentStats.ripePercentage > 0 ? Math.abs(Math.floor(duration / currentStats.ripePercentage)) : 100;

      if (currentStats.ripePercentage === 0) {
        setAnimatedPercentage(0);
        return;
      }

      const timer = setInterval(() => {
        start += 1;
        setAnimatedPercentage(start);
        if (start >= currentStats.ripePercentage) {
          clearInterval(timer);
        }
      }, stepTime);

      return () => clearInterval(timer);
    } else {
      // If batch not found, navigate back to home
      navigate('/');
    }
  }, [batchId, navigate]);

  if (!selectedBatch) return null; // or a loading spinner

  // Calculate the stroke dashoffset for the SVG circle
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedPercentage / 100) * circumference;

  return (
    <div className="dashboard-container">
      <button className="back-btn" onClick={() => navigate('/')}>
        <ArrowLeft size={18} />
        Back to Batches
      </button>

      <header className="dashboard-header" style={{ marginBottom: '2rem' }}>
        <h1 className="dashboard-title">{selectedBatch.id} Dashboard</h1>
        <p className="dashboard-subtitle">
          {selectedBatch.type} • Scanned on {selectedBatch.date}
        </p>
      </header>

      <main className="stats-grid">
        {/* Main Percentage Panel */}
        <div className="glass-panel delay-1">
          <div className="panel-header">
            <span className="panel-title">
              <Activity className="panel-icon" size={20} />
              Overall Ripeness
            </span>
          </div>

          <div className="progress-ring-container">
            <svg className="progress-ring" width="200" height="200">
              <circle
                className="progress-ring-circle-bg"
                cx="100"
                cy="100"
                r={radius}
              />
              <circle
                className="progress-ring-circle"
                cx="100"
                cy="100"
                r={radius}
                style={{ strokeDashoffset }}
              />
            </svg>
            <div className="main-stat">
              <span className="stat-value">{animatedPercentage}%</span>
              <span className="stat-label">Ripe Fruits</span>
            </div>
          </div>
        </div>

        {/* Breakdown Panel */}
        <div className="glass-panel delay-2">
          <div className="panel-header">
            <span className="panel-title">
              <BarChart3 className="panel-icon" size={20} />
              Distribution
            </span>
          </div>

          <div className="details-list">
            <div className="detail-item">
              <div className="detail-label">
                <div className="detail-dot dot-ripe"></div>
                Ripe
              </div>
              <span className="detail-value">{stats.ripe}</span>
            </div>
            <div className="detail-item">
              <div className="detail-label">
                <div className="detail-dot dot-unripe"></div>
                Unripe
              </div>
              <span className="detail-value">{stats.unripe}</span>
            </div>
            <div className="detail-item">
              <div className="detail-label">
                <div className="detail-dot dot-overripe"></div>
                Overripe
              </div>
              <span className="detail-value">{stats.overripe}</span>
            </div>
          </div>
        </div>

        {/* Total Scanned Panel */}
        <div className="glass-panel delay-3">
          <div className="panel-header">
            <span className="panel-title">
              <Apple className="panel-icon" size={20} />
              Total Scanned
            </span>
          </div>
          <div className="main-stat" style={{ height: 'calc(100% - 2rem)' }}>
            <span className="stat-value" style={{ fontSize: '4rem', color: 'var(--text-primary)', textShadow: 'none' }}>
              {stats.total}
            </span>
            <span className="stat-label">Fruits Detected</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
