import React from "react";
import about2 from "../assets/about2.jpg";
const Dragos1 = () => {
  return (
    <>
      <section className=" h-170  flex justify-center items-center">
        <header className="flex w-280 h-136  justify-between ">
          <aside className=" w-158 flex flex-col gap-7">
            <h1 className="text-[43px]">I love nature, and so Hope is a<br /> design inspired by nature.</h1>
            <h1 className="text-[22px]">
             But we’ve used it to build sites for psychologists, doctors,<br /> restaurants, lawyers, personal trainers, gyms, and more.
            </h1>
            <h1 className="text-[22px]">
              It is also one of the first templates built using the new<br /> Container. This means your website will load super fast.
            </h1>
            <p className="text-[22px]">
              It took many people hundreds of hours of work, and lots <br /> of love, to make this template and tutorial possible.
            </p>
            <p className="text-[22px]">But your comments on our videos, like the one you can<br />see below, make it all worth it. Thank you so much!</p>
            
          </aside>
          <aside className=" flex flex-col items-center gap-3">
            <img src={about2} alt="" className="h-136 w-100 rounded-[5px]" />
          </aside>
        </header>
      </section>
    </>
  );
};

export default Dragos1;
