import { Route, Routes } from "react-router";
import { About } from "./pages/About/About.tsx";
import { Experience } from "./pages/Experience";
import { Projects } from "./pages/Projects";
import { Overview } from "./pages/Overview/Overview.tsx";
import { Sidebar } from "./components/Sidebar.tsx";
import { Education } from "./pages/Education/Education.tsx";

function App() {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[16rem_1fr]">
      <Sidebar />
      <main className="p-4 pb-20 md:p-8">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/education" element={<Education />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
