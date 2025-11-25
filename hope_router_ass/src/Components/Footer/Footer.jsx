import React, { Fragment } from "react";
import logo1 from "../assets/logo1.png"
import { Link } from "react-router";

const Footer = () => {
  let foot = ["HOME", "ABOUT", "SERVICES", "CONTACT"];
  return (
    <>
      <footer className="h-30 flex  items-center justify-around px-27">
        <main className="flex gap-6">
         <Link to="/">HOME</Link>
                       <Link to="/about">ABOUT</Link>
                        <Link to="/services">SERVICES</Link>
                        <Link to="/contact">CONTACT</Link>
        </main>
        <main className=" w-93 flex justify-center">
                        <img src={logo1} alt="" className="text-black h-15 "/>
                    </main>
                    <main >© 2025 Hope Starter Design</main>
      </footer>
    </>
  );
};

export default Footer;
