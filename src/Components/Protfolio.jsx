import axios from "axios";
import React, { useEffect, useRef, useState } from "react";

const Portfolio = () => {
  const scrollRef = useRef(null);
  const intervalRef = useRef(null);

  const [images, setImages] = useState([]);

  const imgurl = import.meta.env.VITE_IMAGE_PATH;

  // Fetch images
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await axios.get("https://booking.wheelmasterdriving.com.au/api/ourgallery");
        const data = response.data;
        setImages(data);
      } catch (error) {
        console.error("fetching error", error);
      }
    };
    fetchGallery();
  }, []);

  // Auto-scroll effect
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.7;

    const autoScroll = () => {
      scrollPosition += scrollSpeed;

      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }

      scrollContainer.scrollLeft = scrollPosition;
    };

    const startScrolling = () => {
      stopScrolling();
      intervalRef.current = setInterval(autoScroll, 20);
    };

    const stopScrolling = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };

    startScrolling();

    scrollContainer.addEventListener("mouseenter", stopScrolling);
    scrollContainer.addEventListener("mouseleave", startScrolling);

    return () => {
      stopScrolling();
      scrollContainer.removeEventListener("mouseenter", stopScrolling);
      scrollContainer.removeEventListener("mouseleave", startScrolling);
    };
  }, [images]);

  const duplicatedImages = [...images, ...images];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-900 overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-16 px-4">
        <p className="text-transparent bg-clip-text bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-gray-300 font-semibold text-sm tracking-widest uppercase mb-3">
          Showcasing Excellence
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mt-2 text-gray-900 dark:text-white relative inline-block">
          Our Success Stories
          <span className="absolute bottom-[-12px] left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-gray-400 via-gray-600 to-gray-400 dark:from-gray-500 dark:via-gray-400 dark:to-gray-500 rounded-full"></span>
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-6 max-w-2xl mx-auto">
          Explore our diverse portfolio of stunning projects and creative works
        </p>
      </div>

      {/* Auto-Scrolling Row */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-hidden whitespace-nowrap px-4"
        style={{ scrollBehavior: "auto" }}
      >
        {duplicatedImages.map((image, index) => (
          <div
            key={index}
            className="inline-block group relative overflow-hidden w-[400px] h-[400px] flex-shrink-0 hover:shadow-2xl transition-all duration-500"
          >
            <img
              src={`${imgurl}/${image.image_path}`}
              alt={image.alt || "Gallery Image"}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        ))}
      </div>

      {/* Bottom Accent */}
      <div className="flex justify-center gap-2 mt-12">
        <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-pulse"></span>
        <span className="w-2 h-2 bg-gray-600 dark:bg-gray-400 rounded-full animate-pulse delay-100"></span>
        <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-pulse delay-200"></span>
      </div>
    </section>
  );
};

export default Portfolio;