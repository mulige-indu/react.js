import React from "react";
import { Link, NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <>
    {/* npm run build */}
    {/* stack overflow */}
      <header className=" h-[60px] flex bg-gray-300 justify-end items-center gap-10 px-10">
        <div className=" bg-green-800 h-[45px] hover:bg-amber-400 hover:text-black w-[110px] flex justify-center items-center text-white rounded-[8px]">
          {/* <Link to="/createcourose">Create courose</Link> */}
          <NavLink className={({isActive})=>isActive?"text-red-900":"text-black"} to="/createcourose">Create courose</NavLink>
        </div>
        <div className=" bg-green-800 h-[45px] hover:bg-amber-400 hover:text-black w-[110px] flex justify-center items-center text-white rounded-[8px]">
          {/* <Link to="/">All Courses</Link> */}
          <NavLink className={({isActive})=>isActive?"text-red-900":"text-black"} to="/">All Courses</NavLink>
        </div>
        <div className=" bg-green-800 h-[45px] hover:bg-amber-400 hover:text-black w-[110px] flex justify-center items-center text-white rounded-[8px]">
          {/* <Link to="/mycart">Cart</Link> */}
           <NavLink className={({isActive})=>isActive?"text-red-900":"text-black"} to="/mycart">Cart</NavLink>
        </div>
      </header>
    </>
  );
};

export default NavBar;
