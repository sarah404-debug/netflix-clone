import React, { useState, useEffect } from 'react';

function Nav() {
  const [show, handleShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        handleShow(true);
      } else {
        handleShow(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // Added a top dark gradient when transparent so the white text is always readable
    <div className={`fixed top-0 w-full h-16 px-4 md:px-12 py-3 z-50 flex justify-between items-center transition-all duration-500 ease-in ${show ? "bg-[#141414]" : "bg-gradient-to-b from-[rgba(0,0,0,0.8)] to-transparent"}`}>
      
      {/* Left Side: Logo & Menu Links */}
      <div className="flex items-center gap-8">
        <img
          className="w-24 object-contain cursor-pointer"
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix Logo"
        />
        
        {/* Hidden on very small mobile screens, flex on medium+ screens */}
        <ul className="hidden md:flex gap-5 text-sm font-medium text-gray-300">
          <li className="text-white font-bold cursor-pointer hover:text-gray-400 transition-colors">Home</li>
          <li className="cursor-pointer hover:text-gray-400 transition-colors">Shows</li>
          <li className="cursor-pointer hover:text-gray-400 transition-colors">Movies</li>
          <li className="cursor-pointer hover:text-gray-400 transition-colors">New & Popular</li>
          <li className="cursor-pointer hover:text-gray-400 transition-colors">My List</li>
          <li className="cursor-pointer hover:text-gray-400 transition-colors">Browse by Languages</li>
        </ul>
      </div>

      {/* Right Side: Search, Kids, Bell, Avatar */}
      <div className="flex items-center gap-6 text-white text-sm font-medium">
        <span className="cursor-pointer text-lg">🔍</span>
        <span className="cursor-pointer hidden sm:block hover:text-gray-400 transition-colors">Kids</span>
        <span className="cursor-pointer text-lg">🔔</span>
        <img
          className="w-8 h-8 rounded object-cover cursor-pointer"
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
          alt="Netflix Avatar"
        />
      </div>
      
    </div>
  );
}

export default Nav;