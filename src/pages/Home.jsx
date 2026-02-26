import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import news from "../data/newsData";
import NewsCard from "../components/NewsCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCoverflow } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

function Home() {
  const navigate = useNavigate();
  const { pageNumber } = useParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("ทั้งหมด");

  const newsPerPage = 2;

  // ✅ ป้องกัน NaN
  const currentPage = pageNumber ? Math.max(1, parseInt(pageNumber)) : 1;

  const playClick = () => {
    const audio = new Audio("/sounds/click.mp3");
    audio.volume = 0.4;
    audio.play();
  };

  // 🔎 Filter หมวดหมู่
  const categoryFiltered =
    activeCategory === "ทั้งหมด"
      ? news
      : news.filter((item) => item.category === activeCategory);

  // 🔎 Filter Search
  const filteredNews = categoryFiltered.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🔢 Pagination
  const totalPages = Math.ceil(filteredNews.length / newsPerPage);
  const indexOfLast = currentPage * newsPerPage;
  const indexOfFirst = indexOfLast - newsPerPage;
  const currentNews = filteredNews.slice(indexOfFirst, indexOfLast);

  const paginate = (page) => {
    if (page < 1 || page > totalPages) return;

    if (page === 1) {
      navigate("/");
    } else {
      navigate(`/page/${page}`);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✅ ถ้าเข้าหน้าเกิน → เด้งกลับหน้าแรก
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      navigate("/");
    }
  }, [currentPage, totalPages, navigate]);

  // ✅ รีเซ็ตหน้าเมื่อค้นหา/เปลี่ยนหมวด (กัน loop)
  useEffect(() => {
    if (pageNumber) {
      navigate("/");
    }
  }, [searchTerm, activeCategory]);

  return (
    <>
      {/* HERO */}
      <div className="relative h-[400px] overflow-hidden">

        {/* Background layer */}
        <div
          className="absolute inset-0 bg-cover bg-center animate-heroMove"
          style={{
            backgroundImage:
              "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtXqXPwGQa2VWrpTiqACVG-Kc0NLR_xUbL-g&s')",
          }}
        />

        {/* Overlay + Content */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-5xl font-extrabold mb-6 text-center">
            ข่าวฟุตบอลล่าสุด ⚽
          </h1>

          <input
            type="text"
            placeholder="ค้นหาข่าว เช่น แมนยู, มาดริด..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-xl px-6 py-3 rounded-full 
      bg-white/95 text-black shadow-2xl
      focus:outline-none focus:ring-4 focus:ring-green-400"
          />
        </div>

      </div>

      {/* CATEGORY */}
      <div className="bg-black py-6 flex justify-center gap-6">
        {["ทั้งหมด", "พรีเมียร์ลีก", "ลาลีกา", "UCL", "World Cup"].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-semibold transition 
            ${activeCategory === cat
                ? "bg-green-500 text-black scale-110"
                : "bg-white/10 text-white hover:bg-green-500 hover:text-black"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* SLIDER */}
      <div className="relative bg-black py-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-white text-4xl font-extrabold mb-10">
            ⚡ FOOTBALL NEWS
          </h2>

          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
            effect="coverflow"
            centeredSlides
            slidesPerView={1.2}
            spaceBetween={40}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500 }}
            loop
          >
            {categoryFiltered.map((item) => (
              <SwiperSlide key={item.id}>
                {({ isActive }) => (
                  <div
                    onClick={() => {
                      playClick();
                      navigate(`/news/${item.id}`);
                    }}
                    className={`group relative cursor-pointer overflow-hidden rounded-3xl transition-all duration-500
                    ${isActive
                        ? "scale-110 z-20 brightness-110"
                        : "scale-90 opacity-60"
                      }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-80 object-cover transition duration-700 group-hover:scale-110 group-hover:brightness-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    <div className="absolute bottom-0 p-8 text-white z-30">
                      <h3 className="text-2xl font-bold">
                        ⚽ {item.title}
                      </h3>
                    </div>
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* NEWS GRID */}
      <div className="bg-black">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 gap-10 justify-center">
          {currentNews.length === 0 ? (
            <p className="col-span-full text-center text-gray-400 text-lg">
              ไม่พบข่าวที่ค้นหา
            </p>
          ) : (
            currentNews.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))
          )}
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 pb-16">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-green-500 text-black rounded-lg disabled:opacity-40 hover:scale-105 transition"
            >
              « ก่อนหน้า
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => paginate(i + 1)}
                className={`px-4 py-2 rounded-lg font-bold transition
                ${currentPage === i + 1
                    ? "bg-green-500 text-black scale-110"
                    : "bg-white/10 text-white hover:bg-green-500 hover:text-black"
                  }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-green-500 text-black rounded-lg disabled:opacity-40 hover:scale-105 transition"
            >
              ถัดไป »
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default Home;