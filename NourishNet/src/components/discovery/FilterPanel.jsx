import '../../styles/filter-panel.css';

function FilterPanel({
    selectedCategory,
    onCategoryChange
}) {

    const categories = [
        "All",
        "Vegetarian",
        "Bakery",
        "Fruits"
    ];

    return (
        <div className="filter-panel">

            <span className="filter-label">
                Filter by:
            </span>

            <div className="filter-options">

                {categories.map((category) => (

                    <button
                        key={category}
                        className={`filter-option ${
                            selectedCategory === category
                                ? "active"
                                : ""
                        }`}
                        onClick={() =>
                            onCategoryChange(category)
                        }
                    >
                        {category}
                    </button>

                ))}

            </div>

        </div>
    );
}

export default FilterPanel;