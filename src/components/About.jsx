import { Outlet, NavLink } from "react-router";

function About() {
  return (
    <div className="page about-page">
      <h1 className="page-title">Про нас та наших котиків 🐱</h1>
      
      <div className="hero-section">
        <p style={{ 
          fontSize: '20px', 
          color: 'rgba(255,255,255,0.95)', 
          lineHeight: '1.8',
          marginBottom: '30px',
          textShadow: '0 2px 8px rgba(0,0,0,0.2)'
        }}>
          Ми команда любителів котиків, які обожнюють наших пухнастих друзів! 
          Наша місія - ділитися любов'ю до котиків та створювати красивий контент про них.
          Кожен з нас має свого улюбленця, і ми хочемо поділитися цією радістю з вами! 🐾✨
        </p>
      </div>

      <nav className="subnav">
        <NavLink to="team" className="subnav-link">🐱 Наша команда котиків</NavLink>
        <NavLink to="history" className="subnav-link">📜 Історія котиків</NavLink>
      </nav>

      <Outlet />
    </div>
  );
}

export default About;
