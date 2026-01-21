import React from "react";
import './dock.scss'
import { github } from 'react-syntax-highlighter/dist/esm/styles/hljs';

const Dock = ({windowState, setwindowState}) => {
  return (
    <footer className="dock">
      <div className="icon home onclickable" onClick={()=>{setwindowState(state=>({...state, note:true}))}}>
        <img src="./mac-icon/Home.png" alt="" />
      </div>
      <div className="icon safari" onClick={()=>{setwindowState(state=>({...state, github:true}))}}>
        <img src="./mac-icon/Safari.png" alt="" />
      </div>
      <div className="icon safari" onClick={()=>{setwindowState(state=>({...state, spotify: true}))}}>
        <img src="./mac-icon/music.png" alt="" />
      </div>
      <div className="icon contact"
      onClick={()=>{window.open("https://www.linkedin.com/in/kenil-bhuva-21817a301","_blank")}}>
        <img src="./mac-icon/Contact.png" alt="" />
      </div>
      <div className="icon photos">
        <img src="./mac-icon/Photos.png" alt="" />
      </div>
      <div className="icon cv" onClick={()=>{setwindowState(state=>({...state, resume:true}))}}>
        <img src="./mac-icon/cv.png" alt="" />
      </div>
      <div className="icon cmd" onClick={()=>{setwindowState(state=>({...state, cli:true}))}}>
        <img src="./mac-icon/cmd.png" alt="" />
      </div>
      <div className="icon bin">
        <img src="./mac-icon/Bin.png" alt="" />
      </div>
    </footer>
  );
};

export default Dock;
