import React, { Fragment } from "react";
import home2 from "../assets/home2.jpg";
import home3 from "../assets/home3.jpg";
import home4 from "../assets/home4.jpg";

const Web = () => {
  let webd = [
    {
      price:"From $199",
      img: home4,
      des: "Web Design",
      par1: "Tell them exactly what this service will do for them.",
      par2:"Focus on the direct benefits to the user, rather than just listing the features of your service. You can also address any objections you think they might have.",
      par3:"We make beautiful websites that get you leads and sales.",
      par4:"Keep your target audience in mind, and keep it simple.",
      h:"Get A Quote"
    },
    {
      price:"From $199",
      img: home3,
      des: "Graphic Design",
      par1: "Tell them exactly what this service will do for them.",
      par2:"Focus on the direct benefits to the user, rather than just listing the features of your service. You can also address any objections you think they might have.",
      par3:"We make beautiful websites that get you leads and sales.",
      par4:"Keep your target audience in mind, and keep it simple.",
      h:"Get A Quote"
    },
    {
      price:"From $199",
      img: home2,
      price: "From $199",
      des: "Content Creation",
      par1: "Tell them exactly what this service will do for them.",
      par2:"Focus on the direct benefits to the user, rather than just listing the features of your service. You can also address any objections you think they might have.",
      par3:"We make beautiful websites that get you leads and sales.",
      par4:"Keep your target audience in mind, and keep it simple.",
      h:"Get A Quote"
    },
  ];
  return (
    <>
      <section className="flex flex-col h-470  justify-center gap-25 items-center">
        {webd.map((ele, index) => {
          let {price, img, des, par1,par2,par3,par4,h } = ele;
          return (
            <Fragment key={index}>
              <main className=" w-255 flex gap-20">
                <div className=" w-223">
                  <img src={img} alt="" className="h-121 rounded-[10px] w-137" />
                </div>
               <div className="flex flex-col gap-7">
                <h1 className="text-[15px]">{price}</h1>
                 <h1 className="text-[30px]">{des}</h1>
                <p className="text-[22px]">{par1}</p>
                <p className="text-[22px]">{par2}</p>
                <p className="text-[22px]">{par3}</p>
                <p className="text-[22px]">{par4}</p>
                <button className='bg-[#137547] text-white rounded-[10px] h-13 w-50 text-[20px]'>{h}</button>
               </div>
              </main>
            </Fragment>
          );
        })}
      </section>
    </>
  );
};

export default Web;
