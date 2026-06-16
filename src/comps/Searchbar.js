import { useState } from "react";
import "./styles/Searchbar.css";

export const Searchbar = ({ onData }) => {
    const [value, setValue] = useState("");

    const onSubmit = async (e) => {
        e.preventDefault();
        
        if (!value.trim()) return;

        onData(value)
    }

    return (
        <header className="Searchbar">
            <form className="SearchForm" onSubmit={onSubmit}>
                <button type="submit" className="SearchForm-button">
                    <span className="SearchForm-button-label">Search</span>
                </button>

                <input
                    className="SearchForm-input"
                    type="text"
                    autoComplete="off"
                    autoFocus
                    value={value}
                    onChange={e => setValue(e.target.value)}
                    placeholder="Search images and photos"
                />
            </form>
        </header>
    );
}