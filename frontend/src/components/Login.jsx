import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('worker');
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/api/auth/login', {
        email,
        password,
        role
      });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      if (rememberMe) localStorage.setItem('rememberMe', 'true');
      
      if (role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/worker-dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    }}>
      {/* Back to Home */}
      <div style={{ position: 'absolute', top: '20px', left: '20px' }}>
        <Link to="/" style={{
          color: '#cbd5e1',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px',
          transition: 'color 0.3s ease'
        }}>
          ← Back to Home
        </Link>
      </div>

      {/* Main Content */}
      <div style={{
        width: '100%',
        maxWidth: '500px',
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        <div style={{
          width: '60px',
          height: '60px',
          background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '32px',
          margin: '0 auto 20px'
        }}>
          🛡️
        </div>

        <h2 style={{
          fontSize: '32px',
          fontWeight: '700',
          color: '#f1f5f9',
          marginBottom: '12px'
        }}>
          Welcome Back
        </h2>

        <p style={{
          color: '#94a3b8',
          fontSize: '15px',
          marginBottom: '32px'
        }}>
          Login to your GigProtect account
        </p>
      </div>

      {/* Login Card */}
      <div style={{
        width: '100%',
        maxWidth: '500px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '32px',
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)'
      }}>
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* Role Selector */}
          <div className="form-group">
            <label className="form-label">Login As</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="form-select"
            >
              <option value="worker">Worker</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Email/Phone Field */}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-control"
              placeholder="Enter your email"
              style={{ fontSize: '16px' }}
            />
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="form-control"
              placeholder="Enter your password"
              style={{ fontSize: '16px' }}
            />
          </div>

          {/* Remember & Forgot */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px',
            fontSize: '14px'
          }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              color: '#cbd5e1'
            }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ cursor: 'pointer', width: '18px', height: '18px' }}
              />
              Remember me
            </label>
            <Link to="#" style={{ color: '#3b82f6', textDecoration: 'none' }}>
              Forgot password?
            </Link>
          </div>

          {/* Login Button */}
          <button type="submit" className="btn btn-primary" style={{ padding: '14px 24px', fontSize: '16px', fontWeight: '600' }}>
            Login
          </button>
        </form>

        {/* Sign Up Link */}
        <div style={{
          textAlign: 'center',
          marginTop: '24px',
          fontSize: '14px',
          color: '#cbd5e1'
        }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#3b82f6', fontWeight: '600', textDecoration: 'none' }}>
            Sign up here
          </Link>
        </div>
      </div>
    </div>
  );
}
