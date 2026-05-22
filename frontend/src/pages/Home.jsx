import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { batches } from '../dummyData';
import '../index.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-title">FruitSense Batches</h1>
        <p className="dashboard-subtitle">Select a batch to view ripeness metrics</p>
      </header>
      
      <div className="batches-grid">
        {batches.map((batch, index) => (
          <div 
            key={batch.id} 
            className={`glass-panel batch-card delay-${(index % 3) + 1}`}
            onClick={() => navigate(`/batch/${batch.id}`)}
          >
            <div className="batch-card-header">
              <span className={`batch-type ${batch.type.toLowerCase()}`}>
                {batch.type}
              </span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Calendar size={14} />
                {batch.date}
              </span>
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 600 }}>{batch.id}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Total scanned: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{batch.data.length}</span> items
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
