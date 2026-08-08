import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Button from './components/common/Button';
import Card from './components/common/Card';
import ImpactCard from './components/common/ImpactCard';
import Input from './components/common/Input';
import StatusBadge from './components/common/StatusBadge';
import Loader from './components/common/Loader';

function App() {

    return (
        <>
            <Navbar />

            <main style={{ padding: '60px 6%' }}>

                <h1>NourishNet Design System</h1>

                <p>
                    Turning Food Waste into Hope.
                </p>

                {/* Buttons */}

                <section style={{ marginTop: '40px' }}>

                    <h2>Buttons</h2>

                    <div
                        style={{
                            display: 'flex',
                            gap: '12px',
                            flexWrap: 'wrap',
                            marginTop: '20px'
                        }}
                    >

                        <Button>
                            Donate Food →
                        </Button>

                        <Button variant="secondary">
                            Explore
                        </Button>

                        <Button variant="outline">
                            Learn More
                        </Button>

                        <Button variant="danger">
                            Delete
                        </Button>

                    </div>

                </section>

                {/* Cards */}

                <section style={{ marginTop: '60px' }}>

                    <h2>Impact Cards</h2>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns:
                                'repeat(auto-fit, minmax(220px, 1fr))',
                            gap: '20px',
                            marginTop: '20px'
                        }}
                    >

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
                            number="2.8T"
                            label="Waste Prevented"
                        />

                        <ImpactCard
                            icon="🤝"
                            number="150+"
                            label="NGO Partners"
                        />

                    </div>

                </section>

                {/* Input */}

                <section style={{ marginTop: '60px', maxWidth: '500px' }}>

                    <h2>Input</h2>

                    <div style={{ marginTop: '20px' }}>

                        <Input
                            label="Email Address"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                        />

                    </div>

                </section>

                {/* Status */}

                <section style={{ marginTop: '40px' }}>

                    <h2>Status</h2>

                    <div
                        style={{
                            display: 'flex',
                            gap: '10px',
                            flexWrap: 'wrap',
                            marginTop: '20px'
                        }}
                    >

                        <StatusBadge status="available" />

                        <StatusBadge status="pending" />

                        <StatusBadge status="accepted" />

                        <StatusBadge status="completed" />

                        <StatusBadge status="cancelled" />

                    </div>

                </section>

                {/* Loader */}

                <section style={{ marginTop: '40px' }}>

                    <h2>Loader</h2>

                    <Loader />

                </section>

            </main>

            <Footer />
        </>
    );
}

export default App;