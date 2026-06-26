import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>© 2026 SkillPath AI. SDG 4: Quality Education.</p>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <br></br>
          <Link to="/about">About</Link>
          <br></br>
          <Link to="/contact">Contact</Link>
          
          
        </div>
      </div>
    </footer>
  );
}

export default Footer;