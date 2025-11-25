import React, { Fragment } from "react";
import home2 from "../assets/home2.jpg";
import home3 from "../assets/home3.jpg";
import home4 from "../assets/home4.jpg";

const Web = () => {
  let webd = [
    {
      img: home4,
      des: "Web Design",
      par: "Focus on how you can help and benefit your user. Use simple words to avoid confusion.",
    },
    {
      img: home3,
      des: "Graphic Design",
      par: "Focus on how you can help and benefit your user. Use simple words to avoid confusion.",
    },
    {
      img: home2,
      des: "Content Creation",
      par: "Focus on how you can help and benefit your user. Use simple words to avoid confusion.",
    },
  ];
  return (
    <>
      <section className="flex  h-180 justify-center gap-8 items-center">
        {webd.map((ele, index) => {
          let { img, des, par } = ele;
          return (
            <Fragment key={index}>
              <main className="w-88 flex flex-col gap-3">
                <img src={img} alt="" className="h-120 rounded-[10px] w-100" />
                <h1 className="text-[25px]">{des}</h1>
                <p className="text-[22px]">{par}</p>
              </main>
            </Fragment>
          );
        })}
      </section>
    </>
  );
};

export default Web;
