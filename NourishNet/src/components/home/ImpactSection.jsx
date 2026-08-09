import ImpactCard from '../common/ImpactCard';
import '../../styles/impact-section.css';

function ImpactSection() {
    return (
        <section className="impact-section" id="impact">

            <div className="section-container">

                {/* Section heading */}

                <div className="section-heading">

                    <span className="section-tag">
                        OUR IMPACT
                    </span>

                    <h2>
                        Every Meal Creates
                        <span> an Impact.</span>
                    </h2>

                    <p>
                        Together, we're reducing food waste,
                        supporting communities, and creating
                        a more sustainable future.
                    </p>

                </div>


                {/* Impact cards */}

                <div className="impact-grid">

                    <ImpactCard
                        icon="🍱"
                        number="12,540+"
                        label="Meals Saved"
                    />

                    <ImpactCard
                        icon="❤️"
                        number="4,300+"
                        label="Families Supported"
                    />

                    <ImpactCard
                        icon="♻️"
                        number="2.8 Tons"
                        label="Food Waste Prevented"
                    />

                    <ImpactCard
                        icon="🤝"
                        number="150+"
                        label="NGO Partners"
                    />

                </div>

            </div>

        </section>
    );
}

export default ImpactSection;