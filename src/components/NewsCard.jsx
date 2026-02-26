import { Link } from "react-router-dom";

function NewsCard({ item }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition duration-300">
      
      {/* รูปภาพ */}
      <div className="relative">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-56 object-cover"
        />
        <span className="absolute top-3 left-3 bg-green-600 text-white text-xs px-3 py-1 rounded-full">
          {item.category}
        </span>
      </div>

      {/* เนื้อหา */}
      <div className="p-5">
        <h2 className="text-xl font-bold mb-2">
          {item.title}
        </h2>

        <div className="flex items-center gap-3 mt-3">
          <Link
            to={`/news/${item.id}`}
            className="text-green-600 font-semibold hover:text-green-800"
          >
            อ่านเพิ่มเติม →
          </Link>

          {item.videoUrl && (
            <a
              href={item.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-red-600 text-white rounded-lg 
                         hover:bg-red-700 transition duration-300 text-sm font-semibold"
            >
              ▶ ดูคลิป
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default NewsCard;