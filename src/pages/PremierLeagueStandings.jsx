import { premierLeague } from "../data/standingsData";
import StandingsTable from "../components/StandingsTable";

function PremierLeagueStandings() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold mb-8 text-center">
        ตารางคะแนนพรีเมียร์ลีก 🏆
      </h1>
      <StandingsTable leagueData={premierLeague} leagueName="Premier League" />
    </div>
  );
}

export default PremierLeagueStandings;