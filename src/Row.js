import React, { useState, useEffect } from 'react';
import axios from './axios';

const base_url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl, isLargeRow = false }) {
  const [movies, setMovies] = useState([]);

  // A snippet of code which runs based on a specific condition
  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      setMovies(request.data.results);
      return request;
    }
    fetchData();
  }, [fetchUrl]);

  return (
    <div className="ml-5 text-white">
      <h2 className="text-2xl font-bold mt-5 mb-3">{title}</h2>

      {/* Container for the posters */}
      <div className="flex overflow-y-hidden overflow-x-scroll p-5 -ml-5 scroll-smooth [&::-webkit-scrollbar]:hidden">
        {movies.map(
          (movie) =>
            // Prevent dead links/broken images from rendering
            ((isLargeRow && movie.poster_path) ||
            (!isLargeRow && movie.backdrop_path)) && (
              <img
                key={movie.id}
                className={`object-contain max-h-28 transition-transform duration-300 mr-3 cursor-pointer hover:scale-110 ${
                  isLargeRow ? "max-h-64 hover:scale-105" : ""
                }`}
                src={`${base_url}${
                  isLargeRow ? movie.poster_path : movie.backdrop_path
                }`}
                alt={movie.name}
              />
            )
        )}
      </div>
    </div>
  );
}

export default Row;