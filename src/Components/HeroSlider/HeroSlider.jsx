import { useState, useEffect } from "react";
import img1 from '../../assets/Illustration.png'
import img2 from '../../assets/Illustration.png'
import img3 from '../../assets/Illustration.png'

const slides = [
  {
    title: "Lessons and insights",
    highlight: "from 8 years",
    description: "Where to grow your business as a photographer: site or social media?",
    buttonText: "Register",
    image: img1,
  },
  {
    title: "Lessons and insights",
    highlight: "from 8 years",
    description: "Where to grow your business as a photographer: site or social media?",
    buttonText: "Register",
    image: img2,
  },
  {
    title: "Lessons and insights",
    highlight: "from 8 years",
    description: "Where to grow your business as a photographer: site or social media?",
    buttonText: "Register",
    image: img3,
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrent(index);
  };

  const slide = slides[current];
  return (
    <div className="w-full bg-[#F5F7FA] py-8 sm:py-11 px-6 sm:px-10 lg:px-16 xl:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16 lg:gap-24 mt-10">
        {/* Left side - text content */}
        <div className="flex-1 max-w-lg text-center md:text-left md:ml-10">
          <h1 className="text-4xl  font-semibold text-[#4D4D4D] leading-tight">
            {slide.title}
            <br />
            <span className="text-[#4CAF4F]">{slide.highlight}</span>
          </h1>
          <p className="mt-4 text-[#717171] text-base">
            {slide.description}
          </p>
          <button className="mt-6 px-6 py-3 bg-[#4CAF4F] text-white font-medium rounded-md hover:bg-green-700 transition-colors">
            {slide.buttonText}
          </button>
        </div>

        {/* Right side - image */}
        <div className="flex-1 flex justify-center w-full lg:ml-14">
          <img
            key={current}
            src={slide.image}
            alt={slide.title}
            loading="eager"
            decoding="sync"
            className="w-full lg:mt-20 max-w-md h-auto object-contain"
            style={{ imageRendering: "auto" }}
          />
        </div>
      </div>

      {/* Dots navigation */}
      <div className="flex justify-center gap-2 mt-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === current
                ? "w-6 bg-green-600"
                : "w-2.5 bg-green-200 hover:bg-green-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}