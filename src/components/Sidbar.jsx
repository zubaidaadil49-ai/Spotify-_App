import React from 'react'
import { useNavigate } from 'react-router-dom';

const Sidbar = () => {
    const navigate = useNavigate();
    return (
        <div className="w-[25%] h-full flex-col gap-2 text-white hidden lg:flex">
            <div className="bg-[#121212] h-[15%] rounded flex flex-col justify-around ">
                <div onClick={()=>navigate('/')} className="flex items-center gap-3 pl-8 cursor-pointer">
                    <lord-icon
                        src="https://cdn.lordicon.com/jeuxydnh.json"
                        trigger="morph"
                        stroke="bold"
                        state="morph-mantion"
                        colors="primary:#ffffff,secondary:#ee6d66">
                    </lord-icon>
                    <p className='font-bold'>Home</p>
                </div>
                <div className="flex items-center gap-3 pl-8 cursor-pointer">
                    <lord-icon
                        src="https://cdn.lordicon.com/wjyqkiew.json"
                        trigger="hover"
                        stroke="bold"
                        colors="primary:#ffffff,secondary:#ee6d66"
                    >
                    </lord-icon>
                    <p className='font-bold'>Search</p>
                </div>
            </div>
            <div className="bg-[#121212] h-[85%] rounded">
                <div className="flex items-center p-4 justify-between">
                    <div className="flex items-center gap-3">
                        <lord-icon
                            src="https://cdn.lordicon.com/sobzmbzh.json"
                            trigger="in"
                            delay="1500"
                            stroke="bold"
                            state="in-reveal"
                            colors="primary:#ffffff,secondary:#ee6d66"
                        >
                        </lord-icon>
                        <p className="font-semibold">Your Library</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <lord-icon
                            src="https://cdn.lordicon.com/mgsvqean.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#ffffff,secondary:#ee6d66">
                        </lord-icon>
                        <lord-icon
                            src="https://cdn.lordicon.com/vjgknpfx.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#ffffff,secondary:#ee6d66"
                        >
                        </lord-icon>
                    </div>
                </div>
                <div className="p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4">
                    <h1 className="font-bold ">Create your first playlist</h1>
                    <p className="font-light">it's easy we will help you </p>
                    <button className="px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4 hover:bg-[#ee6d66] hover:rounded-md ">Create Playlist</button>
                </div>
                <div className="p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4 mt-4">
                    <h1 className="font-bold ">Let's find some podcasts to follow</h1>
                    <p className="font-light">we'll keep you update on new episodes </p>
                    <button className="px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4 hover:bg-[#ee6d66] hover:rounded-md ">Browse podcasts</button>
                </div>
            </div>
        </div>
    )
}

export default Sidbar
