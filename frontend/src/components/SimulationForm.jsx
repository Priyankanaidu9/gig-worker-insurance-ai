import { useState } from 'react';

export default function SimulationForm() {
  const [type, setType] = useState('weather');
  const [location, setLocation] = useState('');
  const [severity, setSeverity] = useState('1');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await import('../services/disruptionService').then(m => m.simulateDisruption({ type, location, severity: Number(severity), description }));
      setMessage('Disruption simulated and claims created');
    } catch (err) {
      setMessage('Simulation failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <div style={{ marginBottom: '10px' }}>
        <label>Type:</label>
        <select value={type} onChange={(e) => setType(e.target.value)} style={{ marginLeft: '10px' }}>
          <option value="weather">Weather</option>
          <option value="pollution">Pollution</option>
          <option value="social">Social</option>
          <option value="traffic">Traffic</option>
        </select>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Location:</label>
        <input value={location} onChange={(e) => setLocation(e.target.value)} required style={{ marginLeft: '10px' }} />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Severity:</label>
        <input type="number" min="1" max="10" value={severity} onChange={(e) => setSeverity(e.target.value)} style={{ marginLeft: '10px', width: '60px' }} />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Description:</label>
        <input value={description} onChange={(e) => setDescription(e.target.value)} style={{ marginLeft: '10px' }} />
      </div>
      <button type="submit" style={{ padding: '6px 12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>Trigger</button>
      {message && <p>{message}</p>}
    </form>
  );
}
