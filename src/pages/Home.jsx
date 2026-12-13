import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

const Home = () => {
  const data = useSelector(state=>(state.controleRoute.value))
  const navigate = useNavigate()
  useEffect(()=>{
    if(data===null){
      navigate("/login")
    }

  },[])
  return (
    <div className='flex h-screen justify-center items-center'>
      <Link to="/"><button className='py-5 px-15 bg-purple-300 rounded-lg'>Backt to Registation </button></Link>
    </div>
  )
}

export default Home
