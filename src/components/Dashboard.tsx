import '../Dashboard.css';
import { Link } from 'react-router-dom';
const Dashboard = () => {
  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="logo">MyNews</div>
        <ul className="nav-links">
          <li>Home</li>
          <li>Profile</li>
          <li>Settings</li>
           <li><Link to="/">Logout</Link></li>
        </ul>
      </nav>

      <header className="dashboard-header">
        <h1>Welcome to Your Dashboard</h1>
        <p>Manage your account, view news, and customize settings.</p>
      </header>

      <section className="cards-container">
        <div className="card">
          <h3>Latest News</h3>
          <p>Check the latest news from your favorite categories.</p>
          <button className="card-btn" disabled>View News</button>
        </div>

        <div className="card">
          <h3>Profile</h3>
          <p>Update your profile, change password, and manage preferences.</p>
          <button className="card-btn" disabled>Go to Profile</button>
        </div>

        <div className="card">
          <h3>Settings</h3>
          <p>Customize your account settings and notifications.</p>
          <button className="card-btn" disabled>Manage Settings</button>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
