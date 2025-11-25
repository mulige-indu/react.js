import React from "react";
import home5 from "../assets/home5.jpg";
const Dragos = () => {
  return (
    <>
      <section className=" h-223 flex justify-center items-center">
        <header className="flex w-280 h-173 justify-between ">
          <aside className=" flex flex-col items-center gap-3">
            <img src={home5} alt="" className="h-136 w-100 rounded-[5px]" />
            <h1 className="text-[31px]">Dragos Andrei Atudorei</h1>
            <p className="w-60 flex flex-col items-center text-[18px]">
             <h1> WordPress Content Creator </h1>
             <h1> Certified Web Designer </h1> 
             <h1> Incurable Perfectionist</h1>
            </p>
          </aside>
          <aside className=" w-158 flex flex-col gap-7">
            <h6>WELCOME!</h6>
            <h1 className="text-[38px]">My name is Andrei and I am <br /> the creator of this template.</h1>
            <h1 className="text-[22px]">
              I gave it my all to make this the best design to start from. <br /> I
              named it Hope, in honor of my client who inspired me <br /> to make it –
              her middle name is Hope.
            </h1>
            <h1 className="text-[22px]">
              For the first section at the top of the page, I recommend <br /> writing
              something that will pique the interest of your <br /> target audience.
              Make them curious to read more!
            </h1>
            <p className="text-[22px]">
              These middle sections are the perfect place to introduce <br /> yourself,
              and to perhaps start introducing your services.
            </p>
            <p className="text-[22px]">The last section below is great for a call to action.</p>
            <div className="flex gap-6  ">
              <button className="border h-14 w-52 bg-[#137547] text-white text-xl rounded-[7px]">See My Services</button>
              <button className="border-2 h-14 w-52 text-xl rounded-[7px] hover:bg-[#137547] hover:text-white">More About Me</button>
            </div>
          </aside>
        </header>
      </section>
    </>
  );
};

export default Dragos;
