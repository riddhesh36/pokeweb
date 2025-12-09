import React from 'react';
import {useEffect, useState, useRef} from 'react';
import Card from './component/Card';
import './App.css';
import MovieSkeleton from './component/Skeleton';
import NoresultSvg from '../src/component/Noresult.svg'
// import QuizCard from './component/QuizCard';
export default function App(){


  const [movie, setMovie] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchMovies = async (query) =>{
    if(!query) return;
    setLoading(true);
    setError("") // empty error
    try {
      const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=22c0686e`);
      if(!res.ok) throw new Error('There is some issue with the API');

      const data = await res.json();

      if(!data.Search){
        setError(data.Error)
        setMovie([]);
        return;
      }

      const movieswithdetails = await Promise.all(
        data.Search.map(async(movie) =>{
          const detailRes = await fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&apikey=22c0686e`)
          const fullData = await detailRes.json();
          return fullData;
        })
      )

      setMovie(movieswithdetails);
    } catch (error) {
      setError(error);
    }finally{
      setLoading(false);
    }
  }
  useEffect(() =>{
    fetchMovies('avengers');
  },[])

  useEffect(() =>{
    const timer = setTimeout(() =>{
      if(searchQuery.trim()){
        fetchMovies(searchQuery.trim());
      }
    }, 600)
    return () => clearTimeout(timer);
  }, [searchQuery])
  

  return(
    <div className='App'>
      <input onChange={(e) => setSearchQuery(e.target.value)} style={{padding:'20px', marginBottom:'20px'}} type='text' placeholder='Search Movie here'/>
      <button id='btnChange'
          onClick={() => fetchMovies(searchRef.current.value.trim())}
          style={{ padding: '10px 15px', marginLeft: '10px' }}
        >
          Search
        </button>
      {error && <p>{error.message}</p>}
      <div style={{display:'flex', gap:'20px', flexWrap:'wrap'}} className="main">
        {!loading && movie.length === 0 && !error && (
          <div style={{ textAlign: 'center', width: '100%' }}>
          <img src={NoresultSvg} alt="No results found" style={{ width: '300px', marginBottom: '10px' }} />
          <p style={{ fontSize: '18px', color: '#555' }}>No movies found. Try a different title.</p>
        </div>
        )}
        {loading ? (
          Array.from({length: 6}).map((_, i) => <MovieSkeleton key={i} />)
        ):(
          movie && movie.map((m)=>(
            <Card style={{padding:'10px', backgroundColor:'#efefef', border:'1px solid #d9d6d6', borderRadius:'10px', marginRight:'auto', marginLeft:'auto',marginTop:'50px'}} key={m.imdbID} plot={m.Plot} title={m.Title} year={m.Year} poster={m.Poster} />
        ))
      
      )}
        </div>
      
      

    
    </div>
  )





}