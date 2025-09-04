import React, { useState, useMemo } from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";

import SearchBar from "../components/SearchBar/SearchBar";
import UserCard from "../components/UserCard/UserCard";
import { useUserSearch } from "../hooks/useUsers";
import { deriveRoleFromUser, uniqueRoles } from "../utils/helpers";

export default function UsersPage() {
    const [query, setQuery] = useState("");
    const [sortOrder, setSortOrder] = useState("none");
    const [roleFilter, setRoleFilter] = useState("");

    const {
        data: users = [],
        isLoading,
        isFetching,
        refetch,
    } = useUserSearch(query, true);

    const handleSearch = (q) => {
        setQuery(q);
        refetch();
    };

    const roles = useMemo(() => uniqueRoles(users), [users]);

    const processed = useMemo(() => {
        let arr = Array.isArray(users) ? [...users] : [];
        if (roleFilter) {
            arr = arr.filter((u) => deriveRoleFromUser(u) === roleFilter);
        }
        if (sortOrder === "asc") {
            arr.sort((a, b) => (a.age ?? 0) - (b.age ?? 0));
        } else if (sortOrder === "desc") {
            arr.sort((a, b) => (b.age ?? 0) - (a.age ?? 0));
        }
        return arr;
    }, [users, roleFilter, sortOrder]);

    return (
        <Box sx={{ py: 6, backgroundColor: "background.default", minHeight: "100vh" }}>
            <Typography variant="h4" align="center" color="primary" gutterBottom>
                User Search Portal
            </Typography>

            <SearchBar onSearch={handleSearch} />

            {/* Filter + Sort Controls */}
            <Paper
                elevation={2}
                sx={{
                    mt: 4,
                    p: 2,
                    display: "flex",
                    gap: 2,
                    alignItems: "center",
                    flexWrap: "wrap",
                    borderRadius: 3,
                }}
            >
                <Typography variant="subtitle2" color="text.secondary">
                    Sort by age:
                </Typography>
                <ToggleButtonGroup
                    value={sortOrder}
                    exclusive
                    onChange={(e, val) => setSortOrder(val ?? "none")}
                    size="small"
                    color="primary"
                >
                    <ToggleButton value="none">None</ToggleButton>
                    <ToggleButton value="asc">Asc</ToggleButton>
                    <ToggleButton value="desc">Desc</ToggleButton>
                </ToggleButtonGroup>

                <FormControl size="small" sx={{ minWidth: 180 }}>
                    <InputLabel id="role-filter-label">Filter by role</InputLabel>
                    <Select
                        labelId="role-filter-label"
                        value={roleFilter}
                        label="Filter by role"
                        onChange={(e) => setRoleFilter(e.target.value)}
                    >
                        <MenuItem value="">All</MenuItem>
                        {roles.map((r) => (
                            <MenuItem key={r} value={r}>
                                {r}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Box sx={{ flex: 1 }} />
                <Button variant="contained" color="secondary" size="small" onClick={() => refetch()}>
                    Refresh
                </Button>
            </Paper>

            {/* Results */}
            <Box sx={{ mt: 4 }}>
                {isLoading || isFetching ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                        <CircularProgress color="secondary" />
                    </Box>
                ) : processed.length === 0 ? (
                    <Typography align="center" color="text.secondary">
                        No results. Try searching with at least 3 characters.
                    </Typography>
                ) : (
                    <Grid container spacing={3}>
                        {processed.map((u) => (
                            <Grid key={u.id} item xs={12} sm={6} md={4}>
                                <UserCard user={u} />
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Box>
        </Box>
    );
}
