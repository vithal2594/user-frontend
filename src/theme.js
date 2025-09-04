import { createTheme } from "@mui/material";

const theme = createTheme({
    palette: {
        primary: {
            main: "#1976d2", // blue
        },
        secondary: {
            main: "#9c27b0", // purple
        },
        background: {
            default: "#f4f6f8",
        },
    },
    typography: {
        h4: {
            fontWeight: 600,
        },
    },
    components: {
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                    transition: "transform 0.2s ease-in-out",
                },
            },
        },
    },
});

export default theme;
