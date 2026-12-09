import { useParams, Link } from "react-router";
import "../Header.css";

function Header() {
    return (
        <header>
            <div className="brand">
            <img src="/favicon/logo.png" alt="Schedule Snap Logo" />
                <h1>Schedule Snap</h1>
            </div>
            <nav className="nav-links">
                <Link className="nav-link" to="/">Home</Link>
                <Link className="nav-link" to="/about">About</Link>
            </nav>
        </header>
    );
}

export default Header;