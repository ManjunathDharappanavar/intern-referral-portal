import { useNavigate } from 'react-router-dom';
import './App.css';

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Just navigate to dashboard without any real auth
    navigate('/dashboard');
  };

  return (
    <div className="container">
      <h1>Intern Login</h1>
      <form onSubmit={handleSubmit}>
        <label>Email:</label>
        <input type="email" required placeholder="you@example.com" /><br /><br />
        <label>Password:</label>
        <input type="password" required placeholder="••••••••" /><br /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
