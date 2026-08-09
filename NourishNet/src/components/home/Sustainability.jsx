import Button from '../common/Button';
import '../../styles/sustainability.css';

function Sustainability() {
    return (
        <section className="sustainability-section" id="sustainability">

            <div className="sustainability-container">

                {/* LEFT SIDE */}

                <div className="sustainability-content">

                    <span className="section-tag">
                        OUR MISSION
                    </span>

                    <h2>
                        Feeding People.
                        <br />
                        <span>Protecting the Planet.</span>
                    </h2>

                    <p>
                        Every meal redirected through NourishNet
                        means less food in landfills and more
                        resources reaching communities.
                    </p>

                    <div className="mission-points">

                        <div className="mission-point">
                            <span>✓</span>
                            <p>Reduce avoidable food waste</p>
                        </div>

                        <div className="mission-point">
                            <span>✓</span>
                            <p>Make surplus food redistribution easier</p>
                        </div>

                        <div className="mission-point">
                            <span>✓</span>
                            <p>Build stronger local communities</p>
                        </div>

                        <div className="mission-point">
                            <span>✓</span>
                            <p>Promote a more sustainable future</p>
                        </div>

                    </div>

                    <Button>
                        Join the Movement →
                    </Button>

                </div>


                {/* RIGHT SIDE */}

                <div className="sustainability-dashboard">

                    <div className="dashboard-header">

                        <div>
                            <span>COMMUNITY IMPACT</span>
                            <h3>This Year's Progress</h3>
                        </div>

                        <div className="dashboard-icon">
                            ♻️
                        </div>

                    </div>


                    {/* Main progress */}

                    <div className="progress-main">

                        <div className="progress-circle">

                            <div className="progress-inner">
                                <strong>78%</strong>
                                <span>Goal Reached</span>
                            </div>

                        </div>

                        <div className="progress-info">

                            <strong>Food Rescue Goal</strong>

                            <p>
                                We're getting closer to our
                                community food rescue target.
                            </p>

                            <div className="progress-bar">
                                <span></span>
                            </div>

                            <div className="progress-values">
                                <span>7,800 meals</span>
                                <span>10,000 goal</span>
                            </div>

                        </div>

                    </div>


                    {/* Mini statistics */}

                    <div className="mini-stats">

                        <div className="mini-stat">
                            <span>🍱</span>
                            <strong>12.5K</strong>
                            <small>Meals Saved</small>
                        </div>

                        <div className="mini-stat">
                            <span>♻️</span>
                            <strong>2.8T</strong>
                            <small>Waste Prevented</small>
                        </div>

                        <div className="mini-stat">
                            <span>❤️</span>
                            <strong>4.3K</strong>
                            <small>People Helped</small>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Sustainability;