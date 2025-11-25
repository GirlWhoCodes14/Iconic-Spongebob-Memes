import React from "react";
import "./App.css";

// variable with the spongebob meme URLs
const memes = [
  "https://imgur.com/EX7tpjP.png", 
  "https://imgur.com/yz0NRJV.png",
  "https://imgur.com/2PtIWsf.png",
  "https://imgur.com/mmgDWPr.gif",
  "https://imgur.com/ymkfkQz.png",
  "https://imgur.com/KRq4jRA.png",
  "https://imgur.com/ZXsRunf.png",
  "https://imgur.com/0eAgprG.png",
  "https://imgur.com/9sL2vvT.png",
];

function App() {
  return (
    <div className="App">
      <header>
        <h1>Iconic Spongebob Memes</h1>
        <h3>by Alexis Ayuso</h3>
      </header>

      <main>
        <div className="meme-grid">
          {memes.map((url, index) => (
            <div className="meme-card" key={index}>
              <img src={url} alt={`Spongebob Meme ${index + 1}`} />
            </div>
          ))}
        </div>
      </main>
      <footer>
        <p>Made with ❤️ by a SpongeBob fan</p>
      </footer>
    </div>
  );
}

export default App;
