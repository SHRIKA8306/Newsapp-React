import React, { useEffect, useState } from 'react'
import { Badge } from 'react-bootstrap'
import NewsList from './NewsList';

const News = ({categories}) => {
    const[articles,setArticles]=useState([]);
    useEffect(()=>{
        let url=`https://newsapi.org/v2/top-headlines?country=us&category=${categories}&apiKey=${process.env.REACT_APP_API_KEY}`;
        fetch(url) //js to request url,url request,then it will response
        .then(response=>response.json()) //to convert the data from url to json format
        .then(data=>setArticles(data.articles)) //fetched datas stored in setArticles
        .then(err=>console.error("Error in Fetching:",err)) //this is used when error occures in fetching the data
    },[categories])
return (
    <div>
      <h3 className='text-center mt-3'>What’s New <Badge bg='success' className='p-2'>News</Badge> </h3>
      {/* Map function to pass all my data in an array,we use map for multiple datas*/}
      {/* new is to store these values */}
      {articles.map((news ,index)=>{
        return <NewsList key={index}
            title={news.title}
            description={news.description}
            src={news.urlToImage}
            url={news.url}
        />
      }
      )}
    </div>
  )
}

export default News
