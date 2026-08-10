import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AudioProvider } from "./context/AudioContext";
import Intro from "./components/Intro/Intro";
import ProfileSelector from "./components/ProfileSelector/ProfileSelector";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Countdown from "./components/Countdown/Countdown";
import MemoryRow from "./components/MemoryRow/MemoryRow";
import PhotoGallery from "./components/PhotoGallery/PhotoGallery";
import VideoRow from "./components/VideoRow/VideoRow";
import LoveLetter from "./components/LoveLetter/LoveLetter";
import ReasonsSection from "./components/ReasonsSection/ReasonsSection";
import BirthdayMessage from "./components/BirthdayMessage/BirthdayMessage";
import FinalSurprise from "./components/FinalSurprise/FinalSurprise";
import MusicPlayer from "./components/MusicPlayer/MusicPlayer";
import SecretSurprise from "./components/SecretSurprise/SecretSurprise";

type Stage = "intro" | "profile" | "main";

function MainExperience() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9 }}>
      <Navbar />
      <main>
        <Hero />
        <Countdown />
        <MemoryRow />
        <PhotoGallery />
        <VideoRow />
        <LoveLetter />
        <ReasonsSection />
        <BirthdayMessage />
        <FinalSurprise />
      </main>
      <SecretSurprise />
    </motion.div>
  );
}

export default function App() {
  const [stage, setStage] = useState<Stage>("intro");

  return (
    <AudioProvider>
      <AnimatePresence>
        {stage === "intro" && <Intro key="intro" onComplete={() => setStage("profile")} />}
        {stage === "profile" && <ProfileSelector key="profile" onSelect={() => setStage("main")} />}
        {stage === "main" && <MainExperience key="main" />}
      </AnimatePresence>
      <MusicPlayer />
    </AudioProvider>
  );
}
