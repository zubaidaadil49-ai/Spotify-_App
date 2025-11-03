"use client"

import { useRef, useState  , useEffect} from 'react';
import { songsData } from '../assets/assets.js';
import { createContext } from 'react';
// import { PlayerContext } from './PlayerContext';
export const PlayerContext = createContext();   

const PlayerContextProvider = (props) => {
  const audioRef = useRef();
  const seekBg = useRef();
  const seekBar = useRef();




  // Playback state compatible with existing Player.jsx usage
  const [track, setTrack] = useState(songsData[3]);
  const [PlayStatus, setPlayStatus] = useState(false);
  const [time, setTime] = useState({
    currentTime: { second: 0, minute: 0 },
    totalTime: { second: 0, minute: 0 },
  });

  // Handle time updates
  useEffect(()=>{
    setTimeout(()=>{
     audioRef.current.ontimeupdate = ()=>{
      seekBar.current.style.width = (Math.floor(audioRef.current.currentTime /audioRef.current.duration *100));
 setTime({
   currentTime: {
     second: Math.floor(audioRef.current.currentTime % 60),
     minute: Math.floor(audioRef.current.currentTime / 60),
   },
   totalTime: {
     second: Math.floor(audioRef.current.duration % 60),
     minute: Math.floor(audioRef.current.duration / 60),
   }
 })
     }
    }, 1000)
  } , [audioRef])
 

// play with id 
const playWithId = async (id) => {
  await setTrack(songsData[id]);
  await audioRef.current.play();
  setPlayStatus(true)
}
  
// for previous

const previous = async()=>{
  if(track.id > 0){
    await setTrack(songsData[track.id -1]);
    await audioRef.current.play();
    setPlayStatus(true)
  }                   
}
// for next
const next= async()=>{
  if(track.id < songsData.length - 1){
    await setTrack(songsData[track.id +1]);
    await audioRef.current.play();
    setPlayStatus(true)
  }                   
}

//seeksong 
const seekSong = async(e)=>{ 
 audioRef.current.currentTime = (e.nativeEvent.offsetX / seekBg.current.offsetWidth) * audioRef.current.duration;
}
 
  // Sync time + progress bar
  const play =()=>{
    audioRef.current.play();
    setPlayStatus(true)
  }

  const pause =()=>{
   audioRef.current.pause();
   setPlayStatus(false)
  }
  

  const contextValue  = {
    // elements
    audioRef,
    seekBar,
    seekBg,

    // state
    track,
    PlayStatus,
    time,

    // actions
    setTrack,
    setPlayStatus,
    setTime,
    play,
    pause, playWithId , previous , next , seekSong
  };

  return (
    <PlayerContext.Provider value={contextValue}>
      {props.children}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider ;
