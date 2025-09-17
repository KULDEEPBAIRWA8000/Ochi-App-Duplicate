import React from 'react'
import { motion } from "framer-motion"

function Marquee() {
  return (
    <div data-scroll data-scroll-section data-scroll-speed=".1" className='w-full bg-[#004d43] py-20 rounded-tl-3xl rounded-tr-3xl '>
      <div className="text border-t-2 border-b-2 border-zinc-400 flex whitespace-nowrap  overflow-hidden">
        <motion.h1 initial={{x:"0"}} animate={{x:"-100%"}} transition={{repeat:Infinity, ease:"linear", duration:10}} className='text-[24vw] leading-none font-["Founders_Grotesk_X_Condensed"] font-bold uppercase pt-10 -mb-[7vw] pr-20 '>We Are ochi</motion.h1>
        <motion.h1 initial={{x:"0"}} animate={{x:"-100%"}} transition={{repeat:Infinity, ease:"linear", duration:10}} className='text-[24vw] leading-none font-["Founders_Grotesk_X_Condensed"] font-bold uppercase pt-10 -mb-[7vw] pr-20'>We Are ochi</motion.h1>
      </div>
    </div>
  )
}

export default Marquee
