import './Header.css'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchBar(){
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const term = query.trim();
        navigate(term ? `/?search=${encodeURIComponent(term)}` : "/");
    }

    return(
        <form id="searchBar" onSubmit={handleSubmit}>
            <button id="searchButton" type="submit" aria-label="Search"/>
            <input id="searchInput" type="text"
                   value={query}
                   onChange={(e) => setQuery(e.target.value)}/>
        </form>
    );
}

export default SearchBar