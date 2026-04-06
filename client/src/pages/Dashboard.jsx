import { LayoutDashboard } from 'lucide-react';

export default function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <div style={{ 
        width: 80, height: 80, borderRadius: '50%', 
        background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(99,102,241,0.05))',
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 
      }}>
        <LayoutDashboard size={36} color="#6366f1" />
      </div>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>Dashboard</h1>
      <p style={{ fontSize: 16, color: 'var(--text-muted)', maxWidth: 400, lineHeight: 1.6 }}>
        Coming Soon — Analytics requirements will be provided separately.
      </p>
      <div style={{ 
        marginTop: 32, padding: '12px 24px', borderRadius: 8, 
        background: 'rgba(99,102,241,0.08)', color: '#6366f1', fontSize: 13, fontWeight: 500 
      }}>
        PENDING
      </div>
    </div>
  );
}
