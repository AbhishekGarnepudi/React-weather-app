import React, { useRef } from "react";
import "./SearchBar.css";
import search_icon from "../../assets/search.png";

// Calls onSearch when user searches
const SearchBar = ({ onSearch }) => {

  // Access input value
  const inputRef = useRef();

  // Trigger search
  const handleSearch = () => {
    onSearch(inputRef.current.value);
  };

  return (
    <div className="search-bar">

      {/* City input */}
      <input
        ref={inputRef}
        type="text"
        placeholder="Search"
        onKeyDown={(e) => e.key === "Enter" && handleSearch()} // Enter key search
      />

      {/* Search button */}
      <img 
        src={search_icon} 
        alt="search icon" 
        onClick={handleSearch}
      />

    </div>
  );
};

export default SearchBar;
