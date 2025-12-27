"use client";

import { useState } from "react";
import Button from "@/components/Button/Button";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Next.js with SCSS and Jest</h1>
      <p>Count: {count}</p>
      <Button label="Increment" onClick={() => setCount(count + 1)} />
    </main>
  );
}
