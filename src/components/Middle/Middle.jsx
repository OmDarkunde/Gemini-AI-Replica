import React, { useState } from "react";
import "./Middle.css";
import { assets } from "../../assets/assets";
import { generateContent } from "../../config/Gemini";

const Middle = ({ prompt, setPrompt, response, setResponse }) => {
  const [loading, setLoading] = useState(false);

  // Function to handle sending prompt to Gemini
  async function handleClick() {
    if (!prompt.trim()) return; // Prevent empty prompts
    setLoading(true);
    setResponse(""); // clear previous response

    try {
      const result = await generateContent(prompt);
      setResponse(result);
    } catch (error) {
      console.error("Error:", error);
      setResponse("Something went wrong. Please try again!");
    }

    setLoading(false);
  }

  return (
    <div className="main">
      {/*----------------------------------------------------------------*/}
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="User" />
      </div>

      {/*----------------------------------------------------------------*/}
      <div className="main-container">
        {!response && !loading ? (
          <>
            <div className="greet">
              <p>
                <span>Hello, OM.</span>
                <br />
                How can I help you today?
              </p>
            </div>

            <div className="cards">
              <div className="card">
                <p>Suggest beautiful places</p>
                <img src={assets.compass_icon} alt="Compass" />
              </div>

              <div className="card">
                <p>Suggest creative project ideas I can build this week</p>
                <img src={assets.bulb_icon} alt="Bulb" />
              </div>

              <div className="card">
                <p>Write a friendly message to start a new conversation</p>
                <img src={assets.message_icon} alt="Message" />
              </div>

              <div className="card">
                <p>Explain a simple JavaScript project for beginners</p>
                <img src={assets.code_icon} alt="Code" />
              </div>
            </div>
          </>
        ) : (
          <div className="response-section">
            {loading ? (
              <p className="loading">Thinking...</p>
            ) : (
              response
                .split("\n")
                .map((line, index) => (
                  <p key={index} style={{ marginBottom: "12px" }}>
                    {line.replace(/\*\*/g, "")}
                  </p>
                ))
            )}
          </div>
        )}
      </div>

      {/*----------------------------------------------------------------*/}
      <div className="main-bottom">
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter Prompt Here"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleClick()}
          />
          <div>
            <img src={assets.gallery_icon} alt="Gallery" />
            <img src={assets.mic_icon} alt="Mic" />
            <img
              src={assets.send_icon}
              alt="Send"
              onClick={handleClick}
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>

        <p className="bottom-info">
          Gemini may display inaccurate info, including about people, so
          double-check its results.
        </p>
      </div>
    </div>
  );
};

export default Middle;
