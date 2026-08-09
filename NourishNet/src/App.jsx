import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/public/Home';
import Donations from './pages/discovery/Donations';
import DonationDetails from './pages/discovery/DonationDetails';

function App() {
    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/donations"
                    element={<Donations />}
                />

                <Route
                    path="/donations/:id"
                    element={<DonationDetails />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;