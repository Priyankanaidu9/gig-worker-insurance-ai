import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SimulationForm from '../components/SimulationForm';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [disruptions, setDisruptions] = useState([]);
  const [claims, setClaims] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/');
    } else {
      setUser(JSON.parse(userData));
    }
  }, [navigate]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await import('../services/adminService').then(m => m.getStats());
        setStats(res.data);
      } catch (err) {
        console.error('Error fetching stats', err);
      }
    };
    const fetchDisruptions = async () => {
      try {
        const res = await import('../services/disruptionService').then(m => m.getAllDisruptions());
        setDisruptions(res.data || []);
      } catch (err) {
        console.error('Error fetching disruptions', err);
      }
    };
    const fetchClaims = async () => {
      try {
        const res = await import('../services/claimService').then(m => m.getAllClaims());
        setClaims(res.data || []);
      } catch (err) {
        console.error('Error fetching claims', err);
      }
    };
    fetchStats();
    fetchDisruptions();
    fetchClaims();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="container" style={{ paddingTop: '20px' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Admin Dashboard</h1>
        <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
      </div>
      {user && <div className="mb-3"><strong>Welcome, {user.name}!</strong></div>}
      {stats && (
        <div className="card mb-4">
          <div className="card-body">
            <h3 className="card-title">Statistics</h3>
            <p>Registered Workers: {stats.workerCount}</p>
            <p>Disruption Events: {stats.disruptionCount}</p>
            <p>Claims Generated: {stats.claimCount}</p>
            <p>Total Payouts: ₹{stats.totalPayouts}</p>
            {stats.heatmap && (
              <div className="mt-3">
                <h5>Heatmap (by location)</h5>
                <ul>
                  {Object.entries(stats.heatmap).map(([loc, cnt]) => (
                    <li key={loc}>{loc}: {cnt}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
      <div className="mb-4">
        <h3>Trigger Disruption</h3>
        <SimulationForm />
      </div>
      {disruptions.length > 0 && (
        <div className="card mb-4">
          <div className="card-body">
            <h3 className="card-title">Disruptions</h3>
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Location</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {disruptions.map(d => (
                  <tr key={d._id}>
                    <td>{d.type}</td>
                    <td>{d.location}</td>
                    <td>{new Date(d.startDate).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {claims.length > 0 && (
        <div className="card mb-4">
          <div className="card-body">
            <h3 className="card-title">All Claims</h3>
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Worker</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {claims.map(c => (
                  <tr key={c._id}>
                    <td>{c.worker?.name || c.worker}</td>
                    <td>₹{c.amount}</td>
                    <td>{c.status}</td>
                    <td>
                      {c.status !== 'paid' && (
                        <button
                          onClick={async () => {
                            try {
                              await import('../services/claimService').then(m => m.updateClaim(c._id, { status: 'paid' }));
                              const res = await import('../services/claimService').then(m => m.getAllClaims());
                              setClaims(res.data || []);
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          className="btn btn-sm btn-success"
                        >
                          Pay
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
