import React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import UsersPage from "./pages/UsersPage";

function App() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 6 }}>
        <UsersPage />
      </Box>
    </Container>
  );
}

export default App;
