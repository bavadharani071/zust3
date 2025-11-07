import { useNavigate } from 'react-router-dom';
import { useUserStore } from './Store';
import './App.css';

function Dashboard() {
  const { username, theme, toggleTheme, logout } = useUserStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className={`dashboard ${theme}`}>
      <div className="top-bar">
        <h2>Welcome {username} </h2>
        <div>
          <button onClick={toggleTheme} className="btn small">
            Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode
          </button>
          <button onClick={handleLogout} className="btn small logout">
            Logout
          </button>
        </div>
      </div>

      <div className="cards">
        <div className="card"> Card 1</div>
        <div className="card">Card 2</div>
        <div className="card"> Card 3</div>
      </div>
    </div>
  );
}

export default Dashboard;
