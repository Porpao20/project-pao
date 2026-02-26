function UCLPage() {
  const standings = [
    { team: "Real Madrid", played: 6, win: 5, draw: 0, lose: 1, points: 15 },
    { team: "Bayern Munich", played: 6, win: 4, draw: 1, lose: 1, points: 13 },
    { team: "Arsenal", played: 6, win: 4, draw: 0, lose: 2, points: 12 },
    { team: "Inter Milan", played: 6, win: 3, draw: 2, lose: 1, points: 11 },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 text-white p-10 overflow-hidden page-enter">

      {/* 🌌 ดาวชั้นหลัง */}
      <div className="stars-layer"></div>
      <div className="stars-layer-2"></div>

      <div className="relative z-10">

        {/* 🌟 หัวข้อ + วงแหวน */}
        <div className="relative flex justify-center mb-14">
          <div className="ucl-ring"></div>
          <h1 className="text-4xl font-bold text-blue-300 drop-shadow-xl tracking-widest z-10">
            ⭐ UEFA Champions League
          </h1>
        </div>

        <div className="max-w-4xl mx-auto bg-blue-950/50 backdrop-blur-xl rounded-2xl shadow-[0_0_40px_rgba(0,100,255,0.4)] overflow-hidden border border-blue-500">

          <table className="w-full text-center">
            <thead className="bg-gradient-to-r from-blue-700 to-blue-500 text-white text-lg">
              <tr>
                <th className="p-4">ทีม</th>
                <th>แข่ง</th>
                <th>ชนะ</th>
                <th>เสมอ</th>
                <th>แพ้</th>
                <th>แต้ม</th>
              </tr>
            </thead>

            <tbody>
              {standings.map((team, index) => (
                <tr
                  key={index}
                  className={`border-t border-blue-800 transition duration-300 hover:bg-blue-800/40 ${
                    index === 0 ? "ucl-champion" : ""
                  }`}
                >
                  <td className="p-4 font-semibold">{team.team}</td>
                  <td>{team.played}</td>
                  <td>{team.win}</td>
                  <td>{team.draw}</td>
                  <td>{team.lose}</td>
                  <td className="font-bold text-blue-300">{team.points}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
}

export default UCLPage;