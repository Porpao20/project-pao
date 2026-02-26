import { useParams } from "react-router-dom";
import news from "../data/newsData";

function NewsDetail() {
  const { id } = useParams();
  const article = news.find((item) => item.id === parseInt(id));

  if (!article) return <div className="p-6">ไม่พบข่าว</div>;

  return (
    <div className="container mx-auto p-6">
      <img src={article.image} className="w-full h-96 object-cover rounded-xl" />
      <h1 className="text-3xl font-bold mt-4">{article.title}</h1>
      <p className="text-gray-600 mt-2">{article.category}</p>
      <p className="mt-4">{article.content}</p>
    </div>
  );
}

export default NewsDetail;