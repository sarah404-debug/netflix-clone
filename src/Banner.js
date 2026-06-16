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
      // Changed to a flex container that aligns items to the bottom (items-end)
      className="relative text-white h-[75vh] lg:h-[85vh] bg-cover flex items-end"
      style={{
        backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
        backgroundPosition: "top center",
      }}
    >
      {/* Content Container - pb-24 pins the text cleanly right above the bottom fade */}
      <div className="ml-8 md:ml-12 pb-24 max-w-[600px] z-10 relative space-y-4">
        
        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-xl tracking-tight">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>

        {/* Buttons - Swapped out raw text for consistent alignment */}
        <div className="flex gap-3">
          <button className="cursor-pointer text-black font-bold rounded px-8 py-2.5 bg-white hover:bg-[rgba(255,255,255,0.7)] transition-all duration-200 text-sm md:text-base shadow-md flex items-center justify-center">
            ▶ Play
          </button>
          <button className="cursor-pointer text-white font-bold rounded px-8 py-2.5 bg-[rgba(109,109,110,0.7)] hover:bg-[rgba(109,109,110,0.4)] transition-all duration-200 text-sm md:text-base shadow-md flex items-center justify-center">
            ⓘ More Info
          </button>
        </div>

        {/* Description */}
        <p className="text-sm md:text-base font-medium leading-relaxed drop-shadow-md text-gray-100 max-w-xl">
          {truncate(movie?.overview, 150)}
        </p>
      </div>

      {/* Bottom Fade - Masks seamlessly behind the text container */}
      <div className="absolute bottom-0 left-0 right-0 h-[220px] bg-gradient-to-b from-transparent via-[rgba(17,17,17,0.7)] to-[#111] z-0" />
    </header>
  );
}

export default Banner;