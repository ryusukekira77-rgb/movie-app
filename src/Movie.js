import React, { use, useEffect, useState } from 'react'
import './Movie.css'
import { useNavigate } from 'react-router-dom'


function Movie() {
  const [user, setUser] = useState([])
  const [err, setErr] = useState()
  const [loading,setLoading]=useState(true)
  const [searchData,setSearchData]=useState("")
  const navigate=useNavigate()

  useEffect(() => {
    const fetchData = async() => {
     const key="1e813dba6f77674d7e3604038542475c";
      try {
        const url = searchData !== ""
  ? `https://api.themoviedb.org/3/search/movie?api_key=${key}&query=${searchData}`
  : `https://api.themoviedb.org/3/discover/movie?api_key=${key}&with_origin_country=IN`;

let response = await fetch(url);
       
       
       
        let data = await response.json();
        setUser(data.results);
        setLoading(false)
        console.log(data.results)
      }
      catch (err) {
        setErr(err.message)
      }

    }
    fetchData()
  }, [searchData])

  

  if(loading) return<h2>Loading Movie...</h2>
  if(err) return <h2>(Error):{err}</h2>
  

  return (
    <div>
      <nav className='navbar'>
        <div className='logo'>Gulshan<span>Flix</span></div>

        <input type='text' value={searchData} onChange={(e) => setSearchData(e.target.value)} placeholder='Search movies...'/>
      </nav>

       <div className='movie-container'>
        {
          user.map(function(obj){
            return(
              <div className='movie-card' onClick={()=>navigate(`/movie/${obj.id}`)}>
              <img src={"https://image.tmdb.org/t/p/w500"+obj.poster_path}/>

              <div className='movie-info'>
                  <h3>{obj.title}</h3>
                  <p>
                    <span>{obj.release_date}</span>
                    <span className='rating'>⭐{obj.vote_average?.toFixed(1)}</span>
                  </p>
                </div>

              </div>

              
            )
          })
        }
       </div>


    </div>
  )
}

export default Movie
