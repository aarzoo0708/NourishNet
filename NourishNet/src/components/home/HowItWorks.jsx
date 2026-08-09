import Button from '../common/Button';
import '../../styles/how-it-works.css';

function HowItWorks() {
    return (
        <section className="how-section" id="how-it-works">

            <div className="section-container">

                {/* Heading */}

                <div className="section-heading">

                    <span className="section-tag">
                        HOW IT WORKS
                    </span>

                    <h2>
                        From Surplus to
                        <span> Someone's Table.</span>
                    </h2>

                    <p>
                        NourishNet makes food redistribution
                        simple, transparent, and meaningful.
                    </p>

                </div>


                {/* Steps */}

                <div className="steps-container">

                    {/* Step 1 */}

                    <div className="step-card">

                        <div className="step-number">
                            01
                        </div>

                        <div className="step-icon">
                            🍱
                        </div>

                        <h3>
                            Donate
                        </h3>

                        <p>
                            List your surplus food with
                            details about quantity, location,
                            and pickup time.
                        </p>

                    </div>


                    {/* Connector */}

                    <div className="step-connector">
                        →
                    </div>


                    {/* Step 2 */}

                    <div className="step-card">

                        <div className="step-number">
                            02
                        </div>

                        <div className="step-icon">
                            🤝
                        </div>

                        <h3>
                            Connect
                        </h3>

                        <p>
                            Community organizations discover
                            available donations and arrange
                            convenient pickups.
                        </p>

                    </div>


                    {/* Connector */}

                    <div className="step-connector">
                        →
                    </div>


                    {/* Step 3 */}

                    <div className="step-card">

                        <div className="step-number">
                            03
                        </div>

                        <div className="step-icon">
                            ❤️
                        </div>

                        <h3>
                            Nourish
                        </h3>

                        <p>
                            Good food reaches people who need
                            it while reducing unnecessary waste.
                        </p>

                    </div>

                </div>


                {/* Bottom CTA */}

                <div className="how-cta">

                    <p>
                        Have surplus food? Give it another chance.
                    </p>

                    <Button>
                        Start Donating →
                    </Button>

                </div>

            </div>

        </section>
    );
}

export default HowItWorks;