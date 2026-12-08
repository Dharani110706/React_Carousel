# Ex05 Image Carousel
## Date: 08/12/2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
App.jsx
```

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
```
App.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #f5f5f5;
}

header {
  height: 75px;
  background: #171717;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 7%;
}

header h2 {
  letter-spacing: 2px;
}

header h2 span {
  color: #e7a4a4;
}

nav {
  display: flex;
  gap: 30px;
}

nav a {
  color: white;
  text-decoration: none;
  font-size: 15px;
}

nav a:hover {
  color: #e7a4a4;
}

.carousel {
  height: 520px;
  position: relative;
  overflow: hidden;
  background: #333;
}

.slide-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  animation: fade 0.7s ease;
}

@keyframes fade {
  from {
    opacity: 0.5;
  }
  to {
    opacity: 1;
  }
}

.overlay {
  position: absolute;
  top: 50%;
  left: 12%;
  transform: translateY(-50%);
  color: white;
  text-shadow: 1px 2px 5px #222;
}

.overlay h1 {
  font-size: 45px;
  margin-bottom: 15px;
}

.overlay p {
  font-size: 20px;
  margin-bottom: 25px;
}

.shop-btn {
  background: #e7a4a4;
  color: #171717;
  border: none;
  padding: 13px 28px;
  font-weight: bold;
  cursor: pointer;
}

.shop-btn:hover {
  background: white;
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  padding: 15px;
  font-size: 22px;
  cursor: pointer;
}

.left {
  left: 20px;
}

.right {
  right: 20px;
}

.dots {
  position: absolute;
  bottom: 22px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
}

.dot {
  height: 12px;
  width: 12px;
  border-radius: 50%;
  background: white;
  cursor: pointer;
}

.dot.active {
  background: #e7a4a4;
  transform: scale(1.3);
}

.collection {
  text-align: center;
  padding: 40px 20px;
}

.collection h2 {
  margin-bottom: 12px;
  letter-spacing: 2px;
}

.collection p {
  color: #777;
}

footer {
  background: #171717;
  color: white;
  text-align: center;
  padding: 22px;
  line-height: 1.8;
  font-size: 14px;
}

@media (max-width: 600px) {
  header {
    padding: 15px;
    height: auto;
    flex-direction: column;
    gap: 15px;
  }

  nav {
    gap: 12px;
  }

  .carousel {
    height: 400px;
  }

  .overlay h1 {
    font-size: 28px;
  }

  .overlay p {
    font-size: 16px;
  }
}
```
index.css
```

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
}
```

## OUTPUT

![react carousel](src/image1.png)

![react carousel](src/image2.png)

![react carousel](src/image3.png)

## RESULT
The program for creating Image Carousel using React is executed successfully.