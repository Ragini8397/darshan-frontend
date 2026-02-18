import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import Register from "./components/Register";
import Footer from "./components/Footer";
import content from "./data/content";
import "./App.css";

import AboutKunj from "./pages/AboutKunj";
import AboutVrindavan from "./pages/AboutVrindavan";
import AboutHitopasana from "./pages/AboutHitopasana";
import Photos from "./pages/Photos";
import Audios from "./pages/Audios";
import Wallpapers from "./pages/Wallpapers";
import DailyDarshan from "./pages/DailyDarshan";
import Ekanting from "./pages/Ekanting";
import SevaVideos from "./pages/SevaVideos";
import VaaniPath from "./pages/VaaniPath";
import YoutubeChannels from "./pages/YoutubeChannels";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";

/* 🔥 NEW IMPORTS */
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Slots from "./pages/Slots";
import MyTickets from "./pages/MyTickets";

function App() {
  const [lang, setLang] = useState("en");

  return (
    <BrowserRouter>
      <Header lang={lang} setLang={setLang} />

      <Routes>
        {/* 🌸 Existing Pages */}
        <Route path="/" element={<Home text={content[lang]} />} />        <Route path="/register" element={<Register text={content[lang]} />} />
        <Route path="/about-kunj" element={<AboutKunj />} />
        <Route path="/about-vrindavan" element={<AboutVrindavan />} />
        <Route path="/about-hitopasana" element={<AboutHitopasana />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/audios" element={<Audios />} />
        <Route path="/wallpapers" element={<Wallpapers />} />
        <Route path="/daily-darshan" element={<DailyDarshan />} />
        <Route path="/ekanting" element={<Ekanting />} />
        <Route path="/seva-videos" element={<SevaVideos />} />
        <Route path="/vaani-path" element={<VaaniPath />} />
        <Route path="/youtube-channels" element={<YoutubeChannels />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />

        {/* NEW BOOKING ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/slots/:eventId" element={<Slots />} />
        <Route path="/my-tickets" element={<MyTickets />} />
      </Routes>

      <Footer text={content[lang]} />
    </BrowserRouter>
  );
}

export default App;
