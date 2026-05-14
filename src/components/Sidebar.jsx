import React from 'react';
import { Database, Clock, ChevronRight } from 'lucide-react';

const series = [
  { id: 'axial_post', name: 'AXIAL POST', slices: 112, thickness: '1.2mm', time: '14:22' },
  { id: 'sag_post', name: 'SAG POST', slices: 85, thickness: '2.0mm', time: '14:25' },
  { id: 'cor_post', name: 'COR POST', slices: 92, thickness: '1.5mm', time: '14:28' },
  { id: 'axial_plain', name: 'AXIAL PLAIN', slices: 112, thickness: '1.2mm', time: '14:15' },
];

const Sidebar = ({ activeSeries, onSelectSeries }) => {
  return (
    <div className="sidebar">
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Database size={14} /> PATIENT STUDIES
        </h3>
        <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <div style={{ fontWeight: 600, fontSize: '1rem' }}>JOHN DOE</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>ID: 7721-00X | Age: 42Y</div>
        </div>
      </div>

      <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
        <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>SERIES</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {series.map((s) => (
            <div
              key={s.id}
              onClick={() => onSelectSeries(s.id)}
              style={{
                padding: '1rem',
                borderRadius: '12px',
                cursor: 'pointer',
                backgroundColor: activeSeries === s.id ? 'rgba(79, 70, 229, 0.1)' : 'transparent',
                border: `1px solid ${activeSeries === s.id ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                transition: 'all 0.2s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: activeSeries === s.id ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{s.name}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.4rem', display: 'flex', gap: '0.5rem' }}>
                    <span>{s.slices} slices</span>
                    <span>•</span>
                    <span>{s.thickness}</span>
                  </div>
                </div>
                <div style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Clock size={12} />
                  <span style={{ fontSize: '0.7rem' }}>{s.time}</span>
                </div>
              </div>
              {activeSeries === s.id && (
                <div style={{ position: 'absolute', right: '0.5rem', bottom: '0.5rem' }}>
                   <ChevronRight size={16} color="var(--accent-primary)" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span>Storage Usage</span>
          <span>42%</span>
        </div>
        <div style={{ height: '4px', background: 'var(--bg-tertiary)', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ width: '42%', height: '100%', background: 'var(--accent-primary)' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
