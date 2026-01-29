import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreatePaste from "./components/createPage";
import ViewPaste from "./components/viewPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CreatePaste />} />
        <Route path="/paste/:id" element={<ViewPaste />} />
      </Routes>
    </BrowserRouter>
  );
}
