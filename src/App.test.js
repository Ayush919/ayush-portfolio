import { render, screen } from "@testing-library/react";
import App from "./App";

// Lenis ships as ESM only, which Jest (CRA 5) cannot parse. It is not needed for these assertions.
jest.mock("lenis", () => class { raf() {} destroy() {} scrollTo() {} });

beforeAll(() => {
  window.matchMedia =
    window.matchMedia ||
    ((query) => ({ matches: false, media: query, addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {} }));
  window.IntersectionObserver =
    window.IntersectionObserver ||
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
});

test("renders the hero headline and the project sections", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/intelligent products/i);
  expect(screen.getByText(/Products I've/i)).toBeInTheDocument();
  expect(screen.getAllByText(/Concept/i).length).toBeGreaterThan(0);
});
