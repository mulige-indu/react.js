import { useState } from "react"

let ExpandingCard=()=>{
    let [activeIndex, setActiveIndex]=useState(0);
    let handleActiveIndex=(index)=>{
        setActiveIndex(index);
    };
    let cards=[
        {
            title:"Explore the world",
            imgurl:"https://cdn.pixabay.com/photo/2024/08/31/06/24/river-9010602_1280.jpg"
        },
        {
            title:"Explore the world",
            imgurl:"https://cdn.pixabay.com/photo/2025/04/22/09/32/daisy-9549631_1280.jpg"
        },
        {
            title:"Explore the world",
            imgurl:"https://cdn.pixabay.com/photo/2023/04/05/21/09/bird-7902319_1280.jpg"
        },
        {
            title:"Explore the world",
            imgurl:"https://cdn.pixabay.com/photo/2023/09/21/14/17/italy-8266783_1280.jpg"
        },
        {
            title:"Explore the world",
            imgurl:"https://cdn.pixabay.com/photo/2022/11/05/19/56/bachalpsee-7572681_1280.jpg"
        }
    ]
    return<>
        <section className="container">
            {
                cards.map((card,index)=>{
                    let {title,imgurl}=card;
                    return<>
                        <div className={`card ${activeIndex === index ? "active" :""}`} onClick={()=>{handleActiveIndex(index)}} style={{backgroundImage:`url(${imgurl})`}}>
                            <h1 style={{opacity: activeIndex === index ? 1 : 0}}>{title}</h1>
                        </div>
                    </>
                })
            }
        </section>
    </>
}
export default ExpandingCard