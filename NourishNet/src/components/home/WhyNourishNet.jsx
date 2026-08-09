import Button from '../common/Button';
import '../../styles/why-nourishnet.css';

function WhyNourishNet() {
    return (
        <section className="why-section" id="about">

            <div className="why-container">

                {/* LEFT CONTENT */}

                <div className="why-content">

                    <span className="section-tag">
                        WHY NOURISHNET
                    </span>

                    <h2>
                        Small Actions.
                        <br />
                        <span>Meaningful Impact.</span>
                    </h2>

                    <p className="why-description">
                        NourishNet makes it easier for individuals,
                        restaurants, hostels, events, and organizations
                        to give surplus food a second purpose.
                    </p>


                    {/* Benefits */}

                    <div className="benefits-grid">

                        <div className="benefit">

                            <div className="benefit-icon">
                                ♻️
                            </div>

                            <div>
                                <h3>Reduce Food Waste</h3>

                                <p>
                                    Redirect surplus food instead of
                                    letting it become waste.
                                </p>
                            </div>

                        </div>


                        <div className="benefit">

                            <div className="benefit-icon">
                                ❤️
                            </div>

                            <div>
                                <h3>Support Communities</h3>

                                <p>
                                    Help connect nutritious meals with
                                    people who need them.
                                </p>
                            </div>

                        </div>


                        <div className="benefit">

                            <div className="benefit-icon">
                                ⚡
                            </div>

                            <div>
                                <h3>Simple Redistribution</h3>

                                <p>
                                    Make donating surplus food quick,
                                    organized, and accessible.
                                </p>

                            </div>

                        </div>


                        <div className="benefit">

                            <div className="benefit-icon">
                                📊
                            </div>

                            <div>
                                <h3>Track Your Impact</h3>

                                <p>
                                    See how your contributions help
                                    reduce waste and support communities.
                                </p>

                            </div>

                        </div>

                    </div>


                    <Button>
                        Learn More About Us →
                    </Button>

                </div>


                {/* RIGHT VISUAL */}

                <div className="why-visual">

                    <div className="impact-orbit orbit-one"></div>
                    <div className="impact-orbit orbit-two"></div>

                    {/* Center */}

                    <div className="nourish-center">

                        <div className="center-icon">
                            N
                        </div>

                        <strong>
                            NourishNet
                        </strong>

                        <span>
                            Connecting food with purpose
                        </span>

                    </div>


                    {/* Food */}

                    <div className="orbit-card orbit-food">

                        <div className="orbit-icon">
                            🍱
                        </div>

                        <div>
                            <strong>Surplus Food</strong>
                            <span>Ready to donate</span>
                        </div>

                    </div>


                    {/* NGO */}

                    <div className="orbit-card orbit-ngo">

                        <div className="orbit-icon">
                            🤝
                        </div>

                        <div>
                            <strong>Community</strong>
                            <span>Ready to receive</span>
                        </div>

                    </div>


                    {/* Impact */}

                    <div className="orbit-card orbit-impact">

                        <div className="orbit-icon">
                            ♻️
                        </div>

                        <div>
                            <strong>Less Waste</strong>
                            <span>More impact</span>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default WhyNourishNet;