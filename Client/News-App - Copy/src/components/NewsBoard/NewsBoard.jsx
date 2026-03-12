import { useState,useEffect } from "react";
import NewsCard from "../NewsCard/NewsCard";
import './NewsBoard.css'

const key="7370ffc035224cb4849b1963ca28ba02"
// const keyMy="b28ced8fe6f8462286fc452cf203bbde"

const NewsBoard = ({ topic }) => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch(
      `https://newsapi.org/v2/top-headlines?country=us&category=${topic}&apiKey=${"36f83c73dc7744888628a692d7de5b86"}`
    )
      .then((response) => response.json())
      .then((data) => {
        setNews(data.articles);
        console.log(data.articles);
      });
  }, [topic]);

  return (
    <div className="News-body">
        {console.log(news.length)}
      {(news.length)
        ? news.map((articles, index) => {
            return <NewsCard key={index} articles={articles} />;
          })
        : console.log("false")}
    </div>
  );
};

export default NewsBoard;
