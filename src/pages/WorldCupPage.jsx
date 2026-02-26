import { useState, useEffect } from "react";

function WorldCupPage() {
  const [selected, setSelected] = useState(null);
  const [showBracket, setShowBracket] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowBracket(true), 2500);
  }, []);

  const isChampionPath = (team) => selected === team;

  return (
    <div className="wc-wrapper min-h-screen">

      {/* 🎬 Intro */}
      {!showBracket && (
        <div className="wc-intro">
          <h1>🌍 FIFA WORLD CUP</h1>
        </div>
      )}

      {showBracket && (
        <>
          {/* 🏟️ พื้นหลังสนาม */}

          <div className="bracket">

            {/* ซ้าย */}
            <div className="side">
              <div
                className={`team ${isChampionPath("ARG") ? "active" : ""}`}
                onClick={() => setSelected("ARG")}
              >
                🇦🇷 อาร์เจนติน่า
              </div>
              <div
                className={`team ${isChampionPath("BRA") ? "active" : ""}`}
                onClick={() => setSelected("BRA")}
              >
                🇧🇷 บราซิล
              </div>
            </div>

            {/* เส้นซ้าย */}
            <div className={`line left ${isChampionPath("ARG") ? "glow" : ""}`}></div>

            {/* กลาง */}
            <div className="center">
              <div className="final-box">
                🇦🇷 VS 🇫🇷
              </div>

              {/* 🏆 ถ้วย 3D */}
              <div className="trophy-container">
                <div className="trophy-3d">🏆</div>
              </div>

              <div className="champion">
                👑 แชมป์โลก: อาร์เจนติน่า
              </div>
            </div>

            {/* เส้นขวา */}
            <div className={`line right ${isChampionPath("FRA") ? "glow" : ""}`}></div>

            {/* ขวา */}
            <div className="side">
              <div
                className={`team ${isChampionPath("FRA") ? "active" : ""}`}
                onClick={() => setSelected("FRA")}
              >
                🇫🇷 ฝรั่งเศส
              </div>
              <div
                className={`team ${isChampionPath("JPN") ? "active" : ""}`}
                onClick={() => setSelected("JPN")}
              >
                🇯🇵 ญี่ปุ่น
              </div>
            </div>

          </div>
        </>
      )}
    </div>
  );
}

export default WorldCupPage;