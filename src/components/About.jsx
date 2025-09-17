import React from 'react'
import { motion } from "framer-motion";
function About() {
    return (
        <>
           <div data-scroll data-scroll-section data-scroll-speed="-.2" className="w-full">
           <div  className='w-full pt-24 pb-16 pl-20 pr-60 bg-[#cdea68] rounded-tl-3xl rounded-tr-3xl text-black'>
                <h1 className="font-['Neue_Montreal'] text-[3.6vw] leading-[4vw] tracking-tight">Ochi is a <span className='border-b-2 border-[#716d6d]'>strategic partner</span> for fast-growing tech <span className='border-b-2 border-[#716d6d]'>businesses that</span> need to raise funds, <span className='border-b-2 border-[#716d6d]'>sell products,</span> explain complex ideas, and <span className='border-b-2 border-[#716d6d]'>hire great people.</span></h1>
            </div>
            <div className="w-full border-t-[1px] border-[#5f6352] bg-[#cdea68] text-black">
                <div className="expect w-full h-[350px] pt-5  text-black flex align-center">
                    <div className="box1 w-[220vw]">What you can expect:</div>
                    <div className="box2 flex flex-col gap-8 w-[100vw]">
                        <p>We create tailored presentations to help you persuade your colleagues, clients, or investors. Whether it’s live or digital, delivered for one or a hundred people.</p>
                        <p>We believe the mix of strategy and design (with a bit of coffee) is what makes your message clear, convincing, and captivating.</p>
                    </div>
                    <div className="box3 w-[100vw] flex flex-col items-center">
                        <p className='p-8'>S:</p>
                        {["Instagram", "Behance", "Facebook", "Linkedin"].map((item, index) => (
                            <a key={index} className={`text-lg capitalize font-light cursor-pointer border-b-[1px] border-[#5f6352]`}>{item}</a>
                        ))}
                    </div>
                </div>
                <div className="w-full border-t-[1px] border-[#5f6352] pt-3 pb-12 flex ">
                    <div className="w-1/2 pl-10 ">
                        <h1 className='text-6xl font-medium'>Our approach :</h1>
                        <button className="px-8 py-4 uppercase bg-zinc-900 rounded-full text-white mt-10 flex items-center gap-5 ">Read More
                            <div className="w-2 h-2 bg-zinc-100 rounded-full"></div>
                        </button>
                    </div>
                    <div className="w-1/2 h-[70vh]">
                        <img className=' rounded-3xl h-[70vh]' src="img/asset 0.jpeg" alt="" />
                    </div>
                </div>
            </div>
           </div>
        </>
    )
}

export default About
