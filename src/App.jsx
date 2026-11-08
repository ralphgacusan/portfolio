import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home/Home";
import Projects from "./pages/Projects/Projects";
import ProjectDetails from "./pages/ProjectDetails/ProjectDetails";

import EntryDetails from "./pages/EntryDetails/EntryDetails";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        {["experience", "education", "achievements", "certifications"].map((category) => (
          <Route key={category} path={`/${category}/:entryId`} element={<EntryDetails category={category} />} />
        ))}
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:projectId" element={<ProjectDetails />} />
      </Route>
    </Routes>
  );
}
