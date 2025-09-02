import React from 'react';
import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';
import Stats from '../components/Stats.jsx';
import Services from '../components/Services.jsx';
import Mission from '../components/Mission.jsx';
import Pickup from '../components/Pickup.jsx';
import Footer from '../components/Footer.jsx';

const Homepage = () => {
  return (
    <div className="homepage">
      <Header />
      <Hero />
      <Stats />
      <Services />
      <Mission />
      <Pickup />
      <Footer />
    </div>
  );
};

export default Homepage;