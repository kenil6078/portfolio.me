import React from "react";
import { Rnd } from "react-rnd";
import "./window.scss";
const MacWindow = ({children , width, height , windowName, setwindowState}) => {
  return (
    <Rnd default={{
      width:width || "40vw",
      height:height || "40vh",
      x:300,
      y:200

    }}>
      <div className="window">
        <div className="nav">
          <div className="dots">
            <div className="dot red"
            onClick={()=>setwindowState(state=>({...state, [windowName]: false}))}></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <div className="folder">
            <img src="./mac-icon/Folder.png" alt="" />
            <div className="title">
                    <p>kenilbhuva -zsh</p>
          </div>
          </div>
          <div className="items">
            <img src="./mac-icon/Application.png" alt="" />
            <img src="./mac-icon/File.png" alt="" />
          </div>
        </div>
        <div className="main-content">
          {children}
        </div>
      </div>
    </Rnd>
  );
};

export default MacWindow;
