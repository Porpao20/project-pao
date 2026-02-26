import { useParams } from "react-router-dom";
import news from "../data/newsData";
import NewsCard from "../components/NewsCard";

// ลิงก์ภาพโลโก้ลีก
const premierLeagueLogo = "https://upload.wikimedia.org/wikipedia/commons/1/1d/Premier_League_logo_2016.svg";
const laLigaLogo = "https://upload.wikimedia.org/wikipedia/commons/5/53/La_Liga_logo.svg";

function LeagueNews() {
  const { leagueName } = useParams();

  const filteredNews = news.filter(
    (item) => item.category === leagueName
  );

  const leagueTitle =
    leagueName === "premier-league"
      ? "พรีเมียร์ลีก"
      : leagueName === "la-liga"
      ? "ลาลีกา"
      : "";

  const leagueLogo =
    leagueName === "premier-league"
      ? premierLeagueLogo
      : leagueName === "la-liga"
      ? laLigaLogo
      : "";

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold mb-10 text-center">
        <img
          src={leagueLogo}
          alt={leagueTitle}
          className="inline-block w-16 h-16 mr-4"
        />
        ข่าว{leagueTitle} ⚽
      </h1>

      {filteredNews.length === 0 ? (
        <p className="text-center text-gray-500">
          ยังไม่มีข่าวในหมวดนี้
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default LeagueNews;