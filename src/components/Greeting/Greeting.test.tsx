// src/components/Greeting.test.tsx
import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting";

test("displays the correct greeting", () => {
  // 1. ARRANGE: Setup your component
  render(<Greeting name="John" />);

  // 2. ACT: (not needed here - just rendering)

  // 3. ASSERT: Check if it worked
  const heading = screen.getByText("Hello, John!");
  expect(heading).toBeInTheDocument();
});
