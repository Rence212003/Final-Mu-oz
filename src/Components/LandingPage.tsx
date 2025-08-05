import React from 'react';
import './LandingPage.css';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="landing-container">
      <div className="overlay">
        <div className="content-box">
          <div className="left-content">
            <h1>Conference Expense Planner</h1>
            <p>Plan your next major event with us!</p>
            <button onClick={onGetStarted}>Get Started</button>
          </div>
          <div className="right-content">
            <p>
              <strong>Welcome to BudgetEase Solutions</strong>, your trusted
              partner in simplifying budget management and financial solutions.
              At BudgetEase, we understand the importance of effective budget
              planning and strive to provide intuitive, user-friendly solutions
              to meet the diverse needs of our clients.
            </p>
            <p>
              With a commitment to efficiency and innovation, we empower
              individuals and businesses to take control of their finances and
              achieve their goals with ease.
            </p>
            <p>
              At BudgetEase Solutions, our mission is to make budgeting
              effortless and accessible for everyone. Whether you're a small
              business owner, a busy professional, or an individual looking to
              manage your personal finances, we offer tailored solutions to
              streamline your budgeting process.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
