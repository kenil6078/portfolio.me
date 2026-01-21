import React from "react";
import MacWindow from "./MacWindow";
import "./spotify.scss";

const Spotify = ({windowName, setwindowState}) => {
  return (
    <MacWindow windowName={windowName} setwindowState={setwindowState} width="max(30vw,30rem)" height="60vh">
      <div className="spotify-window">
        <iframe
          data-testid="embed-iframe"
          style={{borderRadius: "12px"}}
          src="https://open.spotify.com/embed/playlist/37i9dQZEVXbMWDif5SCBJq?utm_source=generator"
          width="100%"
          height="100%"
          frameBorder="0"
          allowfullscreen=""
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </div>
    </MacWindow>
  );
};

export default Spotify;
