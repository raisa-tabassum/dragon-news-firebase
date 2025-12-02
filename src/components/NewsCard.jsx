import { FaShareAlt, FaStar, FaEye, FaRegBookmark } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {id, title, details, image_url, author, rating, total_view } = news;

  return (
    <div className="w-full bg-base-100 rounded-xl shadow-sm mt-5">
      {/* HEADER */}
      <div className="flex justify-between items-center p-4 bg-base-200">
        {/* Author */}
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-sm">{author.name}</h3>
            <p className="text-xs text-gray-500">
              {author.published_date.slice(0, 10)}
            </p>
          </div>
        </div>

        {/* Icons */}
        <div className="flex gap-3 text-xl text-gray-500">
          <FaRegBookmark className="cursor-pointer hover:text-primary" />
          <FaShareAlt className="cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* TITLE */}
      <h2 className="px-4 text-lg font-bold leading-6">{title}</h2>

      {/* IMAGE */}
      <div className="p-4">
        <img
          src={image_url}
          alt={title}
          className="w-full rounded-lg h-[260px] object-cover"
        />
      </div>

      {/* Details*/}
      <div className="text-gray-700 text-sm px-4 pb-1">
        {details.length > 200 ? (
          <>
            {details.slice(0, 200)}...
            <Link to={`/news-details/${id}`} className="text-primary font-semibold cursor-pointer hover:underline">
              Read More
            </Link>
          </>
        ) : (
          details
        )}
      </div>

      {/* FOOTER */}
      <div className="flex justify-between items-center px-4 py-3 border-t">
        {/* ⭐⭐⭐⭐⭐ Rating Stars EXACT UI */}
        <div className="flex items-center gap-2">
          {/* Stars */}
          <div className="flex text-orange-500">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={`${
                  i < rating.number ? "text-orange-500" : "text-gray-300"
                }`}
              />
            ))}
          </div>

          {/* Number */}
          <span className="font-semibold text-sm">{rating.number}</span>
        </div>

        {/* Views */}
        <div className="flex items-center gap-2 text-gray-600">
          <FaEye />
          <span className="text-sm font-semibold">{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
