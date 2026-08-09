import Button from '../common/Button';
import '../../styles/hero.css';

function Hero() {
    return (
        <section className="hero">

            {/* Background decoration */}
            <div className="hero-glow hero-glow-green"></div>
            <div className="hero-glow hero-glow-orange"></div>

            <div className="hero-container">

                {/* LEFT SIDE */}

                <div className="hero-content">

                    <div className="hero-badge">
                        <span>●</span>
                        Turning Food Waste into Hope
                    </div>

                    <h1>
                        Good Food
                        <br />
                        Deserves
                        <span> Another Chance.</span>
                    </h1>

                    <p className="hero-description">
                        NourishNet connects surplus food with
                        communities that need it — turning everyday
                        excess into meaningful impact.
                    </p>

                    <div className="hero-buttons">

                        <Button>
                            Donate Food →
                        </Button>

                        <Button variant="secondary">
                            Explore Impact
                        </Button>

                    </div>

                    <div className="hero-trust">

                        <div className="trust-avatars">
                            <span>👨</span>
                            <span>👩</span>
                            <span>👨</span>
                            <span>👩</span>
                        </div>

                        <div>
                            <strong>4,300+</strong>
                            <p>people supported</p>
                        </div>

                    </div>

                </div>


                {/* RIGHT SIDE */}

                <div className="hero-visual">

                    <div className="hero-circle"></div>

                    <div className="food-card">

                        <div className="food-image">
                            🍱
                        </div>

                        <div className="food-info">

                            <div>
                                <h3>Fresh Meal Boxes</h3>
                                <p>25 meals available</p>
                            </div>

                            <span className="available">
                                ● Available
                            </span>

                        </div>

                        <div className="food-location">
                            📍 Chandigarh
                        </div>

                    </div>


                    <div className="hero-floating-card floating-top">

                        <div className="floating-icon">
                            🍱
                        </div>

                        <div>
                            <strong>12,540+</strong>
                            <span>Meals Saved</span>
                        </div>

                    </div>


                    <div className="hero-floating-card floating-bottom">

                        <div className="floating-icon orange">
                            ♻️
                        </div>

                        <div>
                            <strong>2.8 Tons</strong>
                            <span>Waste Prevented</span>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Hero;