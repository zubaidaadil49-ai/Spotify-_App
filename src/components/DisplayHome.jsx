import React from 'react'
import Navbar from './Navbar'
import { albumsData } from  '../assets/assets'
import { songsData } from '../assets/assets'
import AlbumItem from './AlbumItem'
import SongItem from './SongItem'

const DisplayHome = () => {
  return (
    <>
      <Navbar/>
      <div className="mb-4">
        <h2 className="my-5 font-bold text-2xl">Featured Charts</h2>
        <div className="flex overflow-auto scroll-auto">
      {
        albumsData.map((item , index)=>(
        <AlbumItem key={index} 
        name={item.name}
       desc ={item.desc}
       id={item.id}
        image={item.image}
        />))
      }
      </div>
      </div>
       <div className="mb-4">
        <h2 className="my-5 font-bold text-2xl">Today's biggest hits</h2>
        <div className="flex overflow-auto scroll-auto">
     {
     songsData.map((item , index)=>
       <SongItem key={index}
       name={item.name}
       desc={item.desc}
       image={item.image}
       id={item.id}
       />)
     }
      </div>
      </div>
    </>
  )
}

export default DisplayHome
