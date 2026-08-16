import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("renders its children", () => {
    render(<Button>Hello Studio</Button>);
    expect(screen.getByRole("button", { name: "Hello Studio" })).toBeInTheDocument();
  });

  it("defaults to type=button so it never submits forms by accident", () => {
    render(<Button>Click</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("applies the secondary variant classes", () => {
    render(<Button variant="secondary">Ghost</Button>);
    expect(screen.getByRole("button")).toHaveClass("border");
  });

  it("fires onClick", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
