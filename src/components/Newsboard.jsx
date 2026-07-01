import { useEffect } from "react";
import { useState } from "react";
import Newsitem from "./Newsitem";
import Navbar from "./Navbar";

const Newsboard = ({category}) => {
      const[articles,setArticles]=useState([]);

useEffect(() => {
    const apikey="fd0ddf59f560d922374a30875cf62a9d"
   const url = `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&country=pk&max=10&apikey=${apikey}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      setArticles(data.articles); 
    })

}, [category]); 
    return (
        <div>
        <h2 className="text-center">Latest <span className="badge bg-danger">NEWs</span></h2>
         {articles.map((news,index) =>  {
            return  <Newsitem key={index}
                       title={news.title}
                      description={news.description}
                      src={news.image}
                       url={news.url} />
         })}
        </div>
    )
}
export default Newsboard;