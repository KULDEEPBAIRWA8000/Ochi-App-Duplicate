import React from 'react'
import { motion, useAnimation } from "framer-motion";
function Featured() {
    const cards = [useAnimation(), useAnimation()];

    const handleHover = (index) => {
        cards[index].start({ y: "0" })
    }

    const handleHoverEnd = (index) => {
        cards[index].start({ y: "100%" })
    }

    return (
        <>
            <div className="w-full py-20">
                <div className="w-full px-20 border-b-[1px] border-zinc-600 pb-14">
                    <h1 className='text-6xl font-["Neue_Montreal"] tracking-tight'>Featured projects</h1>
                </div>

                <div className="px-20">
                    <div className="cards w-full flex gap-10 mt-20 h-[90vh]">

                        <motion.div
                            onHoverStart={() => handleHover(0)}
                            onHoverEnd={() => handleHoverEnd(0)}
                            className="cardcontainer relative w-1/2 h-[75vh]">
                            <div className="flex items-center justify-start gap-3 pb-4">
                                <span className='w-3 h-3 rounded-full bg-white'></span>
                                <h1 className=' text-[18px]'>FYDE</h1>
                            </div>
                            <h1 className=" absolute flex overflow-hidden left-full -translate-x-1/2 top-1/2 -pt-10 -translate-y-1/2 leading-none  font-semibold z-10 text-8xl text-[#cdea68]">

                                {"FYDE".split('').map((item, index) =>
                                    <motion.span
                                        initial={{ y: "100%" }}
                                        animate={cards[0]}
                                        transition={{ ease: [0.22, 1, 0.36, 1], delay: index * .05 }}
                                        className=''>{item}</motion.span>
                                )}
                            </h1>
                            <div className="w-full h-full rounded-lg overflow-hidden">
                                <img className='w-full h-full' src="https://ochi.design/wp-content/uploads/2023/10/Fyde_Illustration_Crypto_2-663x551.png" alt="img" />
                            </div>
                            <div className="text flex gap-3 pt-6">
                                <div className="px-4 py-1 border-[1px] border-zinc-300 font-light cursor-pointer text-md uppercase rounded-full">AUDIT</div>
                                <div className="px-4 py-1 border-[1px] border-zinc-300 font-light cursor-pointer text-md uppercase rounded-full">COMPYWRITING</div>
                                <div className="px-4 py-1 border-[1px] border-zinc-300 font-light cursor-pointer text-md uppercase rounded-full">SALES DECK</div>
                                <div className="px-4 py-1 border-[1px] border-zinc-300 font-light cursor-pointer text-md uppercase rounded-full">SLIDES DESIGN</div>
                            </div>
                        </motion.div>


                        <motion.div
                            onHoverStart={() => handleHover(1)}
                            onHoverEnd={() => handleHoverEnd(1)}
                            className="cardcontainer relative w-1/2 h-[75vh]">
                            <div className="flex items-center justify-start gap-3 pb-4">
                                <span className='w-3 h-3 rounded-full bg-white'></span>
                                <h1 className=' text-[18px]'>VISE</h1>
                            </div>
                            <h1 className=" absolute flex overflow-hidden right-full translate-x-1/2 top-1/2 -pt-10 -translate-y-1/2 leading-none  font-semibold z-10 text-8xl text-[#cdea68] ">
                                {"VISE".split('').map((item, index) =>
                                   <motion.span
                                   initial={{ y: "100%" }}
                                   animate={cards[1]}
                                   transition={{ ease: [0.22, 1, 0.36, 1], delay: index * .05 }}
                                   className=''>{item}</motion.span>
                                )}
                            </h1>
                            <div className="w-full h-full rounded-lg overflow-hidden">
                                <img className='w-full h-full' src="https://ochi.design/wp-content/uploads/2022/09/Vise_front2-663x551.jpg" alt="" />

                            </div>
                            <div className="text flex gap-3 pt-6">
                                <div className="px-4 py-1 border-[1px] border-zinc-300 font-light cursor-pointer text-md uppercase rounded-full">AGENCY</div>
                                <div className="px-4 py-1 border-[1px] border-zinc-300 font-light cursor-pointer text-md uppercase rounded-full">COMPANY PRESENTATION</div>
                            </div>
                        </motion.div>
                    </div>


                </div>

                <div className="px-20">
                    <div className="cards w-full flex gap-10 mt-20 h-[100vh]">

                        <motion.div
                            onHoverStart={() => handleHover(0)}
                            onHoverEnd={() => handleHoverEnd(0)}
                            className="cardcontainer relative w-1/2 h-[75vh]">
                            <div className="flex items-center justify-start gap-3 pb-4">
                                <span className='w-3 h-3 rounded-full bg-white'></span>
                                <h1 className=' text-[18px]'>TRAWA</h1>
                            </div>
                            <h1 className=" absolute flex overflow-hidden left-full -translate-x-1/2 top-1/2 -pt-10 -translate-y-1/2 leading-none  font-semibold z-10 text-8xl text-[#cdea68]">

                                {"TRAWA".split('').map((item, index) =>
                                    <motion.span
                                    initial={{ y: "100%" }}
                                    animate={cards[0]}
                                    transition={{ ease: [0.22, 1, 0.36, 1], delay: index * .05 }}
                                    className=''>{item}</motion.span>
                                )}
                            </h1>
                            <div className="w-full h-full rounded-lg overflow-hidden">
                                <img className='w-full h-full' src="https://ochi.design/wp-content/uploads/2023/08/Frame-3875-663x551.jpg" alt="img" />
                            </div>
                            <div className="text flex gap-3 pt-6">
                                <div className="px-4 py-1 border-[1px] border-zinc-300 font-light cursor-pointer text-md uppercase rounded-full">BRAND IDENTITY</div>
                                <div className="px-4 py-1 border-[1px] border-zinc-300 font-light cursor-pointer text-md uppercase rounded-full">DESIGN RESEARCH</div>
                                <div className="px-4 py-1 border-[1px] border-zinc-300 font-light cursor-pointer text-md uppercase rounded-full">INVESTOR DECK</div>

                            </div>
                        </motion.div>


                        <motion.div
                            onHoverStart={() => handleHover(1)}
                            onHoverEnd={() => handleHoverEnd(1)}
                            className="cardcontainer relative w-1/2 h-[75vh]">
                            <div className="flex items-center justify-start gap-3 pb-4">
                                <span className='w-3 h-3 rounded-full bg-white'></span>
                                <h1 className=' text-[18px]'>PREMIUMBLEND</h1>
                            </div>
                            <h1 className=" absolute flex overflow-hidden right-full translate-x-1/2 top-1/2 -pt-10 -translate-y-1/2 leading-none  font-semibold z-10 text-8xl text-[#cdea68] ">
                                {"PREMIUM_BLEND".split('').map((item, index) =>
                                    <motion.span
                                    initial={{ y: "100%" }}
                                    animate={cards[1]}
                                    transition={{ ease: [0.22, 1, 0.36, 1], delay: index * .05 }}
                                    className=''>{item}</motion.span>
                                )}
                            </h1>
                            <div className="w-full h-full rounded-lg overflow-hidden">
                                <img className='w-full h-full' src="https://ochi.design/wp-content/uploads/2022/12/PB-Front-4-663x551.png" alt="" />

                            </div>
                            <div className="text flex gap-3 pt-6">
                                <div className="px-4 py-1 border-[1px] border-zinc-300 font-light cursor-pointer text-md uppercase rounded-full">BRANDED TEMPLATE</div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="button flex justify-center items-center mt-1 mb-32">
                        <button className="px-8 py-4 uppercase bg-zinc-100 rounded-full text-[#311616] font-bold mt-10 flex items-center  gap-5 font-['Neue_Montreal']">View all case studies
                            <div className="w-3 h-3 bg-zinc-900 rounded-full"></div>
                        </button>
                    </div>
                </div>

            </div>

        </>
    )
}

export default Featured
