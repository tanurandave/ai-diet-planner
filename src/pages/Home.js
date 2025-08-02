import React, { useState } from "react";
import "../styles/Home.css";
import ContactForm from "./ContactForm";

// Import images
import slider1 from "../assets/slider1.jpg";
import slider2 from "../assets/slider2.jpg";
import slider3 from "../assets/slider3.jpg";
import slider4 from "../assets/slider4.jpg";
import slider5 from "../assets/slider5.jpg";
import cardImage1 from "../assets/card2.jpeg";
import cardImage2 from "../assets/nutrientcard.jpg";
import cardImage3 from "../assets/rsuggesion.jpg";
import cardImage4 from "../assets/nutirnttrack.jpg";
import cardImage5 from "../assets/hy.jpg";
import cardImage6 from "../assets/goal_track.jpg";

const images = [slider1, slider2, slider3, slider4,slider5];
const cardData = [
  {
    title: "Personalized Diet Plan",
    description: "Get AI-powered meal recommendations based on your preferences.",
    image: cardImage1
  },
  {
    title: "Nutrition Tracking",
    description: "Track your daily nutrition and stay on top of your health.",
    image: cardImage2
  },
  {
    title: "Recipe Suggestions",
    description: "Discover new healthy recipes tailored to your diet.",
    image: cardImage3
  },
  {
    title: "Smart Calorie Counter",
    description: "Easily calculate your daily calorie intake with our AI.",
    image: cardImage4
  },
  {
    title: "Hydration Reminder",
    description: "Stay hydrated with personalized water intake suggestions.",
    image: cardImage5
  },
  {
    title: "Goal Tracking",
    description: "Monitor your fitness and nutrition goals effectively.",
    image: cardImage6
  }
];

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="home">
      {/* Slider Section */}
      <div className="slider">
        {images.map((image, index) => (
          <div
            key={index}
            className={`slide ${index === currentIndex ? "active" : ""}`}
            style={{ backgroundImage: `url(${image})` }}
          ></div>
        ))}
      </div>

      {/* Slider Navigation Buttons */}
      <div className="slider-navigation">
        <button className="prev" onClick={goToPrevious}>
          &lt;
        </button>
        <button className="next" onClick={goToNext}>
          &gt;
        </button>
      </div>

      {/* Dots Navigation */}
      <div className="dots-container">
        {images.map((_, index) => (
          <div
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          ></div>
        ))}
      </div>

      {/* Cards Section */}
      <div className="cards-container">
        {cardData.map((card, index) => (
          <div className="card visible" key={index}>
            <img src={card.image} alt={card.title} className="card-image" />
            <h2>{card.title}</h2>
            <p>{card.description}</p>
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="contact-section">
        <ContactForm />
      </div>
    </div>
  );
};

export default Home;
