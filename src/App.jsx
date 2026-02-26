import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import NewsDetail from "./pages/NewsDetail";
import Standings from "./pages/Standings";
import LeagueNews from "./pages/LeagueNews";
import PremierLeagueStandings from "./pages/PremierLeagueStandings";
import LaLigaStandings from "./pages/LaLigaStandings";
import UCLPage from "./pages/UCLPage";
import WorldCupPage from "./pages/WorldCupPage";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-black text-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/league/:leagueName" element={<LeagueNews />} />
            <Route path="/premier-league-standings" element={<PremierLeagueStandings />} />
            <Route path="/la-liga-standings" element={<LaLigaStandings />} />
            <Route path="/standings" element={<Standings />} />
            <Route path="/page/:pageNumber" element={<Home />} />
            <Route path="/ucl" element={<UCLPage />} />
            <Route path="/world-cup" element={<WorldCupPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;