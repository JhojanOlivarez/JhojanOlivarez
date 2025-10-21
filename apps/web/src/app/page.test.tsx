import { render, screen } from "@testing-library/react";
import Home from "./page";
import { describe, expect, it } from "vitest";

describe("Home", () => {
  it("renders welcome message", () => {
    render(<Home />);
    expect(screen.getByText(/Bienvenido/i)).toBeInTheDocument();
  });
});
