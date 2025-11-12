import React, { use, useEffect, useState } from "react";
import { HiArrowSmLeft, HiArrowSmRight } from "react-icons/hi";

export default function Category() {
  const [slide , setSlide ] = useState(0);
  const [categories, setCategory] = useState([]);

  const fetchCategory = async () => {
    const data = [
      { image: "Pizza.jpeg", path: "pizza" },
      { image: "Cakes.jpeg", path: "cakes" },
      { image: "Chinese.jpeg", path: "chinese" },
      { image: "Gulab_Jamun.jpeg", path: "gulab-jamun" },
      { image: "Biryani_2.jpeg", path: "biryani" },
      { image: "Chole_Bature.jpeg", path: "chole-Bature" },
      { image: "Dosa.jpeg", path: "dosa" },
      { image: "Ice_Creams.jpeg", path: "ice-cream" },
      { image: "Idli.jpeg", path: "idli" },
      { image: "South_Indian_4.jpeg", path: "south-indian" },
      { image: "Poori.jpeg", path: "poori" },
      { image: "Rolls.jpeg", path: "rolls" },
      { image: "Salad.jpeg", path: "salad" },
      { image: "South_Indian_4.jpeg", path: "south-indian" },
    ];
    setCategory(data);
  };

  useEffect(() => {
    fetchCategory();
  }, []);


  const nextSlide = () => {
    console.log(categories.length);
    if(categories.length - 8 == slide) return false;
    setSlide(slide + 3);
  }

  const prevSlide = () => {
    if(slide == 0) return false;
    setSlide(slide - 3);
  }


  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex my-5 items-center justify-between">
        <div className="text-[25px] font-bold">What's on your mind?</div>
        <div className="flex">
          <div className="cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2" onClick={prevSlide}>
            <HiArrowSmLeft />
          </div>
          <div className=" cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2" onClick={nextSlide}>
            <HiArrowSmRight/>
          </div>
        </div>
      </div>

      <div className="flex overflow-hidden">
        {categories.map((cat, index) => (
          <div style={{transform: `translateX(-${slide * 100}%)`}} key={index} className="w-[150px] shrink-0 duration-500">
            <img src={`/images/${cat.image}`} alt={cat.path} />
          </div>
        ))}
      </div>
      <hr className="my-6 border-[1px]"/>
    </div>
  );
}
