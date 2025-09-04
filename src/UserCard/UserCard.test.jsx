import React from "react";
import { render, screen } from "@testing-library/react";
import UserCard from "./UserCard";

test("renders user card with name and email", () => {
    const user = {
        firstName: "Jane",
        lastName: "Doe",
        email: "jane@example.com",
        age: 30,
        ssn: "123-45-6789",
        company: { title: "Engineer" },
    };
    render(<UserCard user={user} />);
    expect(screen.getByText(/Jane Doe/)).toBeInTheDocument();
    expect(screen.getByText(/jane@example.com/)).toBeInTheDocument();
});
