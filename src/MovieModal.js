import React, { useState, useEffect } from 'react';
import YouTube from 'react-youtube';
import axios from './axios';

const base_url = "https://image.tmdb.org/t/p/w500/"; // Optimized size for small grid cards

function MovieModal({ movie, onClose }) {
  const [trailerKey, setTrailerKey] = useState("");
  const [similarMovies, setSimilarMovies] = useState([]);

  useEffect(() => {
    async function fetchModalData() {
      if (!movie) return;
      const isTv = movie.first_air_date ? "tv" : "movie";
      const API_KEY = "3b33abc9800f85ec1a7312a1ca192dc3";

      try {
        // 1. Fetch official video trailer data
        const trailerRequest = await axios.get(`/${isTv}/${movie.id}/videos?api_key=${API_KEY}&language=en-US`);
        const trailer = trailerRequest.data.results.find(
          (vid) => vid.site === "YouTube" && (vid.type === "Trailer" || vid.type === "Teaser")
        );
        setTrailerKey(trailer ? trailer.key : "");

        // 2. Fetch real dynamic recommendation recommendations
        const similarRequest = await axios.get(`/${isTv}/${movie.id}/similar?api_key=${API_KEY}&language=en-US`);
        // Slice the array to show exactly the top 6 recommendations
        setSimilarMovies(similarRequest.data.results.slice(0, 6));

      } catch (error) {
        console.error("Error pulling data from TMDB:", error);
      }
    }
    fetchModalData();
  }, [movie]);

  if (!movie) return null;

  const opts = {
    height: "400",
    width: "100%",
    playerVars: { autoplay: 1, rel: 0, modestbranding: 1 },
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex justify-center overflow-y-scroll pt-10 pb-10 px-4 scrollbar-hide">
      <div className="relative bg-[#181818] text-white w-full max-w-3xl rounded-md overflow-hidden self-start shadow-2xl">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-[#181818] text-white w-9 h-9 rounded-full flex items-center justify-center font-bold border border-gray-700 hover:bg-neutral-800 transition z-50 cursor-pointer"
        >
          ✕
        </button>

        {/* Video Screen stage */}
        <div className="relative w-full bg-black aspect-video">
          {trailerKey ? (
            <YouTube videoId={trailerKey} opts={opts} className="w-full h-full" />
          ) : (
            <img 
              className="w-full h-full object-cover"
              src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path || movie.poster_path}`} 
              alt={movie.name} 
            />
          )}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#181818]" />
        </div>

        {/* Info Grid Block */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-3xl font-extrabold text-neutral-50">
              {movie?.title || movie?.name || movie?.original_name}
            </h2>
            <div className="flex items-center gap-3 text-sm font-semibold text-neutral-400">
              <span className="text-green-500">{(movie.vote_average * 10).toFixed(0)}% Match</span>
              <span>{movie.release_date?.substring(0, 4) || movie.first_air_date?.substring(0, 4)}</span>
              <span className="border border-neutral-600 px-1.5 py-0.25 text-xs rounded">HD</span>
            </div>
            <p className="text-neutral-300 leading-relaxed text-sm">
              {movie?.overview || "No synopsis available for this selection."}
            </p>
          </div>

          <div className="text-sm space-y-3 pt-2 text-neutral-400">
            <div><span className="text-neutral-500">Language:</span> <span className="text-neutral-300 uppercase">{movie.original_language}</span></div>
            <div><span className="text-neutral-500">Popularity:</span> <span className="text-neutral-300">{movie.popularity?.toFixed(0)} points</span></div>
            <div><span className="text-neutral-500">Votes:</span> <span className="text-neutral-300">{movie.vote_count} users</span></div>
          </div>
        </div>

        {/* Section: More Like This (Fully Dynamic Grid) */}
        <div className="px-8 pb-8">
          <h3 className="text-xl font-bold mb-4 text-neutral-100">More Like This</h3>
          
          {similarMovies.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {similarMovies.map((simMovie) => (
                <div key={simMovie.id} className="bg-[#2f2f2f] rounded overflow-hidden shadow flex flex-col h-full">
                  
                  {/* Card Artwork Image */}
                  <div className="h-32 bg-neutral-800 relative w-full">
                    <img 
                      className="w-full h-full object-cover"
                      src={simMovie.backdrop_path || simMovie.poster_path 
                        ? `${base_url}${simMovie.backdrop_path || simMovie.poster_path}`
                        : "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=500" // fallback card placeholder image
                      } 
                      alt={simMovie.title || simMovie.name}
                    />
                  </div>

                  {/* Card Meta Content */}
                  <div className="p-4 flex flex-col flex-grow space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-green-500">{(simMovie.vote_average * 10).toFixed(0)}% Match</span>
                      <span className="text-neutral-400">
                        {(simMovie.release_date || simMovie.first_air_date)?.substring(0, 4)}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold truncate text-neutral-100">
                      {simMovie.title || simMovie.name || simMovie.original_name}
                    </h4>
                    <p className="text-neutral-300 text-xs line-clamp-3 leading-relaxed">
                      {simMovie.overview || "No description data log available for this similar match selection."}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500 text-sm">No recommended similar matching titles discovered for this category.</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default MovieModal;