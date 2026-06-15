import React, { useState, useEffect } from 'react';
import axios from './axios';
import requests from './requests';

function Banner() {
  const [movie, setMovie] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(requests.fetchNetflixOriginals);
      const randomMovie = request.data.results[
        Math.floor(Math.random() * request.data.results.length)
      ];
      setMovie(randomMovie);
      return request;
    }
    fetchData();
  }, []);

  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }

  return (
    <header 
      className="relative text-white h-[70vh] lg:h-[80vh] bg-cover"
      style={{
        backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
        backgroundPosition: "top center",
      }}
    >
      {/* Content Container - pt-[25vh] dynamically pushes text down based on screen size */}
      <div className="ml-8 md:ml-12 pt-[25vh] h-[286px] max-w-[600px] z-10 relative">
        
        {/* Title */}
        <h1 className="text-5xl font-extrabold pb-3 drop-shadow-xl">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>

        {/* Buttons updated to match real Netflix UI */}
        <div className="flex gap-3 pb-4">
          <button className="cursor-pointer text-black font-bold rounded px-8 py-2 bg-white hover:bg-[rgba(255,255,255,0.7)] transition-all duration-200">
            ▶ Play
          </button>
          <button className="cursor-pointer text-white font-bold rounded px-8 py-2 bg-[rgba(109,109,110,0.7)] hover:bg-[rgba(109,109,110,0.4)] transition-all duration-200">
            ⓘ More Info
          </button>
        </div>

        {/* Description */}
        <p className="text-sm md:text-base font-medium leading-relaxed drop-shadow-md text-gray-100">
          {truncate(movie?.overview, 150)}
        </p>
      </div>

      {/* Bottom Fade - Absolutely pinned to the bottom of the banner */}
      <div className="absolute bottom-0 left-0 right-0 h-[162px] bg-gradient-to-b from-transparent via-[rgba(17,17,17,0.6)] to-[#111]" />
    </header>
  );
}

export default Banner;