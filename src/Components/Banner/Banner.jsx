import React from 'react';
import appstoreLogo from '../../../public/assets/appstore.png';
import playstoreLogo from '../../../public/assets/playstore.png';

import hero from '../Banner/hero.png'
const Banner = () => {
  return (
    <section className="text-center  bg-[#D2D2D2] ">

  
      <h1 className="text-5xl font-extrabold text-gray-900 mb-4 ">
        We Build<br /> <span className="text-[blue]">Productive </span>Apps
      </h1>

      
      <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
        At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. 
        Our goal is to turn your ideas into digital experiences that truly make an impact.
      </p>

      <div className="flex justify-center space-x-4 ">

        
        <a href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center px-3 py-3 text-lg font-semibold text-black  bg-white">
          <img src={appstoreLogo} alt="App Store" className="w-6 h-6  mr-2" />
          App Store
        </a>

     
        <a href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center px-3 py-3 text-lg font-semibold text-black bg-white">
          <img src={playstoreLogo} alt="Play Store" className="w-6 h-6 mr-2" />
          Play Store
        </a>

      </div>
      <div className='mt-4'>
                            <img src={hero} className="rounded-lg w-11/12 sm:w-9/12 md:w-8/12 lg:w-6/12 mx-auto"/>
                        </div>


  <div class="bg-linear-to-bl from-[#632EE3] to-[#9F62F2] w-full  ">
                    <div class="container mx-auto py-8 px-4">
                        <h2 class="text-2xl md:text-3xl font-extrabold text-white text-center mb-4">
                            Trusted By Millions, Built For You
                        </h2>

                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8">
                            <div class="text-center  p-2 md:p-4">
                                <p class="text-sm font-semibold text-gray-300 mb-1">Total Downloads</p>
                                <h3 class="text-3xl md:text-4xl font-extrabold text-white mb-1">29.6M</h3>
                                <p class="text-xs text-gray-300">21% More Than Last Month</p>
                            </div>


                            <div class="text-center p-2 md:p-4">
                                <p class="text-sm font-semibold text-gray-300 mb-1">Total Reviews</p>
                                <h3 class="text-3xl md:text-4xl font-extrabold text-white mb-1">906K</h3>
                                <p class="text-xs text-gray-300">46% More Than Last Month</p>
                            </div>


                            <div class="text-center  p-2 md:p-4">
                                <p class="text-sm font-semibold text-gray-300 mb-1">Active Apps</p>
                                <h3 class="text-3xl md:text-4xl font-extrabold text-white mb-1">132+</h3>
                                <p class="text-gray-300 text-xs">31 More Will Launch</p>
                            </div>
                        </div>
                    </div>
                </div>



    </section>
  );
};

export default Banner;
