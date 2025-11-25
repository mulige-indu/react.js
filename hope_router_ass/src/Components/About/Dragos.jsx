import React from "react";
import home5 from "../assets/home5.jpg";
const Dragos = () => {
  return (
    <>
      <section className=" h-179  flex justify-center items-center">
        <header className="flex w-280 h-136  justify-between ">
          <aside className=" flex flex-col items-center gap-3">
            <img src={home5} alt="" className="h-136 w-100 rounded-[5px]" />
          </aside>
          <aside className=" w-158 flex flex-col gap-7">
            <h1 className="text-[43px]">I made this design specifically <br /> for our step by step tutorial.</h1>
            <h1 className="text-[22px]">
             It allows me to show you how easy it can be to make an <br /> amazing website – by simply following along with me.
            </h1>
            <h1 className="text-[22px]">
              We’ve made the design super easy to adapt to any <br /> industry, so you can use it to build any type of website.
            </h1>
            <p className="text-[22px]">
              It is also super easy to update. For example, you can <br /> change the colors and fonts sitewide with a single click.
            </p>
            <p className="text-[22px]">This way you can try different designs fast – and build <br /> an amazing website in hours, instead of months.</p>
            
          </aside>
        </header>
      </section>
    </>
  );
};

export default Dragos;
