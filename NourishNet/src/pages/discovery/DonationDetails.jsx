import { useParams, Link } from 'react-router-dom';
import donations from '../../data/donations';

import '../../styles/donation-details.css';

function DonationDetails() {

    const { id } = useParams();

    const donation = donations.find(
        (item) => item.id === Number(id)
    );

    // If donation doesn't exist
    if (!donation) {
        return (
            <main className="donation-not-found">

                <span>🍱</span>

                <h1>Donation Not Found</h1>

                <p>
                    The donation you're looking for may no longer
                    be available.
                </p>

                <Link to="/donations">
                    ← Back to Donations
                </Link>

            </main>
        );
    }


    return (
        <main className="donation-details-page">

            {/* HERO */}

            <section className="donation-details-hero">

                <div className="section-container">

                    <Link
                        to="/donations"
                        className="back-link"
                    >
                        ← Back to Donations
                    </Link>


                    <div className="details-layout">

                        {/* FOOD VISUAL */}

                        <div className="details-image">

                            <span className="details-category">
                                {donation.category}
                            </span>

                            <span className="details-food-icon">
                                {donation.image}
                            </span>

                        </div>


                        {/* INFORMATION */}

                        <div className="details-content">

                            <div className="details-status">
                                <span></span>
                                {donation.status}
                            </div>

                            <h1>
                                {donation.foodName}
                            </h1>

                            <p className="details-description">
                                {donation.description}
                            </p>


                            {/* QUICK INFO */}

                            <div className="details-info-grid">

                                <div className="details-info">

                                    <span>🍱</span>

                                    <div>
                                        <small>Quantity</small>
                                        <strong>
                                            {donation.quantity}
                                        </strong>
                                    </div>

                                </div>


                                <div className="details-info">

                                    <span>📍</span>

                                    <div>
                                        <small>Location</small>
                                        <strong>
                                            {donation.location}
                                        </strong>
                                    </div>

                                </div>


                                <div className="details-info">

                                    <span>⏰</span>

                                    <div>
                                        <small>Pickup</small>
                                        <strong>
                                            {donation.pickupTime}
                                        </strong>
                                    </div>

                                </div>


                                <div className="details-info">

                                    <span>👤</span>

                                    <div>
                                        <small>Donor</small>
                                        <strong>
                                            {donation.donor}
                                        </strong>
                                    </div>

                                </div>

                            </div>


                            {/* ACTIONS */}

                            <div className="details-actions">

                                <button className="primary-action">
                                    Request Food →
                                </button>

                                <button className="secondary-action">
                                    ♡ Save
                                </button>

                            </div>


                            <p className="details-note">
                                🌱 By requesting this donation,
                                you help prevent good food from
                                going to waste.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

        </main>
    );
}

export default DonationDetails;