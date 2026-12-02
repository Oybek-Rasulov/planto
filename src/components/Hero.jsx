import girl from "../assets/girl.png";
import stars from "../assets/stars.png";
import PlantCarousel from "./PlantCarousel";

function Hero() {
  return (
    <>
      <section className="mt-42.5 px-15 flex items-center justify-between ">
        <div>
          <h1 className="text-white font-semibold text-[118px] leading-none tracking-normal align-middle opacity-75">
            Breath Natureal{" "}
          </h1>
          <p className="font-medium text-[23px] leading-none tracking-normal align-middle text-white opacity-75 w-200">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <button className="w-50 mt-10 font-normal text-[28px] leading-none tracking-normal py-3 border-2 text-white rounded-xl opacity-75 hover:bg-white hover:text-black hover:opacity-100 transition-all duration-300">
            {" "}
            Explore
          </button>
        </div>

        <PlantCarousel />
      </section>
      <div className=" mx-15 w-100 relative rounded-[3.5rem] border border-white/20 bg-white/5 backdrop-blur-xl shadow-[inset_0_0_2rem_rgba(255,255,255,0.03)] p-12.5 ">
        <div className=" flex items-center justify-start mb-5">
          <div>
            <img src={girl} alt="girl" />
          </div>
          <div className=" ml-5 flex items-start justify-center flex-col">
            <p className="text-white opacity-75">alena Patel</p>
            <img src={stars} alt="stars" />
          </div>
        </div>
        <p className="text-white opacity-75 text-[17px] font-normal leading-[100%] tracking-normal">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit facilis
          accusantium reiciendis natus eaque ut deserunt minima necessitatibus
          distinctio voluptates!
        </p>
      </div>
    </>
  );
}

export default Hero;
