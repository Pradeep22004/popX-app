// src/pages/Welcome/Welcome.jsx
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import './Welcome.css';

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-page">
      <h1 className="welcome-title">Welcome to PopX</h1>
      <p className="welcome-subtitle">
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>
      <Button variant="primary" className="welcome-btn" onClick={() => navigate('/create-account')}>
        Create Account
      </Button>
      <Button variant="secondary" className="welcome-btn" onClick={() => navigate('/login')}>
        Already Registered? Login
      </Button>
    </div>
  );
}

export default Welcome;