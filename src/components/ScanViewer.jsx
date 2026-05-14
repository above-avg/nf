import React, { useRef, useEffect, useState } from 'react';
import { Maximize2, ZoomIn, ZoomOut, RotateCcw, Crosshair } from 'lucide-react';

const ScanViewer = ({ seriesId }) => {
  const canvasRef = useRef(null);
  const [slice, setSlice] = useState(50);
  const maxSlices = 112;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Simulating a scan slice drawing
    const drawSlice = (n) => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);
      
      // Background
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // Draw a "brain/body" cross section mock
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = 180 + Math.sin(n / 10) * 5;

      // Outer boundary (Skull/Shell)
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, radius, radius * 1.2, 0, 0, Math.PI * 2);
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 15;
      ctx.stroke();

      // Inner details (simulated tissues)
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        const offset = (n + i * 20) % 100;
        ctx.ellipse(
          centerX + Math.cos(offset / 10) * 40,
          centerY + Math.sin(offset / 15) * 60,
          30 + Math.sin(n / 5) * 10,
          50 + Math.cos(n / 8) * 20,
          offset / 50,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(100, 100, 100, ${0.1 + (i / 10)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(150, 150, 150, 0.2)`;
        ctx.stroke();
      }

      // Add a "Finding" highlight if it's a specific slice
      if (Math.abs(n - 65) < 5) {
        ctx.beginPath();
        ctx.arc(centerX + 60, centerY - 80, 25, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.6)';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = 'rgba(239, 68, 68, 0.1)';
        ctx.fill();
      }

      // Crosshair
      ctx.strokeStyle = 'rgba(79, 70, 229, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX, 0); ctx.lineTo(centerX, height);
      ctx.moveTo(0, centerY); ctx.lineTo(width, centerY);
      ctx.stroke();

      // Text Overlays
      ctx.fillStyle = '#94a3b8';
      ctx.font = '12px Inter';
      ctx.fillText(`SLICE: ${n} / ${maxSlices}`, 20, 30);
      ctx.fillText(`W: 400 L: 40`, 20, 50);
      ctx.fillText(`SERIES: ${seriesId.toUpperCase()}`, width - 150, 30);
      ctx.fillText(`PATIENT: DOE, JOHN`, width - 150, 50);
      
      // Orientation letters
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 16px Inter';
      ctx.fillText('A', centerX, 30);
      ctx.fillText('P', centerX, height - 20);
      ctx.fillText('L', 20, centerY);
      ctx.fillText('R', width - 30, centerY);
    };

    drawSlice(slice);

    const handleWheel = (e) => {
      e.preventDefault();
      setSlice(prev => {
        const next = prev + (e.deltaY > 0 ? 1 : -1);
        return Math.max(0, Math.min(maxSlices, next));
      });
    };

    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', handleWheel);
  }, [slice, seriesId]);

  return (
    <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <div className="glass" style={{ position: 'absolute', top: '1rem', left: '1rem', padding: '0.5rem', borderRadius: '8px', display: 'flex', gap: '0.5rem', zIndex: 5 }}>
        <button style={toolButtonStyle}><ZoomIn size={18} /></button>
        <button style={toolButtonStyle}><ZoomOut size={18} /></button>
        <button style={toolButtonStyle}><Crosshair size={18} /></button>
        <button style={toolButtonStyle}><RotateCcw size={18} /></button>
        <button style={toolButtonStyle}><Maximize2 size={18} /></button>
      </div>

      <div style={{ flex: 1, backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <canvas
          ref={canvasRef}
          width={800}
          height={800}
          style={{ cursor: 'ns-resize', maxWidth: '100%', maxHeight: '100%' }}
        />
      </div>

      <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', minWidth: '60px' }}>Slice {slice}</span>
        <input
          type="range"
          min="0"
          max={maxSlices}
          value={slice}
          onChange={(e) => setSlice(parseInt(e.target.value))}
          style={{ flex: 1, accentColor: 'var(--accent-primary)' }}
        />
      </div>
    </div>
  );
};

const toolButtonStyle = {
  background: 'transparent',
  border: 'none',
  color: 'var(--text-primary)',
  cursor: 'pointer',
  padding: '0.4rem',
  borderRadius: '4px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  hover: { backgroundColor: 'var(--bg-tertiary)' }
};

export default ScanViewer;
