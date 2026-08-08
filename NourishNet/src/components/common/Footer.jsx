import '../../styles/footer.css';

function Footer() {

    return (
        <footer className="footer">

            <div className="footer-main">

                {/* Brand */}

                <div className="footer-brand">

                    <div className="footer-logo">
                        <span className="logo-icon">N</span>

                        <span>
                            Nourish<span>Net</span>
                        </span>
                    </div>

                    <p>
                        Turning surplus food into meaningful impact
                        by connecting communities that care.
                    </p>

                </div>

                {/* Platform */}

                <div className="footer-column">

                    <h4>Platform</h4>

                    <a href="/">Home</a>
                    <a href="#how-it-works">How It Works</a>
                    <a href="#impact">Impact</a>
                    <a href="#about">About</a>

                </div>

                {/* Support */}

                <div className="footer-column">

                    <h4>Support</h4>

                    <a href="#contact">Contact</a>
                    <a href="#faq">FAQ</a>
                    <a href="#privacy">Privacy</a>
                    <a href="#terms">Terms</a>

                </div>

                {/* CTA */}

                <div className="footer-column">

                    <h4>Make an Impact</h4>

                    <p>
                        Have surplus food?
                        Give it another chance.
                    </p>

                    <button className="footer-cta">
                        Donate Food →
                    </button>

                </div>

            </div>

            <div className="footer-bottom">

                <p>
                    © 2026 NourishNet. All rights reserved.
                </p>

                <p>
                    Built for a better tomorrow 🌱
                </p>

            </div>

        </footer>
    );
}

export default Footer;