import React, { useState } from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";

import "./SearchBar.css";

/**
 * SearchBar triggers on Enter or clicking search icon.
 * Calls onSearch(query).
 */
export default function SearchBar({ onSearch, placeholder = "Search by first name, last name or ssn" }) {
    const [value, setValue] = useState("");

    const doSearch = () => {
        if (value.trim().length < 3) {
            // minimum 3 characters per requirements
            return;
        }
        onSearch(value.trim());
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") doSearch();
    };

    return (
        <Box className="search-root">
            <TextField
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                variant="outlined"
                size="small"
                fullWidth
                InputProps={{
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton aria-label="search" onClick={doSearch} edge="end">
                                <SearchIcon />
                            </IconButton>
                        </InputAdornment>
                    ),
                }}
            />
            <div className="search-hint">Type at least 3 characters and press Enter or click search</div>
        </Box>
    );
}

SearchBar.propTypes = {
    onSearch: PropTypes.func.isRequired,
    placeholder: PropTypes.string,
};
