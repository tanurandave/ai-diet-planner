import React from "react";
import "../styles/About.css";
import aboutImage from "../assets/slider2.jpg";
import card1 from "../assets/card1.jpeg";
import card2 from "../assets/about_track.jpg";
import card3 from "../assets/card3.jpeg";

const cardDetails = [
  {
    image: card1,
    title: "Smart Recommendations",
    text: "Get personalized meal suggestions using AI tailored to your goals."
  },
  {
    image: card2,
    title: "Track & Improve",
    text: "Monitor nutrition, calories, and progress daily with detailed insights."
  },
  {
    image: card3,
    title: "Healthy Recipes",
    text: "Explore a library of recipes that fit your dietary needs and lifestyle."
  }
];

const About = () => {
  return (
    <div className="about">
      <div className="about-intro">
        <div className="about-text">
          <h1>About AI Diet Planner</h1>
          <p>
            AI Diet Planner is a smart and adaptive platform that helps users manage their diet, health, and nutrition
            goals effectively. Powered by machine learning, the system offers:
          </p>
          <ul>
            <li>Custom AI-generated diet plans</li>
            <li>Nutrition tracking with daily insights</li>
            <li>Healthy recipe suggestions</li>
            <li>User-friendly design with engaging experience</li>
          </ul>
        </div>
        <div className="about-image">
          <img src={aboutImage} alt="AI Diet Planner" />
        </div>
      </div>

      <div className="about-features">
        {cardDetails.map((card, index) => (
          <div className="feature-card" key={index}>
            <img src={card.image} alt={card.title} />
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
