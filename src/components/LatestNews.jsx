import React from "react";
import Marquee from "react-fast-marquee";
import newsData from "/public/news.json";

const LatestNews = () => {
  const breakingNews = newsData
    .filter((item) => item?.others?.is_trending || item?.others?.is_today_pick)
    .map((item) => item.title);
  return (
    <div className="flex items-center gap-5 bg-base-200 p-3">
      <p className="text-base-100 bg-secondary px-3 py-2">Breaking News</p>
      <Marquee className="flex gap-5" pauseOnHover={true} speed={60}>
        {breakingNews.map((title, index) => (
          <p className="font-semibold mx-3" key={index}>
            {title}
          </p>
        ))}
      </Marquee>
    </div>
  );
};

export default LatestNews;
