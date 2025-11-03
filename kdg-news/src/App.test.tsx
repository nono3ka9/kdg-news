import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders KDG NEWS header", () => {
  render(<App />);
  expect(screen.getByText(/KDG NEWS/i)).toBeInTheDocument();
});
