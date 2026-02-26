function StandingsTable({ leagueData, leagueName }) {
  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow-lg">
      {/* ชื่อลีก */}
      <h2 className={`text-2xl font-semibold text-center py-4 ${leagueName === 'Premier League' ? 'bg-green-600' : 'bg-blue-600'} text-white`}>
        {leagueName}
      </h2>
      <table className="w-full text-left border-collapse">
        <thead className={leagueName === 'Premier League' ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'}>
          <tr>
            <th className="p-4">#</th>
            <th className="p-4">ทีม</th>
            <th className="p-4">แข่ง</th>
            <th className="p-4">ชนะ</th>
            <th className="p-4">เสมอ</th>
            <th className="p-4">แพ้</th>
            <th className="p-4">คะแนน</th>
          </tr>
        </thead>
        <tbody>
          {leagueData.map((team) => (
            <tr key={team.id} className="border-b hover:bg-gray-100 transition">
              <td className="p-4 font-bold">{team.id}</td>
              <td className="p-4 flex items-center">
                <img
                  src={team.logo}
                  alt={team.team}
                  className="w-8 h-8 mr-3 object-contain"
                />
                {team.team}
              </td>
              <td className="p-4">{team.played}</td>
              <td className="p-4">{team.win}</td>
              <td className="p-4">{team.draw}</td>
              <td className="p-4">{team.loss}</td>
              <td className="p-4 font-bold">{team.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StandingsTable;