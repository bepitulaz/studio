import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "../page";

describe("Home page", () => {
  it("renders the hello studio headline", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: /hello, studio/i })).toBeInTheDocument();
  });

  it("renders the primary and secondary CTAs", () => {
    render(<Home />);
    expect(screen.getByRole("button", { name: /start a product/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /read the docs/i })).toBeInTheDocument();
  });
});
