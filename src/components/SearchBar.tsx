import { useState } from "react";
import { FaSearch } from "react-icons/fa";

interface Props {
  onSearch: (query: string) => void;
}

function SearchBar({ onSearch }: Props) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className="search-container fade-in">
      <div className="search-box">
        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search your favourite movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <button onClick={handleSearch}>
          Search
        </button>
      </div>
    </div>
  );
}

export default SearchBar;