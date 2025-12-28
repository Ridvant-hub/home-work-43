import { NavLink } from "react-router";
import { pages } from "../routes";

function Navbar() {
  return (
    <nav>
      <div style={{ 
        fontSize: '24px', 
        fontWeight: 'bold', 
        color: '#fff', 
        textShadow: '0 2px 8px rgba(0,0,0,0.3)',
        marginRight: 'auto',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>
        🐱 Котики App 🐾
      </div>
      {pages.map(link => (
        <NavLink
          key={link.path}
          to={link.path}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          {link.name}
        </NavLink>
      ))}
    </nav>
  );
}
export default Navbar;
