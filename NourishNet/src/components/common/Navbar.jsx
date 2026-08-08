import '../../styles/navbar.css';

function Navbar(){
    return(
        <nav className="navbar">
            <div className="navbar-logo">
                <span className="logo-icon">N</span>
                <span className="logo-text">Nourish<span>Net</span></span>
            </div>

            <div className="navbar-links">
                <a href="/">Home</a>
                <a href="#how-it-works">How It Works</a>
                <a href="#impact">Impact</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
            </div>

            <div className="navbar-actions">
                <button className="login-btn">
                    Login
                </button>

                <button className="primary-btn">
                    Get Started
                </button>
            </div>
        </nav>
    );
}

export default Navbar;