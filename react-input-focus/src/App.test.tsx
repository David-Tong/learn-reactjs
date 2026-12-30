import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "./App";

afterEach(cleanup);

describe("App", () => {
  it("focuses the text input when the Focus button is clicked", () => {
    render(<App />);

    const input = screen.getByRole("textbox");
    expect(document.activeElement).not.toBe(input);

    fireEvent.click(screen.getByRole("button", { name: "Focus" }));

    expect(document.activeElement).toBe(input);
  });
});
