const Search = ({ handleSearch }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by first name..."
        onChange={(e) => handleSearch(e.target.value)}
      />
    </div>
  );
};

export default Search;