import React from 'react';
import './LandingPage.css';
import MilkTeaImage from './Milk_Tae.jpg'; // Ensure the image is placed correctly in your `src` folder

const LandingPage: React.FC = () => {
  return (
    <div className="landing-page">
      <header className="header">
        <img src={MilkTeaImage} alt="Milk Tea Logo" className="logo" />
        <h1 className="title">MilkTea</h1>
        <p className="subtitle">Delicious Drink</p>
      </header>

      <section className="content">
        <h2>Why You'll Love Our Milk Tea</h2>
        <p>
          Made with high-quality ingredients, chewy pearls, and a rich creamy flavor that
          keeps you coming back for more. Refresh yourself with every sip!
        </p>
        <button className="order-button">Order Now</button>
      </section>

      <footer className="footer">
        <p>© 2025 MilkTea Co. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
