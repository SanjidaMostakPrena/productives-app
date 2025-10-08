import React from 'react';
import appstoreLogo from '../../assets/appstore.png';
import playstoreLogo from '../../assets/playstore.png';


const Banner = () => {
  return (
    <section className="text-center py-20 bg-[#D2D2D2] mb-12 shadow-inner">

  
      <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
        We Build<br /> <span className="text-indigo-600">Productive Apps</span>
      </h1>

      
      <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
        At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. 
        Our goal is to turn your ideas into digital experiences that truly make an impact.
      </p>

      <div className="flex justify-center space-x-4">

        
        <a href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center px-8 py-3 text-lg font-semibold text-black  bg-white">
          <img src={appstoreLogo} alt="App Store" className="w-6 h-6 mr-2" />
          App Store
        </a>

     
        <a href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center px-8 py-3 text-lg font-semibold text-black bg-white">
          <img src={playstoreLogo} alt="Play Store" className="w-6 h-6 mr-2" />
          Play Store
        </a>

      </div>
    </section>
  );
};

export default Banner;
