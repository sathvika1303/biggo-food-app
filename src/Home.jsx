
import React from 'react';
import './assets/Home.css';

function Home() {
  return (
    <div className="home">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Food<span>ie.</span></h2>

        <ul className="nav-links">
          <li>Home</li>
          <li>Menu</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <button className="nav-btn">Book a Table</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="subtitle">WELCOME TO OUR RESTAURANT</p>
          <h1>Enjoy Delicious <span>Food</span> With Your Family</h1>
          <p className="description">
            Experience the taste of delicious food made with
            fresh ingredients and lots of love.
          </p>
          <button className="hero-btn">Explore Menu →</button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
            alt="Delicious restaurant food"
          />
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="menu-section">
        <p className="subtitle">OUR SPECIAL MENU</p>
        <h2>Popular <span>Dishes</span></h2>

        <div className="menu-cards">
          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd" alt="Burger" />
            <h3>Cheese Burger</h3>
            <p>Fresh and delicious cheese burger.</p>
            <h4>₹199</h4>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591" alt="Pizza" />
            <h3>Italian Pizza</h3>
            <p>Delicious pizza with fresh toppings.</p>
            <h4>₹299</h4>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1547592180-85f173990554" alt="Salad" />
            <h3>Fresh Salad</h3>
            <p>Healthy and fresh vegetable salad.</p>
            <h4>₹149</h4>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;

