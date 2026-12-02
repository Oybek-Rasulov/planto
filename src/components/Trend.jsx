import { ShoppingBag } from 'lucide-react'
import React from 'react'
import plant_2 from "../assets/plant_2.png"
import plant_3 from "../assets/plant_3.png"
function Trend() {
  return (
    <section className='mt-30 px-15 py-15'>
    <h1 className="relative text-center text-white font-semibold text-[55px] py-10 px-12 leading-none tracking-normal mb-20

        before:content-[''] before:absolute before:top-0 before:right-0
        before:w-20 before:h-20 before:border-t-2 before:border-r-2 before:border-white

        after:content-[''] after:absolute after:bottom-0 after:left-0
        after:w-20 after:h-20 after:border-b-2 after:border-l-2 after:border-white">Our trendy Plants</h1>
    <div className='mx-15 h-131.5 flex py-15 items-center justify-between mt-15 relative rounded-[3.5rem] border border-white/20 bg-white/5 backdrop-blur-xl shadow-[inset_0_0_2rem_rgba(255,255,255,0.03)] p-12.5 '>
        <img src={plant_2} alt="" />
        <div className='flex items-start justify-center flex-col gap-5 text-white'>
            <h3 className='font-semibold text-[38px] leading-none tracking-normal'>For Small Decs Ai Plat</h3>
            <p className='font-semibold text-xl leading-none tracking-normal'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Autem ut voluptates ipsum praesentium veniam similique. In natus possimus minima inventore!</p>
            <h3 className='font-semibold text-[38px] leading-none tracking-normal'>Rs. 599/-</h3>
            <div className='flex items-center justify-center gap-10 '>
                <button className='w-50 mt-10 font-normal text-[28px] leading-none tracking-normal py-3 border-2 text-white rounded-xl opacity-75 hover:bg-white hover:text-black hover:opacity-100 transition-all duration-300'>Explore</button>
                <button className='flex items-center justify-center pt-8'>
                    <ShoppingBag size={45} />
                </button>
            </div>
        </div>
    </div>
    <div className='mx-15 h-131.5 flex py-15 items-center justify-between mt-25 relative rounded-[3.5rem] border border-white/20 bg-white/5 backdrop-blur-xl shadow-[inset_0_0_2rem_rgba(255,255,255,0.03)] p-12.5 '>
        <div className='flex items-start justify-center flex-col gap-5 text-white'>
            <h3 className='font-semibold text-[38px] leading-none tracking-normal'>For Fresh Decs Ai Plat</h3>
            <p className='font-semibold text-xl leading-none tracking-normal'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Autem ut voluptates ipsum praesentium veniam similique. In natus possimus minima inventore!</p>
            <h3 className='font-semibold text-[38px] leading-none tracking-normal'>Rs. 579/-</h3>
            <div className='flex items-center justify-center gap-10 '>
                <button className='w-50 mt-10 font-normal text-[28px] leading-none tracking-normal py-3 border-2 text-white rounded-xl opacity-75 hover:bg-white hover:text-black hover:opacity-100 transition-all duration-300'>Explore</button>
                <button className='flex items-center justify-center pt-8'>
                    <ShoppingBag size={45} />
                </button>
            </div>
        </div>
        <img src={plant_3} alt="" />
    </div>
    </section>
  )
}

export default Trend