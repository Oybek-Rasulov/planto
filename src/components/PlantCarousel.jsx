import { useEffect, useState } from "react";
import { MobileStepper, IconButton } from "@mui/material";
import { CircleChevronRight } from "lucide-react";

const plants = [
  {
    image: "./images/plantS_1.png",
    name: "Calathea plant",
    category: "Trendy House Plant",
  },
  {
    image: "./images/plantS_2.png",
    name: "Monstera plant",
    category: "Beautiful Indoor Plant",
  },
  {
    image: "./images/plantS_3.png",
    name: "Ficus plant",
    category: "Modern House Plant",
  },
];

function PlantCarousel() {
  const [activeStep, setActiveStep] = useState(0);

  const maxSteps = plants.length;
  const currentPlant = plants[activeStep];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % maxSteps);
    }, 2000);

    return () => clearInterval(interval);
  }, [maxSteps]);

  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % maxSteps);
  };

  const handleBack = () => {
    setActiveStep((prev) => (prev - 1 + maxSteps) % maxSteps);
  };

  return (
    <div className="relative w-86.5 h-128 rounded-[3.5rem] border border-white/20 bg-white/6 backdrop-blur-md">
      {/* Plant Image */}
      <img
        src={currentPlant.image}
        alt={currentPlant.name}
        className="absolute w-200 scale-150 h-72 object-contain top-18 left-1/2 -translate-x-1/2 z-10"
      />

      {/* Content */}
      <div className="absolute bottom-14 left-12 right-6 text-white z-20 opacity-75">
        <p className="font-['Inter'] font-normal text-base text-white/70 mb-3">
          {currentPlant.category}
        </p>

        <div className="flex items-center justify-between mb-4">
          <h2 className="font-['Inter'] font-medium text-2xl leading-none">
            {currentPlant.name}
          </h2>

          <IconButton onClick={handleNext} sx={{ color: "white" }}>
            <CircleChevronRight />
          </IconButton>
        </div>

        <button className="border border-white/80 rounded-xl px-8 py-2 text-xl font-normal hover:bg-white hover:text-black transition-all duration-300">
          Buy Now
        </button>
      </div>

      {/* Slider Dots */}
      <MobileStepper
        variant="dots"
        steps={maxSteps}
        position="static"
        activeStep={activeStep}
        nextButton={
          <button onClick={handleNext} className="hidden">
            Next
          </button>
        }
        backButton={
          <button onClick={handleBack} className="hidden">
            Back
          </button>
        }
        sx={{
          position: "absolute",
          bottom: 12,
          left: "50%",
          transform: "translateX(-50%)",
          background: "transparent",
          padding: 0,
          "& .MuiMobileStepper-dot": {
            backgroundColor: "rgba(255,255,255,0.5)",
            width: 5,
            height: 5,
            margin: "0 5px",
          },
          "& .MuiMobileStepper-dotActive": {
            backgroundColor: "white",
            width: 14,
            borderRadius: 10,
          },
        }}
      />
    </div>
  );
}

export default PlantCarousel;
