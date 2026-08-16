import React from "react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";

export default function DemoWork() {
  const jobId = "demo-job-1";

  // The Dashboard component expects to get an `id` from the URL via `useParams`.
  // To demo it correctly, we need to render it inside a router context that
  // provides this parameter. MemoryRouter is perfect for this kind of isolated demo.
  return (
    <MemoryRouter initialEntries={[`/dashboard/${jobId}`]}>
      <Routes>
        {/* This route will match and render the Dashboard with the correct `id` param */}
        <Route path="/dashboard/:id" element={<Dashboard />} />
      </Routes>
    </MemoryRouter>
  );
}
