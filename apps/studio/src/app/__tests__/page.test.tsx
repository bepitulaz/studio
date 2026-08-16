import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "../page";
import { studio, work } from "../../lib/content";

describe("Home page", () => {
  it("renders the hero headline", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: /design and build digital products/i }),
    ).toBeInTheDocument();
  });

  it("has the core landing sections as labelled regions", () => {
    render(<Home />);
    for (const name of [/how we work/i, /^work$/i, /have a product to build/i]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
  });

  it("lists the placeholder work items", () => {
    render(<Home />);
    for (const item of work) {
      expect(screen.getByRole("heading", { level: 3, name: item.name })).toBeInTheDocument();
    }
  });

  it("exposes a contact path via mailto", () => {
    render(<Home />);
    const mailtos = screen
      .getAllByRole("link")
      .filter((el) => el.getAttribute("href")?.startsWith(`mailto:${studio.contactEmail}`));
    expect(mailtos.length).toBeGreaterThan(0);
  });

  it("provides a skip-to-content link", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: /skip to content/i })).toHaveAttribute("href", "#main");
  });
});
