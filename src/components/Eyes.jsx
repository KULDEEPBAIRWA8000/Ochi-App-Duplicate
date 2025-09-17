import React, { useEffect, useRef, useState } from 'react'
import { motion } from "framer-motion";

function Eyes() {

    const [rotate,setRotate]=useState(0);

    useEffect(() => {
        window.addEventListener("mousemove", (e) => {
            let mouseX = e.clientX;
            let mouseY = e.clientY;

           let deltaX=mouseX - window.innerWidth/2; 
           let deltaY=mouseY - window.innerHeight/2; 

           var angle = Math.atan2(deltaY, deltaX) * (180/Math.PI);

           setRotate(angle-180)
        })
    }, []);


    return (
        <>
            <div className="eyes w-full h-screen overflow-hidden ">
                <div data-scroll data-scroll-speed="-.7" className=' relative w-full h-full bg-cover bg-center bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg")] '>
                    <div className=" absolute flex gap-10 top-1/2 left-1/2 -translate-y-[50%] -translate-x-[50%]">
                        <div className=" flex justify-center items-center w-[15vw] h-[15vw] rounded-full bg-zinc-100">
                            <div className=" relative w-[9vw] h-[9vw] rounded-full bg-zinc-900">
                                <h1 className='text-white relative top-14 left-12 font-medium text-[20px]'>PLAY</h1>
                                <div style={{transform:`translate(-50%, -50%) rotate(${rotate}deg)`}} className="line absolute top-1/2 left-1/2 -translate-y-[50%] -translate-x-[50%] w-full h-10">
                                    <div className="w-5 h-5 rounded-full bg-zinc-100"></div>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-center items-center w-[15vw] h-[15vw] rounded-full bg-zinc-100">
                            <div className="relative  w-[9vw] h-[9vw] rounded-full bg-zinc-900">
                            <h1 className='text-white relative top-14 left-12 font-medium text-[20px]'>PLAY</h1>
                                <div style={{transform:`translate(-50%, -50%) rotate(${rotate}deg)`}}  className="line  absolute top-1/2 left-1/2 -translate-y-[50%] -translate-x-[50%] w-full h-10">
                                    <div className="w-5 h-5 rounded-full bg-zinc-100"></div>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </>
    )
}

export default Eyes
