import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, ShieldCheck, ChevronDown, Activity, FileText } from 'lucide-react';

const AnalysisPanel = ({ seriesId }) => {
  const normalFindings = [
    { label: 'Lower Chest', status: 'Clear', detail: 'No evidence of consolidation or pleural effusion.' },
    { label: 'Mediastinum', status: 'Unremarkable', detail: 'Normal heart size and mediastinal contours.' },
    { label: 'Liver', status: 'Normal', detail: 'Homogeneous parenchyma, no focal lesions detected.' },
    { label: 'Spleen', status: 'Normal', detail: 'Spleen is within normal size limits.' },
  ];

  const criticalFindings = [
    { 
      label: 'Gastrointestinal Tract', 
      status: 'Acute Appendicitis', 
      severity: 'critical', 
      detail: 'Dilated appendix (9mm) with surrounding fat stranding and appendicolith.' 
    },
    { 
      label: 'Peritoneum', 
      status: 'Mesenteric Stranding', 
      severity: 'critical', 
      detail: 'Right mesenteric intraperitoneal fat stranding noted, likely reactive.' 
    },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Activity size={20} color="var(--accent-primary)" /> AI Analysis Report
        </h2>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
          Inference complete for {seriesId.toUpperCase()}
        </p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
        
        {/* Normal Findings Section */}
        <section style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <ShieldCheck size={16} color="var(--severity-normal)" />
            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>NORMAL FINDINGS</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {normalFindings.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                style={findingCardStyle}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{item.label}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--severity-normal)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <CheckCircle2 size={12} /> {item.status}
                  </span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Critical Findings Section */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <AlertCircle size={16} color="var(--severity-critical)" />
            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>CRITICAL OBSERVATIONS</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {criticalFindings.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                style={{ ...findingCardStyle, borderLeft: '3px solid var(--severity-critical)', background: 'rgba(239, 68, 68, 0.05)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.label}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--severity-critical)', fontWeight: 700 }}>ACTION REQUIRED</span>
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500, marginBottom: '0.4rem' }}>{item.status}</div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{item.detail}</p>
                <div style={{ marginTop: '0.8rem', display: 'flex', gap: '0.5rem' }}>
                  <button style={actionButtonStyle}>Flag for Review</button>
                  <button style={{ ...actionButtonStyle, background: 'var(--accent-primary)', color: 'white' }}>Annotate</button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', background: 'var(--bg-tertiary)' }}>
        <button style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <FileText size={18} /> Generate Full Report
        </button>
      </div>
    </div>
  );
};

const findingCardStyle = {
  padding: '1rem',
  borderRadius: '8px',
  backgroundColor: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
};

const actionButtonStyle = {
  padding: '0.4rem 0.8rem',
  borderRadius: '4px',
  border: '1px solid var(--border-color)',
  background: 'transparent',
  color: 'var(--text-secondary)',
  fontSize: '0.7rem',
  cursor: 'pointer',
  fontWeight: 500
};


export default AnalysisPanel;
