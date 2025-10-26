import { Routes, Route } from 'react-router'

export const Router = () => (
  <Routes>
    <Route index path="/" element={<div>Home Page</div>} />
    <Route path="/film" element={<div>Film Detail Page</div>} />
  </Routes>
)
