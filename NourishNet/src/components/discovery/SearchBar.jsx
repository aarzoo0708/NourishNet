import '../../styles/search-bar.css';

function SearchBar({ value, onChange }) {
    return (
        <div className="search-bar">

            <span className="search-icon">
                🔍
            </span>

            <input
                type="text"
                placeholder="Search food, location or donor..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />

            {value && (
                <button
                    className="clear-search"
                    onClick={() => onChange("")}
                >
                    ×
                </button>
            )}

        </div>
    );
}

export default SearchBar;