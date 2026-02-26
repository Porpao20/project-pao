import { Link } from "react-router-dom";

const premierLeagueLogo = "https://assets.football-logos.cc/logos/england/700x700/english-premier-league--no-text.a4faae06.png";
const laLigaLogo = "https://www.edigitalagency.com.au/wp-content/uploads/La-Liga-logo-red-vertical-PNG-large-size.png";
const uclLogo = "https://upload.wikimedia.org/wikipedia/en/f/f5/UEFA_Champions_League.svg";
const worldCupLogo = "https://upload.wikimedia.org/wikipedia/en/thumb/1/17/2026_FIFA_World_Cup_emblem.svg/250px-2026_FIFA_World_Cup_emblem.svg.png";

function Navbar() {
    return (
        <nav className="bg-gradient-to-r from-green-600 to-green-500 shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-white">

                {/* Logo */}
                <Link
                    to="/"
                    className="text-2xl font-extrabold tracking-wide hover:text-yellow-300 transition"
                >
                    ⚽ Football News
                </Link>

                <div className="flex items-center space-x-6 font-medium">

                    {/* Premier League */}
                    <Link 
                        to="/premier-league-standings" 
                        className="flex items-center space-x-2 hover:text-yellow-300 transition"
                    >
                        <img 
                            src={premierLeagueLogo} 
                            alt="Premier League Logo" 
                            className="w-6 h-6 object-contain"
                        />
                        <span>พรีเมียร์ลีก</span>
                    </Link>

                    {/* La Liga */}
                    <Link 
                        to="/la-liga-standings" 
                        className="flex items-center space-x-2 hover:text-yellow-300 transition"
                    >
                        <img 
                            src={laLigaLogo} 
                            alt="La Liga Logo" 
                            className="w-6 h-6 object-contain"
                        />
                        <span>ลาลีกา</span>
                    </Link>

                    {/* UCL */}
                    <Link 
                        to="/ucl" 
                        className="flex items-center space-x-2 hover:text-yellow-300 transition"
                    >
                        <img 
                            src={uclLogo} 
                            alt="UCL Logo" 
                            className="w-6 h-6 object-contain"
                        />
                        <span>UCL</span>
                    </Link>

                    {/* World Cup */}
                    <Link 
                        to="/world-cup" 
                        className="flex items-center space-x-2 hover:text-yellow-300 transition"
                    >
                        <img 
                            src={worldCupLogo} 
                            alt="World Cup Logo" 
                            className="w-6 h-6 object-contain"
                        />
                        <span>World Cup</span>
                    </Link>

                    <Link
                        to="/standings"
                        className="hover:text-yellow-300 transition"
                    >
                        ตารางคะแนน
                    </Link>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;