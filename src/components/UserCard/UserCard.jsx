import React from "react";
import PropTypes from "prop-types";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";

import "./UserCard.css";

export default function UserCard({ user }) {
    const fullName = `${user.firstName ?? ""} ${user.lastName ?? ""}`;

    return (
        <Card className="user-card">
            <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                    <Avatar src={user.image} alt={fullName} sx={{ mr: 2 }} />
                    <Box>
                        <Typography variant="subtitle1">{fullName}</Typography>
                        <Typography variant="caption" color="text.secondary">{user.email}</Typography>
                    </Box>
                </Box>
                <Typography variant="body2">Age: {user.age ?? "-"}</Typography>
                <Typography variant="body2">SSN: {user.ssn ?? "-"}</Typography>
                <Typography variant="body2">Role: {user.company?.title ?? "Employee"}</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                    {user.address?.address ? user.address.address : ""}
                </Typography>
            </CardContent>
        </Card>
    );
}

UserCard.propTypes = {
    user: PropTypes.object.isRequired,
};
