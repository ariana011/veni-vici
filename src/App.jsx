import { useState } from "react";
import Discover from "./pages/Discover";
import Gallery from "./pages/Gallery";
import "./App.css";

export default function App() {
  const [view, setView] = useState("discover");
  const [gallery, setGallery] = useState([]);
  const [banned, setBanned] = useState([]);

  const addToBanned = (breed) => {
    if (!banned.includes(breed)) {
      setBanned([...banned, breed]);
    }
  };

  return (
    <div className="app">
      <h1>🐶 Dog Discovery</h1>
      <nav>
        <button onClick={() => setView("discover")}>Discover</button>
        <button onClick={() => setView("gallery")}>Gallery</button>
      </nav>

      {
        view === "discover" ? (
          <Discover addToGallery={(dog) => setGallery([...gallery, dog])} />
        ) : (
          <Gallery dogs={gallery} />
        )
      }
    </div >
  );
}







