
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const slides = [
    {
      title: "NEW SEASON COLLECTION",
      subtitle: "Discover your perfect style",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400"
    },
    {
      title: "TRENDY FASHION",
      subtitle: "Upgrade your wardrobe today",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400"
    },
    {
      title: "STYLE YOUR WAY",
      subtitle: "Fashion that defines you",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1400"
    }
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="website">
      <header>
        <h2>STYLE<span>HUB</span></h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#collection">Collection</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="carousel" id="home">
        <img
          src={slides[current].image}
          alt="Fashion collection"
          className="slide-image"
        />

        <div className="overlay">
          <h1>{slides[current].title}</h1>
          <p>{slides[current].subtitle}</p>
          <button className="shop-btn">SHOP NOW</button>
        </div>

        <button className="arrow left" onClick={prevSlide}>
          &#10094;
        </button>

        <button className="arrow right" onClick={nextSlide}>
          &#10095;
        </button>

        <div className="dots">
          {slides.map((slide, index) => (
            <span
              key={index}
              className={current === index ? "dot active" : "dot"}
              onClick={() => setCurrent(index)}
            ></span>
          ))}
        </div>
      </section>

      <section className="collection" id="collection">
        <h2>EXPLORE OUR COLLECTION</h2>
        <p>Find your style. Make your statement.</p>
      </section>

      <footer id="contact">
        <p>Designed by: Dharani Sree P.</p>
        <p>Register Number: 212224040071</p>
        <p>© 2026 STYLEHUB | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
