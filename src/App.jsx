import React, { useState } from 'react';
import { Activity, Bell, FileText, Layers, LayoutGrid, Search, Settings, User, LogOut } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ScanViewer from './components/ScanViewer';
import AnalysisPanel from './components/AnalysisPanel';

function App() {
  const [activeSeries, setActiveSeries] = useState('axial_post');

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">MediViz AI</div>
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-secondary)' }}>
            <Search size={20} style={{ cursor: 'pointer' }} />
            <Layers size={20} style={{ cursor: 'pointer' }} />
            <Activity size={20} style={{ cursor: 'pointer' }} />
          </div>
          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-color)' }}></div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Bell size={20} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
              <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', backgroundColor: 'var(--severity-critical)', borderRadius: '50%', border: '2px solid var(--bg-secondary)' }}></div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', backgroundColor: 'var(--bg-tertiary)', padding: '0.4rem 0.8rem', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
              <User size={16} />
              <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Dr. Aris</span>
            </div>
            <LogOut size={20} color="var(--severity-critical)" style={{ cursor: 'pointer', opacity: 0.8 }} />
          </div>
        </nav>
      </header>

      <Sidebar activeSeries={activeSeries} onSelectSeries={setActiveSeries} />
      
      <main className="viewer-section">
        <ScanViewer seriesId={activeSeries} />
      </main>

      <aside className="analysis-panel">
        <AnalysisPanel seriesId={activeSeries} />
      </aside>
    </div>
  );
}

export default App;
