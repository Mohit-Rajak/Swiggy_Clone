import React, { useEffect, useState } from "react";
import { HiArrowSmLeft, HiArrowSmRight } from "react-icons/hi";
import Card from "./Card";
import "../index.css";

const TopRest = () => {
  const [data, setData] = useState([]);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    TopRestaurant();
  }, []);

  const TopRestaurant = async () => {
   const data = [
      {
        image: "2b4f62d606d1b2bfba9ba9e5386fabb7.jpeg",
        offer: "Items at ₹179",
        title: "Pizza Hut",
        rating: 4.2,
        minTime: 30,
        maxTime: 40,
        name: "Pizzas",
        place: "New plasiya",
      },
      {
        image: "75d0b3ebeb56fe2484c944e94cac7a8d.jpeg",
        offer: "₹50 OFF ABOVE ₹199",
        title: "Janta Sweet Home",
        rating: 4.5,
        minTime: 35,
        maxTime: 40,
        name: "Sweets, South Indian",
        place: "Sudama Nagar",
      },
      {
        image: "cef5bf4cc31dc3c46a1e1b027c5627e4.jpeg",
        offer: "₹85 OFF ABOVE ₹149",
        title: "Parihaar Bhojnalay",
        rating: 4.3,
        minTime: 35,
        maxTime: 40,
        name: "North Indian, Thalis",
        place: "Rajbhada",
      },
      {
        image: "eillc7d7hbrzcuussus5.jpeg",
        offer: "₹70 OFF ABOVE ₹149",
        title: "Kwality Walls Frozen",
        rating: 4.5,
        minTime: 25,
        maxTime: 25,
        name: "Desserts, Ice Cream",
        place: "Chappan",
      },
      {
        image: "6e04be27387483a7c00444f8e8241108.jpeg",
        offer: "₹1-5 OFF ABOVE ₹179",
        title: "The Good Bowl",
        rating: 4.4,
        minTime: 30,
        maxTime: 35,
        name: "Biryani, North Indian",
        place: "Sudama Nagar",
      },
      {
        image: "pexels-suju-1132558.jpg",
        offer: "₹80 OFF ABOVE ₹249",
        title: "Stabary Blues",
        rating: 4.4,
        minTime: 30,
        maxTime: 40,
        name: "Street, Mumbai",
        place: "Sudama Nagar",
      },
      {
        image: "pexels-ash-craig-122861-376464.jpg",
        offer: "Free Burger with ₹299 Order",
        title: "The Burger Club",
        rating: 4.1,
        minTime: 25,
        maxTime: 35,
        name: "Burgers, Fast Food",
        place: "Vijay Nagar",
      },
      {
        image: "w7ndo1dkkk6kf4qfz2p1.jpeg",
        offer: "₹100 OFF ABOVE ₹499",
        title: "NIC Ice Creams",
        rating: 4.7,
        minTime: 25,
        maxTime: 30,
        name: "Desserts, Ice Cream",
        place: "Bawarkhua",
      },
      {
        image: "f1bc9ddf53de574cdc35ab2f717df234.jpeg",
        offer: "Items at ₹109",
        title: "Dosh Center",
        rating: 4.0,
        minTime: 35,
        maxTime: 40,
        name: "South Indian",
        place: "Chopsani Housing Board",
      },
      {
        image: "919cb3be0e7406f86f6741ebe7c30128.jpeg",
        offer: "₹125 OFF ABOVE ₹349",
        title: "Lunch Box - Meals and Thalis",
        rating: 4.3,
        minTime: 30,
        maxTime: 35,
        name: "Biryani, North Indian",
        place: "Vijay Nagar",
      },
      {
        image: "535fc9f9c135f7982317bbb6a64a1ffc.jpeg",
        offer: "₹70 OFF ABOVE ₹249",
        title: "McDonald's",
        rating: 4.4,
        minTime: 30,
        maxTime: 35,
        name: "American",
        place: "Teen Imli",
      },
      {
        image: "2a41aa363a8ae1e98a4cce95c2d0c589.jpeg",
        offer: "₹100 OFF ABOVE ₹449",
        title: "Kajal's Cake",
        rating: 4.5,
        minTime: 35,
        maxTime: 40,
        name: "Cake",
        place: "Chopsani Housing Board",
      },
    ];

    setData(data);
  };

  const nextMenu = () => {
    console.log(data.length);
   if(data.length - 4 == slide) return false;
    setSlide(slide + 4);
  };

  const prevMenu = () => {
    if (slide > 0) {
      setSlide(slide - 4);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto relative">
      <div className="flex my-5 items-center justify-between">
        <div className="text-[25px] font-bold">
          Top restaurant chains in Indore
        </div>

        <div className="flex">
          <div
            className="cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 relative z-10 hover:bg-gray-300"
            onClick={prevMenu}
          >
            <HiArrowSmLeft />
          </div>

          <div
            className="cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 relative z-10 hover:bg-gray-300"
            onClick={nextMenu}
          >
            <HiArrowSmRight />
          </div>
        </div>
      </div>

      <div className="overflow-hidden relative">
        <div
          className="flex gap-5 transition-transform duration-500"
          style={{ transform: `translateX(-${slide * 350}px)` }} 
        >
          {data.map((d, i) => (
            <Card {...d} key={i} />
          ))}
        </div>
      </div>

      <hr className="my-6 border-[1px]" />
    </div>
  );
};

export default TopRest;
