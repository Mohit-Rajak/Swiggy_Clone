import React, { useEffect, useRef, useState } from "react";
import Card from "./Card";
import "../index.css";
import { RiArrowLeftRightFill } from "react-icons/ri";
import { RiArrowDownWideFill } from "react-icons/ri";



const OnlineDelivery = () => {
  const [data, setData] = useState([]);
  const componentRef = useRef(null);
  const [isAtTop, setIsAtTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (componentRef.current) {
        const rect = componentRef.current.getBoundingClientRect();
        setIsAtTop(rect.top <= 0);
      }
    };

    window.addEventListener("scroll", handleScroll);
  });
  const TopRestaurant = async () => {
    const data = [
      {
        image: "6e04be27387483a7c00444f8e8241108.jpeg",
        offer: "₹1-5 OFF ABOVE ₹179",
        title: "The Good Bowl",
        rating: 4.4,
        minTime: 30,
        maxTime: 35,
        name: "Biryani, North Indian",
        place: "Sudhama Nagar",
      },
      {
        image: "w7ndo1dkkk6kf4qfz2p1.jpeg",
        offer: "₹100 OFF ABOVE ₹499",
        title: "NIC Ice Creams",
        rating: 4.7,
        minTime: 25,
        maxTime: 30,
        name: "Desserts, Ice Cream",
        place: "Vijay Nager",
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
        place: "Rajbhada",
      },
      {
        image: "535fc9f9c135f7982317bbb6a64a1ffc.jpeg",
        offer: "₹70 OFF ABOVE ₹249",
        title: "McDonald's",
        rating: 4.4,
        minTime: 30,
        maxTime: 35,
        name: "American",
        place: "C21 mall",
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
      {
        image: "2b4f62d606d1b2bfba9ba9e5386fabb7.jpeg",
        offer: "Items at ₹179",
        title: "Pizza Hut",
        rating: 4.2,
        minTime: 30,
        maxTime: 40,
        name: "Pizzas",
        place: "New Market",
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
        place: "Sarafa",
      },
      {
        image: "eillc7d7hbrzcuussus5.jpeg",
        offer: "₹70 OFF ABOVE ₹149",
        title: "Kwality Walls Frozen",
        rating: 4.5,
        minTime: 25,
        maxTime: 25,
        name: "Desserts, Ice Cream",
        place: "Mahalakhmi nager",
      },
    ];

    setData(data);
  };

  useEffect(() => {
    TopRestaurant();
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto px-2" ref={componentRef}>
      <div className="flex my-5 items-center justify-between">
        <div className="text-[25px] font-bold">
          Restaurants with online food delivery in Indore
        </div>
      </div>
      <div
        className={
          isAtTop ? "fixed top-0 z-[999999] bg-white w-full left-0" : ""
        }
      >
        <div className=" my-4 max-w-[1200px] mx-auto flex mt-4 gap-5">
          <div className="p-3 rounded-md shadow">Filter <RiArrowLeftRightFill className="inline" /></div>
          <div className="p-3 rounded-md shadow">Sort <RiArrowDownWideFill className="inline"/></div>
          <div className="p-3 rounded-md shadow">Fast Delivery</div>
           <div className="p-3 rounded-md shadow">Now on Swiggy</div>
          <div className="p-3 rounded-md shadow">Ratings 4.0+</div>
          <div className="p-3 rounded-md shadow">Pure Veg</div>
          <div className="p-3 rounded-md shadow">Offers</div>
          <div className="p-3 rounded-md shadow">Rs 300-Rs. 600</div>
          <div className="p-3 rounded-md shadow">Less than Rs.300</div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {data.map((d, i) => {
          return <Card {...d} />;
        })}
      </div>
    </div>
  );
};

export default OnlineDelivery;
