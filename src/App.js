import React, { useState } from 'react';
import Nav from './Nav';
import Banner from './Banner';
import Row from './Row';
import MovieModal from './MovieModal';
import requests from './requests';

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <div className="bg-[#111] min-h-screen font-sans antialiased selection:bg-red-600 selection:text-white relative">
      <Nav />
      <Banner />

      <div className="pb-10">
        <Row title="NETFLIX ORIGINALS" fetchUrl={requests.fetchNetflixOriginals} isLargeRow onMovieSelect={setSelectedMovie} />
        <Row title="Trending Now" fetchUrl={requests.fetchTrending} onMovieSelect={setSelectedMovie} />
        <Row title="Top Rated" fetchUrl={requests.fetchTopRated} onMovieSelect={setSelectedMovie} />
        <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} onMovieSelect={setSelectedMovie} />
        <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} onMovieSelect={setSelectedMovie} />
        <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} onMovieSelect={setSelectedMovie} />
        <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} onMovieSelect={setSelectedMovie} />
        <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} onMovieSelect={setSelectedMovie} />
      </div>

      {/* Renders overlay modal when a movie tile gets selected */}
      {selectedMovie && (
        <MovieModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </div>
  );
}

export default App;