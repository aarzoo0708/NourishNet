import { useState } from 'react';

import SearchBar from '../../components/discovery/SearchBar';
import FilterPanel from '../../components/discovery/FilterPanel';
import DonationCard from '../../components/home/DonationCard';

import donations from '../../data/donations';

import '../../styles/donations-page.css';

function Donations() {

    const [search, setSearch] = useState("");

    const [selectedCategory, setSelectedCategory] =
        useState("All");


    const filteredDonations = donations.filter((donation) => {

        const matchesSearch =
            donation.foodName
                .toLowerCase()
                .includes(search.toLowerCase()) ||

            donation.location
                .toLowerCase()
                .includes(search.toLowerCase()) ||

            donation.donor
                .toLowerCase()
                .includes(search.toLowerCase());


        const matchesCategory =
            selectedCategory === "All" ||
            donation.category === selectedCategory;


        return matchesSearch && matchesCategory;
    });


    return (
        <main className="donations-page">

            <section className="donations-header">

                <div className="section-container">

                    <span className="section-tag">
                        FIND FOOD
                    </span>

                    <h1>
                        Give Surplus Food
                        <span> Another Purpose.</span>
                    </h1>

                    <p>
                        Discover available food donations
                        and help connect surplus meals with
                        communities that need them.
                    </p>

                    <div className="donation-search">

                        <SearchBar
                            value={search}
                            onChange={setSearch}
                        />

                    </div>

                </div>

            </section>


            <section className="donations-list">

                <div className="section-container">

                    <FilterPanel
                        selectedCategory={selectedCategory}
                        onCategoryChange={setSelectedCategory}
                    />


                    <div className="donations-result-header">

                        <h2>
                            Available Donations
                        </h2>

                        <span>
                            {filteredDonations.length} donations
                        </span>

                    </div>


                    {filteredDonations.length > 0 ? (

                        <div className="donations-grid">

                            {filteredDonations.map((donation) => (

                                <DonationCard
                                    key={donation.id}
                                    {...donation}
                                />

                            ))}

                        </div>

                    ) : (

                        <div className="no-donations">

                            <span>🔍</span>

                            <h3>
                                No donations found
                            </h3>

                            <p>
                                Try changing your search
                                or filter.
                            </p>

                        </div>

                    )}

                </div>

            </section>

        </main>
    );
}

export default Donations;