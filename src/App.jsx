import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Article from "./pages/Article.jsx";
import NotFound from "./pages/NotFound";

function App() {
    return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/article/:id" element={<Article />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App
