import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./Card";
import { Container, Stack } from "./layout";
import { Input } from "./Input";
import { Label } from "./Label";
import { Navbar, NavLink } from "./Navbar";

describe("Button", () => {
  it("applies the destructive variant and small size", () => {
    render(
      <Button variant="destructive" size="sm">
        Delete
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Delete" });
    expect(btn).toHaveClass("bg-destructive");
    expect(btn).toHaveClass("text-xs");
  });
});

describe("Input + Label", () => {
  it("associates a label with its input via htmlFor/id", () => {
    render(
      <>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" />
      </>,
    );
    // getByLabelText only resolves when the association is correct.
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("type", "email");
  });

  it("reflects an invalid state for assistive tech", () => {
    render(<Input aria-invalid aria-label="Broken" />);
    expect(screen.getByLabelText("Broken")).toHaveAttribute("aria-invalid", "true");
  });
});

describe("Card", () => {
  it("renders composed header, title, description and content", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Plan</CardTitle>
          <CardDescription>Ship the thing</CardDescription>
        </CardHeader>
        <CardContent>Body</CardContent>
      </Card>,
    );
    expect(screen.getByRole("heading", { name: "Plan" })).toBeInTheDocument();
    expect(screen.getByText("Ship the thing")).toBeInTheDocument();
    expect(screen.getByText("Body")).toBeInTheDocument();
  });
});

describe("Badge", () => {
  it("applies variant styling", () => {
    render(<Badge variant="success">Live</Badge>);
    expect(screen.getByText("Live")).toHaveClass("text-success");
  });
});

describe("layout primitives", () => {
  it("Container applies the requested max width", () => {
    render(
      <Container size="sm" data-testid="c">
        x
      </Container>,
    );
    expect(screen.getByTestId("c")).toHaveClass("max-w-2xl");
  });

  it("Stack lays out a row with a gap", () => {
    render(
      <Stack direction="row" gap="lg" data-testid="s">
        x
      </Stack>,
    );
    const el = screen.getByTestId("s");
    expect(el).toHaveClass("flex-row");
    expect(el).toHaveClass("gap-6");
  });
});

describe("Navbar", () => {
  it("exposes a labelled navigation landmark and marks the active link", () => {
    render(
      <Navbar label="Primary">
        <NavLink href="/a" active>
          A
        </NavLink>
        <NavLink href="/b">B</NavLink>
      </Navbar>,
    );
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "A" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "B" })).not.toHaveAttribute("aria-current");
  });
});
