import React from "react";
import "./Middle.css";
import { assets } from "../../assets/assets";



import { generateContent } from "../../config/Gemini";

async function handleClick() {
  const result = await generateContent("Explain AI in one sentence");
  console.log(result);
}


const Middle = () => {
  return (
    <div className="main">
      {/*----------------------------------------------------------------*/}
      {/* Navigation */}
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="User" />
      </div>
      {/*----------------------------------------------------------------*/}

      {/* Greeting */}
      <div className="main-container">
        <div className="greet">
          <p>
            <span>Hello, OM.</span>
            <br />
            How can I Help You Today
          </p>
        </div>
      </div>
      {/*----------------------------------------------------------------*/}

      {/* Cards Grid */}
      <div className="main-container">
        <div className="cards">
          {/* 1 ----------------------------------------------------------------*/}
          <div className="card">
            <p>Suggest beautiful place</p>
            <img src={assets.compass_icon} alt="Compass" />
          </div>

          {/* 2 ----------------------------------------------------------------*/}
          <div className="card">
            <p>Suggest creative project ideas I can build this week</p>
            <img src={assets.bulb_icon} alt="Bulb" />
          </div>

          {/* 3 ----------------------------------------------------------------*/}
          <div className="card">
            <p>Write a friendly message to start a new conversation</p>
            <img src={assets.message_icon} alt="Message" />
          </div>

          {/* 4 ----------------------------------------------------------------*/}
          <div className="card">
            <p>Explain a simple JavaScript project for beginners</p>
            <img src={assets.code_icon} alt="Code" />
          </div>
        </div>


         {/*----------------------------------------------------------------*/}
            <div className="main-bottom">
                <div className="search-box">
                    <input type="text" placeholder="Enter Prompt Here" />
                    <div>
                        <img src={assets.gallery_icon} alt="" />
                        <img src={assets.mic_icon} alt="" />
                        <img src={assets.send_icon} alt="" />
                    </div>
                </div>
                <p className="bottom-info">
                    Gemini may display inaccurate info , includong about people so double cheal it's result
                </p>

            </div>


      </div>
     
    </div>
  );
};

// export default Middle;
