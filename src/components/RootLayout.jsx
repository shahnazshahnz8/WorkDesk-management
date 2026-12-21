import React, { useEffect } from 'react'
import Grid from '@mui/material/Grid';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar'
import {  useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const RootLayout = () => {
  let data =useSelector(state=>state.controleRoute.value)

  let navigate=useNavigate()
  

  useEffect(()=>{
    if(data==null){
      navigate('/login')
    }

  },[])
  return (
    <Grid container spacing={2}>
        <Grid size={2}>
          <Sidebar/>
        </Grid>
        <Grid size={10}>
          <Outlet/>
        </Grid>
       
      </Grid>
  )
}

export default RootLayout