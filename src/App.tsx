import React from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import Services from './components/Services.tsx';
import Pricing from './components/Pricing.tsx';
import Doctor from './components/Doctor.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Services />
                <Pricing />
                <Doctor />
            </main>
            <Footer />
        </>
    );
};

export default App;
