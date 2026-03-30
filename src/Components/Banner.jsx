import React from 'react';

const Banner = () => {

  return (
    <section className="relative overflow-hidden h-[60vh]">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/images/bg.webp"
          alt="Banner background"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent" />
      </div>

      {/* Content container */}
      <div className="relative container mx-auto h-full flex justify-center items-center px-4">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About </h1>
          <p></p>
         
        </div>
      </div>
    </section>
  );
};

export default Banner;