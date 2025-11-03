import Sidbar from "./components/Sidbar"
import Player from "./components/Player"
import Display from "./components/Display"
import { useContext } from "react"
import { PlayerContext } from "./contacts/PlayerContent"

function App() {
  const { audioRef, track } = useContext(PlayerContext)
  return (
    <div className="  lg:h-screen-[90%] md:h-screen-[60%]  bg-black">
      <div className=" flex gap-2">
        <Sidbar />
        <Display />
      </div>
      <div >
        <Player />
        <audio ref={audioRef} src={track.file} preload='auto'></audio>
      </div>
    </div>
  )
}

export default App
