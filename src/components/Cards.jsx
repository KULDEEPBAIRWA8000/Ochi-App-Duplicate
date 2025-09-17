import React from 'react'

function Cards() {
  return (
  <>
  <div className="w-full h-screen bg-zinc-100 flex px-10 items-center gap-6">
    <div className="cardcontainer w-1/2 h-[55vh]">
        <div className="card relative w-full rounded-xl h-full flex justify-center items-center  bg-[#004D43]">
            <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
            <button className="px-5 absolute py-1 rounded-full border-2 left-9 bottom-9 ">&copy; 2023-2024</button>
        </div>
    </div>
    <div className="cardcontainer w-1/2 h-[55vh] flex gap-5">
    <div className="card relative w-1/2 h-full rounded-xl  bg-[#212121]  flex justify-center items-center">
        <img className='w-40' src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
        <button className="px-5 absolute py-1 rounded-full border-2 left-5 bottom-9 ">RATIONG 5.0 ON CLUTCH </button>
    </div>
    <div className="card relative w-1/2 h-full rounded-xl  bg-[#212121]  flex justify-center items-center">
        <img className="w-32" src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt=""  />
        <button className="px-5 absolute py-1 rounded-full border-2 left-5 bottom-10 ">Business Bootcamp Alumni</button>
    </div>
    </div>
  </div>
  
  
  </>
  )
}

export default Cards
