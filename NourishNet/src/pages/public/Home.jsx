import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

import Hero from '../../components/home/Hero';
import ImpactSection from '../../components/home/ImpactSection';
import HowItWorks from '../../components/home/HowItWorks';
import WhyNourishNet from '../../components/home/WhyNourishNet';
import DonationPreview from '../../components/home/DonationPreview';
import Sustainability from '../../components/home/Sustainability';
import Testimonials from '../../components/home/Testimonials';
import FinalCTA from '../../components/home/FinalCTA';

function Home() {
    return (
        <>
            <Navbar />

            <main>
                <Hero />
                <ImpactSection />
                <HowItWorks />
                <WhyNourishNet /> 
                <DonationPreview />
                <Sustainability />
                <Testimonials />
                <FinalCTA />
            </main>

            <Footer />
        </>
    );
}

export default Home;