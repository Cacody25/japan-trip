import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import PageNotFound from "./lib/PageNotFound";
import ScrollToTop from "./components/ScrollToTop";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Home2027 from "@/pages/Home2027";
import Goal180 from "@/pages/Goal180";
import Days from "@/pages/Days";
import Food from "@/pages/Food";
import Food2027 from "@/pages/Food2027";
import Info2027 from "@/pages/Info2027";
import MomAndPop from "@/pages/MomAndPop";
import JazzCafes from "@/pages/JazzCafes";
import Bars from "@/pages/Bars";
import Poke from "@/pages/Poke";
import Halloween from "@/pages/Halloween";
import Gifts from "@/pages/Gifts";
import Entry from "@/pages/Entry";
import Intro from "@/pages/Intro";
import MeetUp from "@/pages/MeetUp";
import Notes from "@/pages/Notes";
import Translate from "@/pages/Translate";
import Table from "@/pages/Table";
import Watches from "@/pages/Watches";
import MapPage from "@/pages/MapPage";
import OsakaMapPage from "@/pages/OsakaMapPage";
import KyotoMapPage from "@/pages/KyotoMapPage";
import TokyoMap2027Page from "@/pages/TokyoMap2027Page";

const baseUrl = import.meta.env.BASE_URL ?? "/";
const basename = baseUrl === "/" ? undefined : baseUrl.replace(/\/$/, "");

function App() {
  return (
    <Router basename={basename}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home2027 />} />
          <Route path="/2026" element={<Home />} />
          <Route path="/185" element={<Goal180 />} />
          <Route path="/180" element={<Navigate to="/185" replace />} />
          <Route path="/days" element={<Days />} />
          <Route path="/food" element={<Food />} />
          <Route path="/food-2027" element={<Food2027 />} />
          <Route path="/info" element={<Info2027 />} />
          <Route path="/mom-and-pop" element={<MomAndPop />} />
          <Route path="/jazz-cafes" element={<JazzCafes />} />
          <Route path="/bars" element={<Bars />} />
          <Route path="/poke" element={<Poke />} />
          <Route path="/halloween" element={<Halloween />} />
          <Route path="/gifts" element={<Gifts />} />
          <Route path="/entry" element={<Entry />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="/meet-up" element={<MeetUp />} />
          <Route path="/check-in" element={<Navigate to="/meet-up" replace />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/map-osaka" element={<OsakaMapPage />} />
          <Route path="/map-kyoto" element={<KyotoMapPage />} />
          <Route path="/map-tokyo" element={<TokyoMap2027Page />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/translate" element={<Translate />} />
          <Route path="/table" element={<Table />} />
          <Route path="/watches" element={<Watches />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
