import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryPlatform, setDeliveryPlatform] = useState('Swiggy');
  const [workingLocation, setWorkingLocation] = useState('');
  const [averageDailyIncome, setAverageDailyIncome] = useState(500);
  const [role, setRole] = useState('worker');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/api/auth/register', {
        name,
        email,
        password,
        role,
        phone,
        deliveryPlatform,
        workingLocation,
        averageDailyIncome: Number(averageDailyIncome)
      });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate(role === 'admin' ? '/admin-dashboard' : '/worker-dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  // Calculate premium: ₹50/week base + ₹0.5 per ₹100 of income
  const weeklyPremium = 50 + (averageDailyIncome * 7 / 100) * 0.5;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '500px',
        width: '100%'
      }}>
        {/* Back Link */}
        <Link to="/" style={{
          color: '#3b82f6',
          textDecoration: 'none',
          fontSize: '14px',
          marginBottom: '30px',
          display: 'inline-block',
          transition: 'color 0.3s'
        }}
        onMouseEnter={(e) => e.target.style.color = '#60a5fa'}
        onMouseLeave={(e) => e.target.style.color = '#3b82f6'}
        >
          ← Back to Home
        </Link>

        {/* Card Container */}
        <div style={{
          background: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '12px',
          padding: '40px',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)'
        }}>
          {/* Icon */}
          <div style={{
            textAlign: 'center',
            marginBottom: '20px'
          }}>
            <div style={{
              width: '50px',
              height: '50px',
              background: '#3b82f6',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              fontSize: '28px'
            }}>
              📝
            </div>
          </div>

          {/* Heading */}
          <h1 style={{
            color: '#f1f5f9',
            fontSize: '28px',
            fontWeight: '700',
            textAlign: 'center',
            marginBottom: '8px'
          }}>
            Create Account
          </h1>
          <p style={{
            color: '#94a3b8',
            textAlign: 'center',
            fontSize: '14px',
            marginBottom: '30px'
          }}>
            Start protecting your income today
          </p>

          {/* Error Alert */}
          {error && (
            <div style={{
              background: '#7f1d1d',
              color: '#fecaca',
              padding: '12px',
              borderRadius: '8px',
              marginBottom: '20px',
              fontSize: '14px',
              border: '1px solid #ef4444'
            }}>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Full Name */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{
                color: '#cbd5e1',
                fontSize: '13px',
                fontWeight: '500',
                display: 'block',
                marginBottom: '6px'
              }}>
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your full name"
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  background: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#334155'}
              />
            </div>

            {/* Email */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{
                color: '#cbd5e1',
                fontSize: '13px',
                fontWeight: '500',
                display: 'block',
                marginBottom: '6px'
              }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@email.com"
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  background: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#334155'}
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{
                color: '#cbd5e1',
                fontSize: '13px',
                fontWeight: '500',
                display: 'block',
                marginBottom: '6px'
              }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Create a strong password"
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  background: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#334155'}
              />
            </div>

            {/* Phone */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{
                color: '#cbd5e1',
                fontSize: '13px',
                fontWeight: '500',
                display: 'block',
                marginBottom: '6px'
              }}>
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="+91 9876543210"
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  background: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#334155'}
              />
            </div>

            {/* Delivery Platform */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{
                color: '#cbd5e1',
                fontSize: '13px',
                fontWeight: '500',
                display: 'block',
                marginBottom: '6px'
              }}>
                Delivery Platform
              </label>
              <select
                value={deliveryPlatform}
                onChange={(e) => setDeliveryPlatform(e.target.value)}
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  background: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  outline: 'none',
                  cursor: 'pointer',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#334155'}
              >
                <option value="Swiggy" style={{ background: '#1e293b', color: '#f1f5f9' }}>🍔 Swiggy</option>
                <option value="Zomato" style={{ background: '#1e293b', color: '#f1f5f9' }}>🍕 Zomato</option>
                <option value="Amazon" style={{ background: '#1e293b', color: '#f1f5f9' }}>📦 Amazon</option>
                <option value="Zepto" style={{ background: '#1e293b', color: '#f1f5f9' }}>🚀 Zepto</option>
                <option value="Uber" style={{ background: '#1e293b', color: '#f1f5f9' }}>🚗 Uber</option>
                <option value="DoorDash" style={{ background: '#1e293b', color: '#f1f5f9' }}>🏃 DoorDash</option>
              </select>
            </div>

            {/* Working Location */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{
                color: '#cbd5e1',
                fontSize: '13px',
                fontWeight: '500',
                display: 'block',
                marginBottom: '6px'
              }}>
                Working Location
              </label>
              <input
                type="text"
                value={workingLocation}
                onChange={(e) => setWorkingLocation(e.target.value)}
                required
                placeholder="e.g., Bangalore, Delhi, Mumbai"
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  background: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#334155'}
              />
            </div>

            {/* Average Daily Income with Slider */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '8px'
              }}>
                <label style={{
                  color: '#cbd5e1',
                  fontSize: '13px',
                  fontWeight: '500'
                }}>
                  Average Daily Income
                </label>
                <span style={{
                  color: '#3b82f6',
                  fontSize: '14px',
                  fontWeight: '600'
                }}>
                  ₹{averageDailyIncome}
                </span>
              </div>
              <input
                type="range"
                min="100"
                max="2000"
                value={averageDailyIncome}
                onChange={(e) => setAverageDailyIncome(e.target.value)}
                style={{
                  width: '100%',
                  height: '6px',
                  borderRadius: '3px',
                  background: '#334155',
                  outline: 'none',
                  cursor: 'pointer',
                  accentColor: '#3b82f6'
                }}
              />
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '12px',
                color: '#64748b',
                marginTop: '6px'
              }}>
                <span>₹100</span>
                <span>₹2000</span>
              </div>
            </div>

            {/* Premium Info */}
            <div style={{
              background: '#0f172a',
              border: '1px solid #334155',
              borderRadius: '8px',
              padding: '14px',
              marginBottom: '24px'
            }}>
              <p style={{
                color: '#cbd5e1',
                fontSize: '13px',
                margin: '0 0 8px 0'
              }}>
                📊 Your estimated premium:
              </p>
              <p style={{
                color: '#f1f5f9',
                fontSize: '20px',
                fontWeight: '700',
                margin: '0'
              }}>
                ₹{weeklyPremium.toFixed(0)}/week
              </p>
              <p style={{
                color: '#64748b',
                fontSize: '12px',
                margin: '6px 0 0 0'
              }}>
                Premium calculated based on your income & risk profile
              </p>
            </div>

            {/* Role Selector (hidden but available) */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{
                color: '#cbd5e1',
                fontSize: '13px',
                fontWeight: '500',
                display: 'block',
                marginBottom: '8px'
              }}>
                Account Type
              </label>
              <div style={{ display: 'flex', gap: '12px' }}>
                <label style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer'
                }}>
                  <input
                    type="radio"
                    value="worker"
                    checked={role === 'worker'}
                    onChange={(e) => setRole(e.target.value)}
                    style={{ cursor: 'pointer' }}
                  />
                  <span style={{ color: '#cbd5e1', fontSize: '14px' }}>Worker</span>
                </label>
                <label style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer'
                }}>
                  <input
                    type="radio"
                    value="admin"
                    checked={role === 'admin'}
                    onChange={(e) => setRole(e.target.value)}
                    style={{ cursor: 'pointer' }}
                  />
                  <span style={{ color: '#cbd5e1', fontSize: '14px' }}>Admin</span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '12px 16px',
                background: '#3b82f6',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s',
                marginBottom: '16px'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#2563eb';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#3b82f6';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Create Account
            </button>

            {/* Sign In Link */}
            <p style={{
              textAlign: 'center',
              color: '#64748b',
              fontSize: '14px',
              margin: '0'
            }}>
              Already have an account?{' '}
              <Link to="/login" style={{
                color: '#3b82f6',
                textDecoration: 'none',
                fontWeight: '600'
              }}>
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
