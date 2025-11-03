// import React, { useRef , useEffect } from 'react'
// import { Route, Router, Routes, useLocation } from 'react-router-dom'
// import DisplayHome from './DisplayHome'
// import DisplayAlbum from './DisplayAlbum'
// import { albumsData } from '../assets/assets'

// const Display = () => {
//   const displayRef = useRef();
//   const location = useLocation()
//   const isAlbum = location.pathname.includes("album")
//   const albumId = isAlbum ? location.pathname.slice(-1):" ";
//   const file = albumsData[Number(albumId)].file;

//   useEffect(()=>{
//     if(isAlbum){
//       displayRef.current.style.background = file
//     }
//     else {
//       displayRef.current.style.background = "#ffffff26"
//     }
//   })

//   return (
//     <div ref={displayRef} className="w-[100%] m-2 px-6 pt-4 rounded bg-[#121212] text-white overflow-auto lg:ml-0 ">
//       <Routes>
//         <Route path="/" element={<DisplayHome/>} />
//         <Route path="/album/:id" element={<DisplayAlbum/>} />
//       </Routes>
//     </div>
//   )
// }

// export default Display


import React, { useRef, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import DisplayHome from './DisplayHome';
import DisplayAlbum from './DisplayAlbum';
import { albumsData } from '../assets/assets';

const Display = () => {
  const displayRef = useRef();
  const location = useLocation();
  const isAlbum = location.pathname.includes('album');
  const albumId = isAlbum ? location.pathname.split('/').pop() : null;
  const album = albumId && albumsData[Number(albumId)];
  const file = album ? album.file : null;

  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    setShowVideo(isAlbum && !!file);
  }, [isAlbum, file]);

  return (
    <div
      ref={displayRef}
    //   className="relative w-full m-2 px-6 pt-4 rounded text-white overflow-auto lg:ml-0 bg-[#121212] min-h-screen"
    // >
     className="relative w-full min-h-screen overflow-auto text-white">

      {/* Background video */}
      {showVideo && (
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          src={file}
          autoPlay
          loop
          muted
          playsInline
        />
      )}

      {/* Overlay to dim video if needed */}
      <div className={`relative z-10 h-full overflow-y-auto ${showVideo ? 'bg-black/40' : 'bg-[#ffffff26]'} w-full px-6 pt-4  min-h-screen`}>
        <Routes>
          <Route path="/" element={<DisplayHome />} />
          <Route path="/album/:id" element={<DisplayAlbum />} />
          <Route path="*" element={<DisplayHome />} />
        </Routes>
      </div>
    </div>
  );
};

export default Display;