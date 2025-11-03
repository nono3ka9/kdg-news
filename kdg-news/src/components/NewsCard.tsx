import React from "react";

interface Props {
  article: any;
}

const NewsCard: React.FC<Props> = ({ article }) => {
  return (
    <a
      href={article.url}
      target="_blank"
      className="news-card"
      rel="noreferrer"
    >
      <img src={article.image || "/no-image.png"} alt={article.title} />
      <div className="news-text">
        <h2>{article.title}</h2>
        <p>{article.description}</p>
      </div>
    </a>
  );
};

export default NewsCard;
