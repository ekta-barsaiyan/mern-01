import React, { useEffect, useState } from 'react'
import banner1 from "../../assets/Banner/banner1.jpg"
import banner2 from "../../assets/Banner/banner2.jpg"
import banner3 from "../../assets/Banner/banner3.jpg"

function Banner() {
  const banners = [banner1, banner2, banner3];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === banners.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? banners.length - 1 : prev - 1
    );
  };

  return (
    <div className="flex px-10 py-5">       

        <button className="arrow left" onClick={prevSlide}>❮</button>

          <img  src={banners[currentIndex]} alt="banner" />

        <button className="arrow right" onClick={nextSlide}>❯</button>         
            
    </div>
  )
}

export default Banner


