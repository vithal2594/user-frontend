import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SearchBar from "./SearchBar";

test("renders and triggers onSearch when Enter or search icon clicked", () => {
    const mock = jest.fn();
    render(<SearchBar onSearch={mock} />);

    const input = screen.getByPlaceholderText(/Search by first name/i);
    fireEvent.change(input, { target: { value: "Joh" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(mock).toHaveBeenCalledWith("Joh");
});
