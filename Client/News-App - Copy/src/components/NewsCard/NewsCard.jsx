import image from "../../assets/image.jpg";
import './NewsCard.css'
const NewsCard = ({...articles}) => {
  // console.log(articles.articles.title,articles.articles.urlToImage,articles.articles.title)
  let title=articles.articles.title
  let des=articles.articles.description
  return (
    <>
    <div className="card" style={{width: "18rem"}}>
      <img
        src={articles.articles.urlToImage ? articles.articles.urlToImage:"https://cdn.pixabay.com/photo/2015/02/15/09/33/news-636978_1280.jpg"}
        className="card-img-top"
        alt="..."
      />
      <div className="card-body">
        <h5 className="card-title">{(title)?title.slice(0,40):"hdfvbhfdbvdbhdfvbjfdhbjhvdhjf"}</h5>
        <p className="card-text">{(des)?des.slice(0,90):"vbbvbjhvbsfhbvkhfsvbbfvjhsjvbjshvbsfkhvsfvbsfkhsbkhbsvkhbvhksfvbhksvbhkvbhksfhfvbshkfhbvhksffvsbhksfvbfhbfvbsfv sfhmv sfhbvhskvkhsvb shjv jsh vjk vjfds vkfdv df"}</p>
        <a href={articles.articles.url} className="btn btn-primary">
          Read more
        </a>
      </div>
    </div>
    </>
  );
};

export default NewsCard;
