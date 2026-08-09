import DonationCard from './DonationCard';
import Button from '../common/Button';
import '../../styles/donation-preview.css';

function DonationPreview() {

    return (
        <section className="donation-preview">

            <div className="section-container">

                {/* Heading */}

                <div className="donation-section-header">

                    <div>

                        <span className="section-tag">
                            MAKE AN IMPACT
                        </span>

                        <h2>
                            Food That Can
                            <span> Still Make a Difference.</span>
                        </h2>

                        <p>
                            Discover surplus food available for
                            redistribution in your community.
                        </p>

                    </div>


                    <Button variant="outline">
                        View All Donations →
                    </Button>

                </div>


                {/* Filters */}

                <div className="donation-filters">

                    <button className="filter-btn active">
                        All
                    </button>

                    <button className="filter-btn">
                        Vegetarian
                    </button>

                    <button className="filter-btn">
                        Non-Vegetarian
                    </button>

                    <button className="filter-btn">
                        Bakery
                    </button>

                </div>


                {/* Donation Cards */}

                <div className="donation-grid">

                    <DonationCard
                        image="🍱"
                        foodName="Fresh Meal Boxes"
                        quantity="25 Meals"
                        location="Chandigarh"
                        pickupTime="Before 8:00 PM"
                        category="Vegetarian"
                    />

                    <DonationCard
                        image="🥐"
                        foodName="Bakery Fresh Items"
                        quantity="40 Items"
                        location="Mohali"
                        pickupTime="Before 7:30 PM"
                        category="Bakery"
                    />

                    <DonationCard
                        image="🍛"
                        foodName="Packed Lunches"
                        quantity="30 Meals"
                        location="Panchkula"
                        pickupTime="Before 9:00 PM"
                        category="Vegetarian"
                    />

                </div>

            </div>

        </section>
    );
}

export default DonationPreview;