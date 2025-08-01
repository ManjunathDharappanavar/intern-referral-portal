import { useEffect, useState } from 'react';
import './App.css';
import { Link } from 'react-router-dom';


function App() {
  const [intern, setIntern] = useState(null);

  useEffect(() => {
  const code = "123"; // later get this from login or URL param
  fetch(`http://localhost:5000/api/intern/${code}`)
    .then(res => res.json())
    .then(data => setIntern(data))
    .catch(err => console.error(err));
}, []);

  if (!intern) return <p>Loading intern data...</p>;

  return (
    <div className="container">
      <h1>Intern Dashboard</h1>
      <p><strong>Name:</strong> {intern.name}</p>
      <p><strong>Referral Code:</strong> {intern.referralCode}</p>
      <p><strong>Total Donations Raised:</strong> ₹{intern.totalRaised}</p>

      <h2>🎁 Rewards/Unlockables</h2>
      <ul>
        <li>🚀 Raise ₹1000 – Get a Shoutout</li>
        <li>🌟 Raise ₹2000 – Get Certificate of Appreciation</li>
        <li>🏆 Raise ₹5000 – Get LOR & Spotlight</li>
      </ul>

      <p>
        <Link to="/leaderboard">🏆 View Leaderboard</Link>
      </p>

    </div>
  );
}

export default App;
