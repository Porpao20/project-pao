import { useState } from "react";

function Standings() {
  const [activeLeague, setActiveLeague] = useState("premier");

  const premierLeagueLogo =
    "https://assets.football-logos.cc/logos/england/700x700/english-premier-league--no-text.a4faae06.png";

  const laLigaLogo =
    "https://news.22bet.com/wp-content/uploads/2019/10/la-liga-wiki-logo.png";

  const premierLeague = [
    {
      pos: 1,
      team: "Manchester City",
      logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
      played: 25,
      points: 60,
      gd: 35,
    },
    {
      pos: 2,
      team: "Arsenal",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
      played: 25,
      points: 58,
      gd: 30,
    },
    {
      pos: 3,
      team: "Liverpool",
      logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",
      played: 25,
      points: 55,
      gd: 28,
    },
    {
      pos: 4,
      team: "Chelsea",
      logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
      played: 25,
      points: 50,
      gd: 18,
    },
    {
      pos: 18,
      team: "Luton Town",
      logo: "https://upload.wikimedia.org/wikipedia/en/9/9d/Luton_Town_logo.svg",
      played: 25,
      points: 20,
      gd: -15,
    },
    {
      pos: 19,
      team: "Burnley",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/6/6d/Burnley_FC_Logo.svg/1280px-Burnley_FC_Logo.svg.png",
      played: 25,
      points: 18,
      gd: -20,
    },
    {
      pos: 20,
      team: "Sheffield United",
      logo: "https://upload.wikimedia.org/wikipedia/en/9/9c/Sheffield_United_FC_logo.svg",
      played: 25,
      points: 15,
      gd: -25,
    },
  ];

  const laLiga = [
    {
      pos: 1,
      team: "Real Madrid",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg",
      played: 25,
      points: 62,
      gd: 40,
    },
    {
      pos: 2,
      team: "Barcelona",
      logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
      played: 25,
      points: 57,
      gd: 32,
    },
    {
      pos: 3,
      team: "Atletico Madrid",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f9/Atletico_Madrid_Logo_2024.svg/250px-Atletico_Madrid_Logo_2024.svg.png",
      played: 25,
      points: 52,
      gd: 20,
    },
    {
      pos: 4,
      team: "Girona",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f7/Girona_FC_Logo.svg/1280px-Girona_FC_Logo.svg.png",
      played: 25,
      points: 49,
      gd: 15,
    },
    {
      pos: 18,
      team: "Cádiz",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/58/C%C3%A1diz_CF_logo.svg",
      played: 25,
      points: 21,
      gd: -10,
    },
    {
      pos: 19,
      team: "Granada",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d5/Logo_of_Granada_Club_de_F%C3%BAtbol.svg/960px-Logo_of_Granada_Club_de_F%C3%BAtbol.svg.png",
      played: 25,
      points: 18,
      gd: -18,
    },
    {
      pos: 20,
      team: "Almería",
      logo: "https://upload.wikimedia.org/wikipedia/en/4/4a/UD_Almeria_logo.svg",
      played: 25,
      points: 14,
      gd: -30,
    },
  ];

  const uclData = [
  { pos: 1, team: "Real Madrid", played: 6, win: 5, draw: 1, loss: 0, gf: 14, ga: 5, pts: 16 },
  { pos: 2, team: "Man City", played: 6, win: 4, draw: 2, loss: 0, gf: 12, ga: 4, pts: 14 },
  { pos: 3, team: "Bayern", played: 6, win: 4, draw: 1, loss: 1, gf: 13, ga: 6, pts: 13 },
  { pos: 4, team: "Barcelona", played: 6, win: 3, draw: 2, loss: 1, gf: 10, ga: 7, pts: 11 },
];

  const currentData =
    activeLeague === "premier" ? premierLeague : laLiga;

  const currentLogo =
    activeLeague === "premier"
      ? premierLeagueLogo
      : laLigaLogo;

  const currentTitle =
    activeLeague === "premier"
      ? "พรีเมียร์ลีก"
      : "ลาลีกา";

  const leagueColor =
    activeLeague === "premier"
      ? "bg-purple-700"
      : "bg-red-600";

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold mb-10 text-center">
        ตารางคะแนน 🏆
      </h1>

      <div className="flex justify-center mb-8 gap-4">
        <button
          onClick={() => setActiveLeague("premier")}
          className={`px-6 py-2 rounded-full font-semibold transition ${activeLeague === "premier"
            ? "bg-purple-700 text-white"
            : "bg-gray-200"
            }`}
        >
          พรีเมียร์ลีก
        </button>

        <button
          onClick={() => setActiveLeague("laliga")}
          className={`px-6 py-2 rounded-full font-semibold transition ${activeLeague === "laliga"
            ? "bg-red-600 text-white"
            : "bg-gray-200"
            }`}
        >
          ลาลีกา
        </button>
      </div>

      <div className={`${leagueColor} text-white rounded-t-2xl p-6 flex items-center justify-center gap-4`}>
        <img
          src={currentLogo}
          alt={currentTitle}
          className="h-12 w-auto object-contain bg-white px-2 py-1 rounded"
        />
        <h2 className="text-2xl font-bold">{currentTitle}</h2>
      </div>

      <div className="bg-white shadow-xl rounded-b-2xl p-6">
        <table className="w-full text-center">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3">#</th>
              <th className="p-3 text-left">ทีม</th>
              <th className="p-3">แข่ง</th>
              <th className="p-3">GD</th>
              <th className="p-3">แต้ม</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((team) => {
              let rowStyle = "";
              let borderStyle = "";

              if (team.pos <= 4) {
                rowStyle = "bg-green-50 font-semibold";
                borderStyle = "border-l-4 border-green-500";
              } else if (team.pos >= 18) {
                rowStyle = "bg-red-50";
                borderStyle = "border-l-4 border-red-500";
              }

              return (
                <tr
                  key={team.pos}
                  className={`border-b hover:bg-gray-50 transition ${rowStyle} ${borderStyle}`}
                >
                  <td className="p-3">{team.pos}</td>

                  <td className="p-3 text-left flex items-center gap-3">
                    <img
                      src={team.logo}
                      alt={team.team}
                      className="w-6 h-6 object-contain"
                    />
                    {team.team}
                  </td>

                  <td className="p-3">{team.played}</td>

                  <td
                    className={`p-3 font-semibold ${team.gd >= 0
                      ? "text-green-600"
                      : "text-red-600"
                      }`}
                  >
                    {team.gd > 0 ? `+${team.gd}` : team.gd}
                  </td>

                  <td className="p-3 font-bold">
                    {team.points}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Standings;