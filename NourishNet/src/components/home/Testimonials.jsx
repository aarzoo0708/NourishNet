import '../../styles/testimonials.css';

function Testimonials() {
    return (
        <section className="testimonials-section" id="stories">

            <div className="section-container">

                <div className="section-heading">

                    <span className="section-tag">
                        COMMUNITY STORIES
                    </span>

                    <h2>
                        Real People.
                        <span> Real Impact.</span>
                    </h2>

                    <p>
                        NourishNet brings people together to turn
                        surplus food into meaningful community impact.
                    </p>

                </div>


                <div className="testimonials-grid">

                    {/* Donor */}

                    <article className="testimonial-card featured">

                        <div className="quote-mark">
                            "
                        </div>

                        <p className="testimonial-text">
                            Instead of wondering what to do with
                            our extra meals after an event, we can
                            now connect them with an organization
                            that can actually use them.
                        </p>

                        <div className="testimonial-impact">
                            <strong>320+</strong>
                            <span>Meals donated</span>
                        </div>

                        <div className="testimonial-person">

                            <div className="person-avatar">
                                👨‍🍳
                            </div>

                            <div>
                                <strong>Arjun Mehta</strong>
                                <span>Food Donor</span>
                            </div>

                        </div>

                    </article>


                    {/* NGO */}

                    <article className="testimonial-card">

                        <div className="quote-mark">
                            "
                        </div>

                        <p className="testimonial-text">
                            NourishNet makes it much easier for
                            our team to discover available food
                            and coordinate pickups efficiently.
                        </p>

                        <div className="testimonial-impact">
                            <strong>1,200+</strong>
                            <span>Meals received</span>
                        </div>

                        <div className="testimonial-person">

                            <div className="person-avatar">
                                👩‍💼
                            </div>

                            <div>
                                <strong>Priya Sharma</strong>
                                <span>NGO Partner</span>
                            </div>

                        </div>

                    </article>


                    {/* Volunteer */}

                    <article className="testimonial-card">

                        <div className="quote-mark">
                            "
                        </div>

                        <p className="testimonial-text">
                            Being able to contribute locally and
                            see the impact of every rescued meal
                            makes volunteering feel truly meaningful.
                        </p>

                        <div className="testimonial-impact">
                            <strong>85+</strong>
                            <span>Pickups completed</span>
                        </div>

                        <div className="testimonial-person">

                            <div className="person-avatar">
                                🧑‍🤝‍🧑
                            </div>

                            <div>
                                <strong>Rohan Kapoor</strong>
                                <span>Community Volunteer</span>
                            </div>

                        </div>

                    </article>

                </div>

            </div>

        </section>
    );
}

export default Testimonials;