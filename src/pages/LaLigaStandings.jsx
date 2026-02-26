import { laLiga } from "../data/standingsData";
import StandingsTable from "../components/StandingsTable";

function LaLigaStandings() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold mb-8 text-center">
        ตารางคะแนนลาลีกา 🏆
      </h1>
      <StandingsTable leagueData={laLiga} leagueName="La Liga" />
    </div>
  );
}

export default LaLigaStandings;