import React, { useEffect, useState } from "react";
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import Markdown from "react-markdown";
import MacWindow from "./MacWindow";
import './note.scss';

const Note = ({windowName, setwindowState}) => {
  const [markdown, setmarkdown] = useState(null);

  useEffect(() => {
    fetch("/note.txt")
      .then((res) => res.text())
      .then((text) => setmarkdown(text));
  }, []);

  return <MacWindow windowName={windowName} setwindowState={setwindowState}>
          <div className="note-window">
                    {markdown ? <SyntaxHighlighter language="typescript" style={atelierDuneDark}>{markdown}</SyntaxHighlighter> : <p>Loading...</p>}
          </div>
  </MacWindow>;
};

export default Note;
