import { useState } from "react";
import socials from "../config/socials.json";
import {
  programming,
  spokenLanguages,
  tools,
  likedItems
} from "../config/stuff.json";
import "./Home.css";
import ActivityCard from "../components/ActivityCard";
import animationOnClick from "../lib/animationOnClick";

export default function Home() {
  const [skillsTab, setSkillsTab] = useState("programming");

  return (
    <>
      <h2 className="cool-stroke">I'm ddededodediamante!</h2>

      <div className="content">
        <div className="info">
          <ActivityCard />

          <div id="buttonHolder" className="hidden">
            {socials.map((item, index) => (
              <a
                key={index}
                href={item.url}
                target="_blank"
                className="social-button"
              >
                <img src={item.icon} alt="A platform's icon" />
              </a>
            ))}
          </div>
        </div>

        <div className="info">
          <h2>Some things about me!</h2>
          <div className="skills-tabs">
            <button
              className={
                "tab-btn" + (skillsTab === "programming" ? " active" : "")
              }
              onClick={() => setSkillsTab("programming")}
            >
              💻 Programming
            </button>
            <button
              className={"tab-btn" + (skillsTab === "tools" ? " active" : "")}
              onClick={() => setSkillsTab("tools")}
            >
              🔧 Tools
            </button>
            <button
              className={"tab-btn" + (skillsTab === "spoken" ? " active" : "")}
              onClick={() => setSkillsTab("spoken")}
            >
              🗣️ Spoken
            </button>
            <button
              className={"tab-btn" + (skillsTab === "liked" ? " active" : "")}
              onClick={() => setSkillsTab("liked")}
            >
              💖 What I Like
            </button>
          </div>

          {skillsTab === "programming" && (
            <div className="grid-three-elements">
              {programming.used.map((item, index) => (
                <span
                  key={index}
                  className={
                    "programming-language" +
                    (programming.favorite.includes(item) ? " favorite" : "")
                  }
                >
                  <img
                    alt={item}
                    title={item}
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${item}/${item}-original.svg`}
                    onClick={(e) =>
                      animationOnClick(
                        e,
                        "rotate-" + (index % 2 === 0 ? "left" : "right"),
                        "swoosh.mp3"
                      )
                    }
                  />
                </span>
              ))}
            </div>
          )}

          {skillsTab === "tools" && (
            <div className="cool-list">
              {tools.map((tool, index) => (
                <div key={index} className="item" title={tool.name}>
                  <img
                    style={{ height: "1.5em" }}
                    src={
                      tool.name === "GitHub"
                        ? "/icons/github.svg"
                        : `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tool.icon}.svg`
                    }
                    alt={tool.name}
                  />
                  <span>{tool.name}</span>
                </div>
              ))}
            </div>
          )}

          {skillsTab === "spoken" && (
            <div className="cool-list">
              {spokenLanguages.map((lang, index) => (
                <div key={index} className="item">
                  <img
                    style={{ height: "1.5em" }}
                    src={lang.flag}
                    alt={lang.name}
                  />
                  <span>{lang.name}</span>
                  <span className="tag">{lang.level}</span>
                </div>
              ))}
            </div>
          )}

          {skillsTab === "liked" && (
            <div className="cool-list">
              {likedItems.map((item, index) => {
                const title = typeof item === "string" ? item : item.name;
                const content =
                  typeof item === "string" ? null : item.description;
                return (
                  <details key={index} className="item">
                    <summary>{title}</summary>
                    {content && <p>{content}</p>}
                  </details>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="content">
        <div className="info">
          <h2>
            <img
              src="/pictures/rotating.gif"
              height={60}
              onClick={(e) =>
                animationOnClick(e, "spin", "ddededodediamante.mp3")
              }
            />
            About Me
            <img
              src="/pictures/rotating.gif"
              height={60}
              onClick={(e) =>
                animationOnClick(e, "spin", "ddededodediamante.mp3")
              }
            />
          </h2>
          <p>
            Hey there! I'm just a guy that is a developer from Argentina 🇦🇷 that
            likes building websites, games, and Discord bots. I speak Spanish
            natively and English fluently.
          </p>
          <p>
            I enjoy time with friends and family. I'm in multiple Discord
            communities, where I like to help people with their problems or just
            chat.
          </p>
          <p>
            Outside of coding, I'm a big fan of platformers, incrementals and
            multiplayer games, they're a part of why I got into game dev in the
            first place.
          </p>
          <p>
            {`It is currently ${new Date().toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit"
            })} in my local time.`}
          </p>
        </div>
      </div>

      <div id="webring">
        <a href="https://steve0greatness.github.io/webring/sites/ddededodediamante/prev.xhtml">
          Previous
        </a>
        <a href="https://steve0greatness.github.io/webring">
          <img
            src="https://steve0greatness.github.io/webring/logo-dark-500.webp"
            height={40}
          />
        </a>
        <a href="https://steve0greatness.github.io/webring/sites/ddededodediamante/next.xhtml">
          Next
        </a>
      </div>
    </>
  );
}
