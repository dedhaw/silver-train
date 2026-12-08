import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Landing from "./views/Landing";
import Apparel from "./views/Apparel";
import Mission from "./views/Mission";
import Contact from "./views/Contact";
import PNF from "./views/PageNotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/apparel" element={<Apparel />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/*" element={<PNF />} />
      </Routes>
    </>
  );
}

export default App;
