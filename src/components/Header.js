import { Link } from "react-router-dom";
import "./header.css";

function Header() {
  return (
    <header className="header">
      
      {/* Logo */}
      <div className="logo-area">
        <img
          src="https://radhakelikunj.com/wp-content/uploads/2024/07/Radha-Keli-Kunj-Logo-Yellow.png"
          alt="Radha Keli Kunj"
          className="logo"
        />
      </div>

      {/* Navigation */}
      <nav className="nav">
        <Link to="/">Home</Link>

        {/* About Dropdown */}
        <div className="dropdown">
          <span className="dropdown-title">
            About <span className="arrow">▾</span>
          </span>
          <div className="dropdown-menu">
            <Link to="/about-kunj">Radha Keli Kunj</Link>
            <Link to="/about-vrindavan">Vrindavan</Link>
            <Link to="/about-hitopasana">Hitopasana</Link>
          </div>
        </div>

        {/* Media Dropdown */}
        <div className="dropdown">
          <span className="dropdown-title">
            Media <span className="arrow">▾</span>
          </span>
          <div className="dropdown-menu">
            <Link to="/photos">Photos</Link>
            <Link to="/audios">Audios</Link>
            <Link to="/wallpapers">Wallpapers</Link>
          </div>
        </div>

        {/* Videos Dropdown */}
        <div className="dropdown">
          <span className="dropdown-title">
            Videos <span className="arrow">▾</span>
          </span>
          <div className="dropdown-menu">
            <Link to="/daily-darshan">Daily Darshan</Link>
            <Link to="/ekanting">Ekanting</Link>
            <Link to="/seva-videos">Seva Videos</Link>
          </div>
        </div>

        {/* Darshan Booking Dropdown */}
        <div className="dropdown">
          <span className="dropdown-title">
            Darshan Booking <span className="arrow">▾</span>
          </span>
          <div className="dropdown-menu">
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/dashboard">Book Slot</Link>
            <Link to="/my-tickets">My Tickets</Link>
          </div>
        </div>

        <Link to="/vaani-path">Vaani Path</Link>
        <Link to="/youtube-channels">YouTube Channels</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/blog">Blog</Link>
      </nav>
    </header>
  );
}

export default Header;
