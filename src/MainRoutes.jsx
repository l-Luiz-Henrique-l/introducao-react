import { Routes, Route } from "react-router-dom";
import App from "./App";
import CreateAd from "./pages/CreateAd";
import AdDetails from "./pages/AdDetails";

export default function MainRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/novo" element={<CreateAd />} />
      <Route path="/anuncio/:id" element={<AdDetails />} />
    </Routes>
  );
}