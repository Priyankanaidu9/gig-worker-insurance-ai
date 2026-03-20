import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function WorkerDashboard() {
  const [user, setUser] = useState(null);
  const [policy, setPolicy] = useState(null);
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState('dashboard');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (!userData || !token) {
      navigate('/login');
    } else {
      setUser(JSON.parse(userData));
    }
  }, [navigate]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        
        // Fetch user stats
        const statsRes = await axios.get('http://localhost:3000/api/workers/stats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUserStats(statsRes.data);

        // Fetch policy
        const policyRes = await axios.get('http://localhost:3000/api/policies/my-policy', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setPolicy(policyRes.data);
      } catch (err) {
        console.error('Failed to fetch user data:', err);
        // Set some defaults
        setUserStats({
          weeklyPremium: 50,
          maxCoverage: 15000,
          reputation: 85,
          riskLevel: 'Low',
          claimsCount: 0
        });
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchUserData();
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Navigation items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'policies', label: 'Insurance Policy', icon: '📋' },
    { id: 'disruptions', label: 'Disruptions', icon: '⚠️' },
    { id: 'claims', label: 'Claims', icon: '📄' },
    { id: 'reputation', label: 'Reputation', icon: '⭐' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0f172a' }}>
      {/* SIDEBAR */}
      <div style={{
        width: '280px',
        background: '#1e293b',
        borderRight: '1px solid #334155',
        padding: '24px 0',
        overflowY: 'auto',
        position: 'fixed',
        height: '100vh',
        left: 0,
        top: 0
      }}>
        {/* Logo */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          paddingLeft: '20px',
          paddingRight: '20px',
          marginBottom: '32px'
        }}>
          <div style={{
            width: '44px',
            height: '44px',
            background: '#3b82f6',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            color: 'white'
          }}>
            🛡️
          </div>
          <div>
            <div style={{
              color: '#f1f5f9',
              fontSize: '16px',
              fontWeight: '700'
            }}>
              GigProtect
            </div>
            <div style={{
              color: '#94a3b8',
              fontSize: '12px'
            }}>
              Insurance Platform
            </div>
          </div>
        </div>

        {/* User Profile Card */}
        {user && (
          <div style={{
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '12px',
            padding: '16px',
            marginLeft: '20px',
            marginRight: '20px',
            marginBottom: '24px'
          }}>
            <div style={{
              color: '#cbd5e1',
              fontSize: '12px',
              textTransform: 'uppercase',
              fontWeight: '700',
              marginBottom: '4px',
              opacity: 0.7
            }}>
              Logged In As
            </div>
            <div style={{
              color: '#f1f5f9',
              fontSize: '16px',
              fontWeight: '700',
              marginBottom: '8px'
            }}>
              {user.name}
            </div>
            <div style={{
              color: '#94a3b8',
              fontSize: '12px',
              marginBottom: '8px'
            }}>
              📍 {user.workingLocation || 'Location not set'}
            </div>
            <div style={{
              color: '#94a3b8',
              fontSize: '11px'
            }}>
              💼 {user.deliveryPlatform || 'Platform not set'}
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <nav>
          {navItems.map(item => (
            <div
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                paddingLeft: '20px',
                paddingRight: '20px',
                paddingTop: '12px',
                paddingBottom: '12px',
                marginBottom: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: activePage === item.id ? '#3b82f6' : '#94a3b8',
                background: activePage === item.id ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                borderLeft: activePage === item.id ? '3px solid #3b82f6' : '3px solid transparent',
                transition: 'all 0.3s',
                fontSize: '14px'
              }}
              onMouseEnter={(e) => {
                if (activePage !== item.id) {
                  e.target.style.color = '#cbd5e1';
                  e.target.style.background = 'rgba(203, 213, 225, 0.05)';
                }
              }}
              onMouseLeave={(e) => {
                if (activePage !== item.id) {
                  e.target.style.color = '#94a3b8';
                  e.target.style.background = 'transparent';
                }
              }}
            >
              <span style={{ fontSize: '18px' }}>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </nav>

        {/* Admin & Risk Section */}
        <div style={{ marginTop: '32px', paddingLeft: '20px', paddingRight: '20px', borderTop: '1px solid #334155', paddingTop: '20px' }}>
          <div
            onClick={() => navigate('/admin-dashboard')}
            style={{
              paddingLeft: '20px',
              paddingRight: '20px',
              paddingTop: '12px',
              paddingBottom: '12px',
              marginBottom: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: '#94a3b8',
              transition: 'all 0.3s',
              fontSize: '14px',
              marginLeft: '-20px',
              marginRight: '-20px',
              paddingLeft: '20px'
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#cbd5e1';
              e.target.style.background = 'rgba(203, 213, 225, 0.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = '#94a3b8';
              e.target.style.background = 'transparent';
            }}
          >
            <span style={{ fontSize: '18px' }}>👨‍💼</span>Admin Dashboard
          </div>

          <div
            onClick={() => setActivePage('heatmap')}
            style={{
              paddingLeft: '20px',
              paddingRight: '20px',
              paddingTop: '12px',
              paddingBottom: '12px',
              marginBottom: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: activePage === 'heatmap' ? '#3b82f6' : '#94a3b8',
              background: activePage === 'heatmap' ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
              borderLeft: activePage === 'heatmap' ? '3px solid #3b82f6' : '3px solid transparent',
              transition: 'all 0.3s',
              fontSize: '14px',
              marginLeft: '-20px',
              marginRight: '-20px',
              paddingLeft: '20px'
            }}
            onMouseEnter={(e) => {
              if (activePage !== 'heatmap') {
                e.target.style.color = '#cbd5e1';
                e.target.style.background = 'rgba(203, 213, 225, 0.05)';
              }
            }}
            onMouseLeave={(e) => {
              if (activePage !== 'heatmap') {
                e.target.style.color = '#94a3b8';
                e.target.style.background = 'transparent';
              }
            }}
          >
            <span style={{ fontSize: '18px' }}>🗺️</span>Risk Heatmap
          </div>
        </div>

        {/* Logout */}
        <div style={{ borderTop: '1px solid #334155', marginTop: '32px', paddingTop: '20px' }}>
          <button
            onClick={handleLogout}
            style={{
              marginLeft: '20px',
              marginRight: '20px',
              width: 'calc(100% - 40px)',
              padding: '12px 16px',
              background: '#dc2626',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#b91c1c'}
            onMouseLeave={(e) => e.target.style.background = '#dc2626'}
          >
            ← Logout
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{
        marginLeft: '280px',
        flex: 1,
        padding: '32px 40px',
        overflowY: 'auto'
      }}>
        {activePage === 'dashboard' && (
          <DashboardPage user={user} policy={policy} userStats={userStats} loading={loading} />
        )}
        {activePage === 'policies' && <PoliciesPageComponent user={user} policy={policy} setPolicy={setPolicy} />}
        {activePage === 'claims' && <ClaimsPageComponent user={user} />}
        {activePage === 'disruptions' && <DisruptionsPageComponent user={user} />}
        {activePage === 'reputation' && <ReputationPageComponent user={user} />}
      </div>
    </div>
  );
}

// DASHBOARD PAGE - PERSONALIZED
function DashboardPage({ user, policy, userStats, loading }) {
  return (
    <>
      {/* Welcome Section */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{
          color: '#f1f5f9',
          fontSize: '32px',
          fontWeight: '700',
          margin: '0 0 8px 0'
        }}>
          Welcome back, {user?.name?.split(' ')[0]}
        </h1>
        <p style={{
          color: '#94a3b8',
          fontSize: '16px',
          margin: '0'
        }}>
          Here's your personalized insurance overview
        </p>
      </div>

      {/* Stats Cards - PERSONALIZED */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '32px'
      }}>
        {/* Insurance Status */}
        <div style={{
          background: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '12px',
          padding: '24px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>🛡️</div>
          <div style={{
            color: '#94a3b8',
            fontSize: '13px',
            marginBottom: '8px'
          }}>
            Insurance Status
          </div>
          <div style={{
            color: '#f1f5f9',
            fontSize: '20px',
            fontWeight: '700'
          }}>
            {policy ? 'Protected' : 'Not Active'}
          </div>
          <div style={{
            display: 'inline-block',
            background: policy ? 'rgba(16, 185, 129, 0.2)' : 'rgba(251, 191, 36, 0.2)',
            color: policy ? '#10b981' : '#f59e0b',
            padding: '4px 12px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: '600',
            marginTop: '8px'
          }}>
            {policy ? '✓ Active' : '⚠ Inactive'}
          </div>
        </div>

        {/* Weekly Premium - PERSONALIZED */}
        <div style={{
          background: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '12px',
          padding: '24px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>📈</div>
          <div style={{
            color: '#94a3b8',
            fontSize: '13px',
            marginBottom: '8px'
          }}>
            Your Weekly Premium
          </div>
          <div style={{
            color: '#f1f5f9',
            fontSize: '24px',
            fontWeight: '700'
          }}>
            ₹{policy?.weeklyPremium || userStats?.weeklyPremium || 50}
          </div>
          <div style={{
            color: '#64748b',
            fontSize: '11px',
            marginTop: '8px'
          }}>
            Based on ₹{user?.averageDailyIncome || 'N/A'}/day income
          </div>
        </div>

        {/* Earnings Protected - PERSONALIZED */}
        <div style={{
          background: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '12px',
          padding: '24px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>💰</div>
          <div style={{
            color: '#94a3b8',
            fontSize: '13px',
            marginBottom: '8px'
          }}>
            Max Coverage/Month
          </div>
          <div style={{
            color: '#f1f5f9',
            fontSize: '20px',
            fontWeight: '700'
          }}>
            ₹{policy?.maxDailyCompensation || userStats?.maxCoverage || 15000}
          </div>
          <div style={{
            color: '#64748b',
            fontSize: '11px',
            marginTop: '8px'
          }}>
            {policy?.riskScore && `Risk Score: ${policy.riskScore}`}
          </div>
        </div>

        {/* Reputation Score - PERSONALIZED */}
        <div style={{
          background: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '12px',
          padding: '24px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>⭐</div>
          <div style={{
            color: '#94a3b8',
            fontSize: '13px',
            marginBottom: '8px'
          }}>
            Your Reputation
          </div>
          <div style={{
            color: '#f1f5f9',
            fontSize: '20px',
            fontWeight: '700'
          }}>
            {user?.reputationScore || userStats?.reputation || 85}/100
          </div>
          <div style={{
            display: 'inline-block',
            background: 'rgba(59, 130, 246, 0.2)',
            color: '#3b82f6',
            padding: '4px 12px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: '600',
            marginTop: '8px'
          }}>
            Good Standing
          </div>
        </div>
      </div>

      {/* Main Content Row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 300px',
        gap: '24px'
      }}>
        {/* Active Policy Card - PERSONALIZED */}
        <div style={{
          background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
          borderRadius: '16px',
          padding: '32px',
          color: 'white'
        }}>
          {loading ? (
            <div style={{ color: '#e0e7ff' }}>Loading your policy...</div>
          ) : policy ? (
            <>
              <div style={{
                fontSize: '14px',
                opacity: 0.9,
                marginBottom: '4px'
              }}>
                Your Active Policy
              </div>
              <h2 style={{
                fontSize: '28px',
                fontWeight: '700',
                margin: '0 0 24px 0'
              }}>
                {policy?.planName || 'Standard Protection Plan'}
              </h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '32px',
                marginTop: '24px'
              }}>
                <div>
                  <div style={{
                    fontSize: '13px',
                    opacity: 0.85,
                    marginBottom: '8px'
                  }}>
                    Coverage Period
                  </div>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '600'
                  }}>
                    {new Date(policy.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(policy.expiryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                <div>
                  <div style={{
                    fontSize: '13px',
                    opacity: 0.85,
                    marginBottom: '8px'
                  }}>
                    Your Coverage Amount
                  </div>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '600'
                  }}>
                    ₹{policy.maxDailyCompensation}/month
                  </div>
                </div>
                <div>
                  <div style={{
                    fontSize: '13px',
                    opacity: 0.85,
                    marginBottom: '8px'
                  }}>
                    Next Payment Due
                  </div>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '600'
                  }}>
                    {new Date(policy.expiryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                <div>
                  <div style={{
                    fontSize: '13px',
                    opacity: 0.85,
                    marginBottom: '8px'
                  }}>
                    Your Weekly Premium
                  </div>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '600'
                  }}>
                    ₹{policy.weeklyPremium}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <button
              onClick={async () => {
                try {
                  const token = localStorage.getItem('token');
                  const res = await axios.post('http://localhost:3000/api/policies/activate', {}, {
                    headers: { Authorization: `Bearer ${token}` }
                  });
                  window.location.reload();
                } catch (err) {
                  console.error(err);
                }
              }}
              style={{
                padding: '12px 24px',
                background: 'white',
                color: '#3b82f6',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px'
              }}
            >
              Activate My Policy Now
            </button>
          )}
        </div>

        {/* Risk Level - PERSONALIZED */}
        <div style={{
          background: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '12px',
          padding: '24px'
        }}>
          <h3 style={{
            color: '#f1f5f9',
            fontSize: '18px',
            fontWeight: '700',
            margin: '0 0 20px 0'
          }}>
            Your Risk Profile
          </h3>

          <div style={{ marginBottom: '16px' }}>
            <div style={{
              color: '#cbd5e1',
              fontSize: '13px',
              marginBottom: '8px'
            }}>
              Location Risk
            </div>
            <div style={{
              display: 'inline-block',
              background: 'rgba(16, 185, 129, 0.2)',
              color: '#10b981',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '600'
            }}>
              {policy?.riskLevel || 'Low'} Risk
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <div style={{
              color: '#cbd5e1',
              fontSize: '13px',
              marginBottom: '8px'
            }}>
              Weather Impact
            </div>
            <div style={{
              display: 'inline-block',
              background: 'rgba(251, 191, 36, 0.2)',
              color: '#f59e0b',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '600'
            }}>
              Moderate
            </div>
          </div>

          <div>
            <div style={{
              color: '#cbd5e1',
              fontSize: '13px',
              marginBottom: '8px'
            }}>
              Traffic Risk
            </div>
            <div style={{
              display: 'inline-block',
              background: 'rgba(16, 185, 129, 0.2)',
              color: '#10b981',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '600'
            }}>
              Normal
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Policies Page Component - PERSONALIZED PRICING
function PoliciesPageComponent({ user, policy, setPolicy }) {
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Calculate personalized plans based on user income
  const dailyIncome = user?.averageDailyIncome || 500;
  const weeklyIncome = dailyIncome * 7;
  
  const plans = [
    {
      name: 'Basic Protection',
      description: 'Essential coverage for daily needs',
      price: Math.round(50 + (weeklyIncome / 100) * 0.2),
      period: 'week',
      payout: Math.round(dailyIncome * 14), // 2 weeks earnings
      features: ['Illness Coverage', 'Accident Coverage', '7-day coverage', 'Email support']
    },
    {
      name: 'Standard Protection',
      description: 'Complete coverage with priority support',
      price: Math.round(50 + (weeklyIncome / 100) * 0.5),
      period: 'week',
      payout: Math.round(dailyIncome * 30), // 1 month earnings
      features: ['Illness Coverage', 'Accident Coverage', 'Weather Coverage', '7-day coverage', 'Priority support', 'Instant payouts'],
      recommended: true
    },
    {
      name: 'Premium Protection',
      description: 'Maximum coverage with 24/7 support',
      price: Math.round(50 + (weeklyIncome / 100) * 0.8),
      period: 'week',
      payout: Math.round(dailyIncome * 45), // 1.5 months earnings
      features: ['All inclusive', 'Extended coverage', 'Accident + Illness + Weather + Traffic', '7-day coverage', '24/7 phone support', 'Instant payouts', 'Claim escalation']
    }
  ];

  return (
    <div>
      <h2 style={{ color: '#f1f5f9', fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>
        Insurance Policies For You
      </h2>
      <p style={{ color: '#94a3b8', marginBottom: '8px' }}>
        Personalized plans based on your ₹{dailyIncome}/day income
      </p>
      <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '32px' }}>
        Platform: {user?.deliveryPlatform} | Location: {user?.workingLocation}
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px'
      }}>
        {plans.map((plan, idx) => (
          <div key={idx} style={{
            background: '#1e293b',
            border: plan.recommended ? '2px solid #3b82f6' : '1px solid #334155',
            borderRadius: '12px',
            padding: '28px',
            position: 'relative',
            cursor: 'pointer',
            transition: 'all 0.3s',
            transform: selectedPlan === idx ? 'scale(1.05)' : 'scale(1)'
          }}
          onClick={() => setSelectedPlan(selectedPlan === idx ? null : idx)}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = selectedPlan === idx ? 'scale(1.05)' : 'scale(1)'}
          >
            {plan.recommended && (
              <div style={{
                position: 'absolute',
                top: '-12px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: '#3b82f6',
                color: 'white',
                padding: '4px 16px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '700'
              }}>
                BEST FOR YOU
              </div>
            )}

            <h3 style={{ color: '#f1f5f9', fontSize: '20px', fontWeight: '700', margin: '0 0 4px 0' }}>
              {plan.name}
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '13px', margin: '0 0 12px 0' }}>
              {plan.description}
            </p>

            <div style={{ marginBottom: '24px' }}>
              <span style={{ color: '#f1f5f9', fontSize: '32px', fontWeight: '700' }}>
                ₹{plan.price}
              </span>
              <span style={{ color: '#94a3b8', fontSize: '14px', marginLeft: '8px' }}>
                /{plan.period}
              </span>
            </div>

            <div style={{
              background: 'rgba(59, 130, 246, 0.1)',
              padding: '12px',
              borderRadius: '8px',
              marginBottom: '20px',
              textAlign: 'center'
            }}>
              <div style={{ color: '#94a3b8', fontSize: '12px', marginBottom: '4px' }}>
                Maximum Payout (Based on your income)
              </div>
              <div style={{ color: '#3b82f6', fontSize: '18px', fontWeight: '700' }}>
                ₹{plan.payout.toLocaleString()}
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              {plan.features.map((feature, i) => (
                <div key={i} style={{
                  color: '#cbd5e1',
                  fontSize: '14px',
                  marginBottom: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <span style={{ color: '#10b981' }}>✓</span>
                  {feature}
                </div>
              ))}
            </div>

            <button style={{
              width: '100%',
              padding: '12px',
              background: plan.recommended ? '#3b82f6' : 'rgba(59, 130, 246, 0.1)',
              color: plan.recommended ? 'white' : '#3b82f6',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = plan.recommended ? '#2563eb' : 'rgba(59, 130, 246, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = plan.recommended ? '#3b82f6' : 'rgba(59, 130, 246, 0.1)';
            }}
            onClick={async () => {
              try {
                const token = localStorage.getItem('token');
                const res = await axios.post('http://localhost:3000/api/policies/activate', {
                  planName: plan.name
                }, {
                  headers: { Authorization: `Bearer ${token}` }
                });
                setPolicy(res.data);
                alert(`Successfully activated ${plan.name}!`);
              } catch (err) {
                console.error('Failed to activate plan:', err);
                alert('Failed to activate plan');
              }
            }}
            >
              Select This Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Claims Page Component
function ClaimsPageComponent({ user }) {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:3000/api/claims/my-claims', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setClaims(res.data || []);
      } catch (err) {
        console.error('Failed to fetch claims:', err);
        setClaims([]);
      } finally {
        setLoading(false);
      }
    };
    fetchClaims();
  }, []);

  return (
    <div>
      <h2 style={{ color: '#f1f5f9', fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>
        Your Claim History
      </h2>
      <p style={{ color: '#94a3b8', marginBottom: '32px' }}>
        Track all your insurance claims and their status
      </p>

      {loading ? (
        <div style={{ color: '#94a3b8', textAlign: 'center', padding: '40px' }}>
          Loading your claims...
        </div>
      ) : claims.length === 0 ? (
        <div style={{
          background: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '12px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>📋</div>
          <h3 style={{ color: '#f1f5f9', margin: '0 0 8px 0' }}>No Claims Yet</h3>
          <p style={{ color: '#94a3b8', margin: '0' }}>
            You haven't filed any insurance claims. If you experience an eligible event, you can file a claim.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {claims.map((claim, idx) => (
            <div key={idx} style={{
              background: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '12px',
              padding: '20px',
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              alignItems: 'center',
              gap: '20px'
            }}>
              <div>
                <h3 style={{ color: '#f1f5f9', fontSize: '16px', fontWeight: '700', margin: '0 0 8px 0' }}>
                  {claim.type?.charAt(0).toUpperCase() + claim.type?.slice(1)} Claim
                </h3>
                <div style={{ color: '#94a3b8', fontSize: '14px' }}>
                  Filed on {new Date(claim.createdAt).toLocaleDateString()}
                </div>
                <div style={{ color: '#64748b', fontSize: '13px', marginTop: '4px' }}>
                  Amount: ₹{claim.amount?.toLocaleString()}
                </div>
              </div>
              <div style={{
                display: 'inline-block',
                background: claim.status === 'approved' ? 'rgba(16, 185, 129, 0.2)' :
                           claim.status === 'pending' ? 'rgba(251, 191, 36, 0.2)' :
                           'rgba(239, 68, 68, 0.2)',
                color: claim.status === 'approved' ? '#10b981' :
                      claim.status === 'pending' ? '#f59e0b' :
                      '#ef4444',
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '600'
              }}>
                {claim.status?.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Disruptions Page Component - PERSONALIZED
function DisruptionsPageComponent({ user }) {
  const [disruptions, setDisruptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDisruptions = async () => {
      try {
        const token = localStorage.getItem('token');
        const location = user?.workingLocation || 'General';
        const res = await axios.get(`http://localhost:3000/api/disruptions/my-location?location=${location}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDisruptions(res.data || []);
      } catch (err) {
        console.error('Failed to fetch disruptions:', err);
        setDisruptions([]);
      } finally {
        setLoading(false);
      }
    };
    fetchDisruptions();
  }, [user]);

  const disruptionEmojis = {
    weather: '🌧️',
    traffic: '🚦',
    event: '📢',
    accident: '⚠️',
    maintenance: '🛠️'
  };

  return (
    <div>
      <h2 style={{ color: '#f1f5f9', fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>
        Service Disruptions & Alerts
      </h2>
      <p style={{ color: '#94a3b8', marginBottom: '32px' }}>
        Real-time disruptions in {user?.workingLocation} affecting your earnings
      </p>

      {loading ? (
        <div style={{ color: '#94a3b8', textAlign: 'center', padding: '40px' }}>
          Loading disruptions...
        </div>
      ) : disruptions.length === 0 ? (
        <div style={{
          background: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '12px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>✅</div>
          <h3 style={{ color: '#f1f5f9', margin: '0 0 8px 0' }}>No Disruptions</h3>
          <p style={{ color: '#94a3b8', margin: '0' }}>
            Everything looks good in your area. You're clear to work!
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {disruptions.map((disruption, idx) => (
            <div key={idx} style={{
              background: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '12px',
              padding: '20px',
              display: 'grid',
              gridTemplateColumns: '50px 1fr auto',
              alignItems: 'center',
              gap: '16px'
            }}>
              <div style={{ fontSize: '32px', textAlign: 'center' }}>
                {disruptionEmojis[disruption.type?.toLowerCase()] || '📌'}
              </div>
              <div>
                <h3 style={{ color: '#f1f5f9', fontSize: '16px', fontWeight: '700', margin: '0 0 8px 0' }}>
                  {disruption.title}
                </h3>
                <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                  {disruption.description}
                </div>
                <div style={{ color: '#64748b', fontSize: '12px', marginTop: '8px' }}>
                  Impact: {disruption.affectedArea} | Duration: {disruption.duration}
                </div>
              </div>
              <div style={{
                background: disruption.severity === 'high' ? 'rgba(239, 68, 68, 0.2)' :
                           disruption.severity === 'medium' ? 'rgba(251, 191, 36, 0.2)' :
                           'rgba(59, 130, 246, 0.2)',
                color: disruption.severity === 'high' ? '#ef4444' :
                      disruption.severity === 'medium' ? '#f59e0b' :
                      '#3b82f6',
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '600'
              }}>
                {disruption.severity?.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Reputation Page Component - PERSONALIZED
function ReputationPageComponent({ user }) {
  const metrics = [
    {
      label: 'Completion Rate',
      value: `${user?.completionRate || 98}%`,
      description: 'Orders you completed successfully',
      icon: '✓',
      color: '#10b981'
    },
    {
      label: 'On-Time Rate',
      value: `${user?.onTimeRate || 96}%`,
      description: 'Deliveries completed on time',
      icon: '⏱️',
      color: '#3b82f6'
    },
    {
      label: 'Customer Rating',
      value: user?.customerRating || 4.8,
      description: 'Average rating from customers',
      icon: '⭐',
      color: '#f59e0b'
    },
    {
      label: 'Active Days',
      value: `${user?.activeDays || 24}`,
      description: 'Days worked this month',
      icon: '📅',
      color: '#8b5cf6'
    }
  ];

  return (
    <div>
      <h2 style={{ color: '#f1f5f9', fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>
        Your Reputation
      </h2>
      <p style={{ color: '#94a3b8', marginBottom: '8px' }}>
        {user?.name}'s performance on {user?.deliveryPlatform}
      </p>
      <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '32px' }}>
        📍 {user?.workingLocation}
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '32px'
      }}>
        {metrics.map((metric, idx) => (
          <div key={idx} style={{
            background: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '12px',
            padding: '24px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>{metric.icon}</div>
            <div style={{
              color: metric.color,
              fontSize: '28px',
              fontWeight: '700',
              marginBottom: '4px'
            }}>
              {metric.value}
            </div>
            <div style={{
              color: '#f1f5f9',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '4px'
            }}>
              {metric.label}
            </div>
            <div style={{
              color: '#64748b',
              fontSize: '12px'
            }}>
              {metric.description}
            </div>
          </div>
        ))}
      </div>

      {/* Tips Section */}
      <div style={{
        background: 'rgba(59, 130, 246, 0.1)',
        border: '1px solid #334155',
        borderRadius: '12px',
        padding: '24px'
      }}>
        <h3 style={{ color: '#f1f5f9', fontSize: '18px', fontWeight: '700', margin: '0 0 16px 0' }}>
          💡 Tips to Boost Your Reputation
        </h3>
        <div style={{ display: 'grid', gap: '12px' }}>
          <div style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-start'
          }}>
            <span style={{ color: '#3b82f6', fontWeight: '700' }}>→</span>
            <div>
              <div style={{ color: '#f1f5f9', fontWeight: '600', marginBottom: '2px' }}>
                Complete orders promptly
              </div>
              <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                Faster completion times increase customer satisfaction and your overall rating
              </div>
            </div>
          </div>
          <div style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-start'
          }}>
            <span style={{ color: '#3b82f6', fontWeight: '700' }}>→</span>
            <div>
              <div style={{ color: '#f1f5f9', fontWeight: '600', marginBottom: '2px' }}>
                Maintain consistent attendance
              </div>
              <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                Working regularly shows reliability to both the platform and customers
              </div>
            </div>
          </div>
          <div style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-start'
          }}>
            <span style={{ color: '#3b82f6', fontWeight: '700' }}>→</span>
            <div>
              <div style={{ color: '#f1f5f9', fontWeight: '600', marginBottom: '2px' }}>
                Communicate professionally
              </div>
              <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                Stay in touch with customers and respond to support tickets quickly
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
