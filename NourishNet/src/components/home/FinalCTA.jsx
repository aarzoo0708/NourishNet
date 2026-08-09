import Button from '../common/Button';
import '../../styles/final-cta.css';

function FinalCTA() {
    return (
        <section className="final-cta">

            <div className="cta-glow cta-glow-left"></div>
            <div className="cta-glow cta-glow-right"></div>

            <div className="cta-container">

                <div className="cta-icon">
                    🍱
                </div>

                <span className="section-tag">
                    BE PART OF THE CHANGE
                </span>

                <h2>
                    Have Good Food
                    <br />
                    <span>to Share?</span>
                </h2>

                <p>
                    Give it another chance.
                    Together, we can turn surplus food
                    into hope and create a more sustainable
                    community.
                </p>

                <div className="cta-buttons">

                    <Button>
                        Donate Food →
                    </Button>

                    <Button variant="secondary">
                        Join as an NGO →
                    </Button>

                </div>

                <div className="cta-note">
                    🌱 Every contribution matters.
                </div>

            </div>

        </section>
    );
}

export default FinalCTA;