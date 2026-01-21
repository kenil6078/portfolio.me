import React from "react";
import GithubData from "../../assets/github.json";
import MacWindow from "./MacWindow";
import './github.scss'

const GitCard = ({
  data = {
    id: 1,
    image: "",
    title: "",
    description: "",
    tags: [],
    repoLink: "",
    demoLink: "",
  },
}) => {
  return (
    <div key={data.id} className="card">
      <img src={data.image} alt="" />
      <h1>{data.title}</h1>
      <p className="description">{data.description}</p>
      <div className="tags">
        {data.tags.map((tag) => (
          <p className="tag">{tag}</p>
        ))}
      </div>
      <div className="urls">
        <a href={data.repoLink}>Repository</a>
        <a href={data.demoLink}>DemoLink</a>
      </div>
    </div>
  );
};

const Github = ({windowName, setwindowState}) => {
  return (
    <MacWindow windowName={windowName} setwindowState={setwindowState}>
      <div className="cards">
        {GithubData.map((project) => {
          return <GitCard data={project} />
        })}
      </div>
    </MacWindow>
  );
};

export default Github;
