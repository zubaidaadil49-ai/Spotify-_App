import React from 'react'
import { useContext } from 'react';
import { PlayerContext } from '../contacts/PlayerContent';
// import { songsData } from '../assets/assets';

const Player = () => {
  const { track, seekBg , seekBar, PlayStatus , play, pause , time  , previous , next  , seekSong} = useContext(PlayerContext);


  const handlePlayPause = () => {
    console.log('Play/Pause clicked, current status:', PlayStatus);
    if (PlayStatus) {
      pause();
    } else {
      play();
    }
  };

  // Calculate progress percentage for the progress bar
  // const calculateProgress = () => {
  //   const currentTimeInSeconds = time.currentTime.minute * 60 + time.currentTime.second;
  //   const totalTimeInSeconds = time.totalTime.minute * 60 + time.totalTime.second;

  //   if (totalTimeInSeconds === 0) return 0;
  //   return (currentTimeInSeconds / totalTimeInSeconds) * 100;
  // };

  return (
    // <div className="h-[10%] bg-black  flex justify-between items-center text-white px-4 ">
    //   <div className="hidden lg:flex items-center gap-4">
    //     <img className="w-12" src={songsData[0].image} alt="" />
    //     <div>
    //       <p>{songsData[0].name}</p>
    //       <p>{(songsData[0].desc.slice(0, 12))}</p>
    //     </div>
    //   </div>
    //   <div className="flex flex-col items-center gap-1 m-auto">
    //     <div className="flex gap-4">
    //       {/* Previous Button */}
    //       <p>
    //         <lord-icon
    //           src="https://cdn.lordicon.com/zxaptliv.json"
    //           trigger="click"
    //           stroke="bold"
    //           colors="primary:#ffffff,secondary:#ee6d66"
    //         >
    //         </lord-icon></p>
    //       <p className='hover:bg-amber-100' onClick={handlePlayPause}>
    //         <lord-icon
    //           src="https://cdn.lordicon.com/qfwgmyhc.json"
    //           trigger="click"
    //           stroke="bold"
    //           colors="primary:#ffffff,secondary:#ee6d66"

    //         >
    //         </lord-icon></p>

    //       {/* Next Button */}
    //       <lord-icon
    //         src="https://cdn.lordicon.com/jzzzcrxv.json"
    //         trigger="click"
    //         stroke="bold"
    //         colors="primary:#ffffff,secondary:#ee6d66"
    //       >
    //       </lord-icon>
    //     </div>
    //   </div>
    //   <div className="flex justify-between items-center gap-5">
    //     <p>1:06</p>
    //     <div ref={seekBg} className="w-[500px] bg-gray-300 rounded-full cursor-pointer">
    //       <hr ref={seekBar} className="h-1 border-none bg-green-800 rounded-full"></hr>
    //     </div>
    //     <p>3:20</p>
    //   </div>

    // </div>



<div className=" bg-black flex flex-col lg:flex-row justify-between items-center text-white px-4">
  {/* Song Info */}
  <div className="hidden lg:flex items-center gap-4">
    <img className="w-12" src={track.image} alt="" />
    <div className='text-sm'>
      <p className='semibold'>{track.name}</p>
      <p className='text-gray-400'>{track.desc.slice(0, 34)}</p>
    </div>
  </div>

   {/* Center area: controls with seek bar positioned underneath */}
   <div className=" w-full lg:w-auto flex flex-col  items-center justify-center relative">
     <div className="z-20 bg-black p-2 rounded-full">
      <div className="flex gap-4 items-center justify-center">
         {/* Previous Button */}
         <div onClick={previous}> 
                      <lord-icon
            src="https://cdn.lordicon.com/zxaptliv.json"
            stroke="bold"
            colors="primary:#ffffff,secondary:#ee6d66"
          ></lord-icon>
        </div>

        {/* Play/Pause Button */}
       <div  onClick={handlePlayPause}>
           <lord-icon
            src="https://cdn.lordicon.com/qfwgmyhc.json"
            trigger="click"
            stroke="bold"
            colors="primary:#ffffff,secondary:#ee6d66"
          ></lord-icon>
        </div>

        {/* Next Button */}
        <div onClick={next} >
          <lord-icon
            src="https://cdn.lordicon.com/jzzzcrxv.json"
            trigger="click"
            stroke="bold"
            colors="primary:#ffffff,secondary:#ee6d66"
          ></lord-icon>
        </div>
      </div>
    </div>

    {/* Absolute seek bar behind icons */}
    <div className="flex justify-between items-center ">
    <div className=" w-full min-w-[500px] mt-2 px-2  pointer-events-none z-10">
      <div className=" rounded-full cursor-pointer py-1 px-2 pointer-events-auto">
        <div ref={seekBg} onClick={seekSong} className="bg-gray-300 rounded-full w-full">
          <div className="flex items-center justify-between">
            <p className="text-xs ml-2 text-black">{time.currentTime.minute}:{time.currentTime.second}</p>
            <hr ref={seekBar} className="h-1 border-none bg-green-800 rounded-full flex-1 mx-4" />
            <p className="text-xs mr-2 text-black">{time.totalTime.minute}:{time.totalTime.second}</p>
          </div>
        </div>
      </div>
    </div>
    </div>
  </div>
</div> 
    

  )
}




export default Player
