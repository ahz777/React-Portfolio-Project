import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Deployments from "./pages/Deployments";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/about"
            element={<About />}
          />
          <Route
            path="/projects"
            element={<Projects />}
          />
          <Route
            path="/deployments"
            element={<Deployments />}
          />
          <Route
            path="/blog"
            element={<Blog />}
          />
          <Route
            path="/contact"
            element={<Contact />}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
