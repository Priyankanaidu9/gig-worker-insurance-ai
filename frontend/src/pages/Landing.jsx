import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)' }}>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="navbar-brand">
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              color: 'white',
              fontWeight: '700'
            }}>
              🛡️
            </div>
            <span>GigProtect</span>
          </div>
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/login')}
            style={{ padding: '10px 24px' }}
          >
            Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container">
        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingTop: '60px', paddingBottom: '80px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            {/* Left Content */}
            <div>
              <div style={{
                display: 'inline-block',
                background: 'rgba(59, 130, 246, 0.1)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                color: '#93c5fd',
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '13px',
                fontWeight: '600',
                marginBottom: '20px'
              }}>
                AI-Powered Parametric Insurance
              </div>

              <h1 style={{
                fontSize: '56px',
                fontWeight: '700',
                lineHeight: '1.1',
                marginBottom: '20px',
                color: '#f1f5f9'
              }}>
                Income Protection for Gig Workers
              </h1>

              <p style={{
                fontSize: '18px',
                color: '#cbd5e1',
                marginBottom: '30px',
                lineHeight: '1.8'
              }}>
                Get automatic payouts when disruptions like heavy rain, floods, or strikes prevent you from earning. No paperwork. Instant claims.
              </p>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '40px' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => navigate('/register')}
                  style={{ width: 'auto', padding: '14px 32px' }}
                >
                  Get Started - ₹50/week
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => navigate('/admin-dashboard')}
                  style={{ width: 'auto' }}
                >
                  View Demo Dashboard
                </button>
              </div>

              {/* Features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '20px' }}>🤖</span>
                  <span style={{ color: '#cbd5e1' }}><strong>AI-Powered:</strong> Smart risk scoring</span>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '20px' }}>⚡</span>
                  <span style={{ color: '#cbd5e1' }}><strong>Instant Payouts:</strong> 2 hours avg</span>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '20px' }}>📋</span>
                  <span style={{ color: '#cbd5e1' }}><strong>No Paperwork:</strong> Automatic claims</span>
                </div>
              </div>
            </div>

            {/* Right Side - Card */}
            <div style={{
              background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
              borderRadius: '16px',
              padding: '40px',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '120px',
                height: '120px',
                background: 'rgba(59, 130, 246, 0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
                fontSize: '60px'
              }}>
                🚴
              </div>

              <div style={{
                textAlign: 'center',
                marginBottom: '30px'
              }}>
                <div style={{
                  color: '#cbd5e1',
                  fontSize: '14px',
                  marginBottom: '8px'
                }}>Coverage</div>
                <div style={{
                  color: '#f1f5f9',
                  fontSize: '24px',
                  fontWeight: '700'
                }}>₹15,000/month</div>
              </div>

              <div style={{
                background: 'rgba(0, 0, 0, 0.2)',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '20px',
                textAlign: 'center',
                width: '100%'
              }}>
                <div style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '4px' }}>Avg. Payout Time</div>
                <div style={{ color: '#10b981', fontSize: '20px', fontWeight: '700' }}>2 hours</div>
              </div>

              <div style={{
                background: 'rgba(0, 0, 0, 0.2)',
                borderRadius: '12px',
                padding: '16px',
                width: '100%',
                textAlign: 'center'
              }}>
                <div style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '4px' }}>Protected Events</div>
                <div style={{ color: '#f1f5f9', fontSize: '14px', fontWeight: '600' }}>
                  6+ disruption types monitored
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        borderTop: '1px solid rgba(59, 130, 246, 0.2)',
        paddingTop: '40px',
        paddingBottom: '40px',
        textAlign: 'center',
        color: '#94a3b8'
      }}>
        <div className="container">
          <p>&copy; 2026 GigProtect. AI-Powered Insurance for Gig Workers.</p>
        </div>
      </div>
    </div>
  );
}
