import { Fragment } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoIosArrowRoundForward } from "react-icons/io";
import img1 from "../assets/1.webp"
import img2 from "../assets/2.webp"
import img3 from "../assets/3.webp"
import img4 from "../assets/4.webp"
import img5 from "../assets/5.webp"
import img6 from "../assets/6.webp"
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";



let Greeks=()=>{
    let links=["Full Stack Live Classes","DSA: Basic To Advanced Course","Master DS & ML"];
    let boxs=[ 
        {
            img:img1,
            rank:3.5,
            para1:"Placement Taiyari With DSA ",
            bar:"Beginner to Advance",
            high:"14k+ interested Geeks",
            now:"Explore now"
        },
        {
            img:img2,
            rank:"⭐4.4",
            para1:"DSA to Development: A Complete Guide",
            bar:"Beginner to Advance",
            high:"618k+ interested Geeks",
            now:"Explore now"
        },
        {
            img:img3,
            rank:"⭐4.7",
            para1:"JAVA Backend Development - Live",
            bar:"Intermediate to Advance",
            high:"323k+ interested Geeks",
            now:"Explore now"
        },
        {
            img:img4,
            rank:"⭐4.9",
            para1:"Tech Interview 101 - From DSA to System Design for Working...",
            bar:"Beginner to Advance",
            high:"344k+ interested Geeks",
            now:"Explore now"
        },
        {
            img:img5,
            rank:"⭐4.7",
            para1:"Full Stack Development with React & Node JS - Live",
            bar:"Beginner to Advance",
            high:"379k+ interested Geeks",
            now:"Explore now"
        },
        {
            img:img6,
            rank:"⭐4.6",
            para1:"Java Programming Online Course [Complete Beginner to...",
            bar:"Beginner to Advance",
            high:"366k+ interested Geeks",
            now:"Explore now"
        }
    ]
    let must=["Jobs for you","Hire with us","Advertise with Us","Placement Training..."]
    let explore=[
        {
            co:"",
            da:"Data Structure and Algorithms"
        },
        {
            co:"",
            da:"Practice DSA"
        },
        {
            co:"",
            da:"Web Development"
        },
        {
            co:"",
            da:"AI ML & Data Science"
        },
        {
            co:"",
            da:"Python"
        },
        {
            co:"",
            da:"Machine Learning"
        },
        {
            co:"",
            da:"System Design"
        },
        {
            co:"",
            da:"DevOps"
        }
    ]
    let web=["JavaScript","HTML","CSS","REactJS","Node.js","Django","Frontend Development","Backend Development"]
    let head=["DSA","Practice Problems","C","C++","Java","Python","JavaScript","Data Science","Machine Learning","Courses","Linux","DevOps","SQL","Web Development","System Design","Aptitude","GfG Premium"]
    return<>
        <nav className=" h-[100px] fixed top-0 right-0 left-0">
            <nav className="border h-[53px] bg-white"></nav>
        <header className=" h-[45px] flex gap-4 bg-white items-center text-[14px]">
            <MdOutlineKeyboardArrowLeft className="text-3xl"/>
            {
                head.map((ele,index)=>{
                    return <Fragment key={index}>
                        <span>{ele}</span>
                    </Fragment>
                })
            }
           <div className=" text-3xl "> <MdOutlineKeyboardArrowRight /></div>
        </header>
        </nav>
        <main className="h-[515px] flex justify-center items-center flex-col bg-linear-to-t from-[180deg] via-[#e6fff8] to-[#e6fff8]"><br /><br /><br /><br /><br /><br /><br />
           <h1 className="font-semibold text-4xl"> Hello, What Do You Want To Learn?</h1> <br /><br />
            <div className="border-gray-600 border h-[70px] w-[800px] rounded-[6px] text-green-700"> <IoSearchOutline className="p-[8px] h-[60px] w-[80px] fill:green-900 float-right"/></div><br />
            <ul className='flex items-center gap-x-2'>
                {
                    links.map((ele,index)=>{
                        return <Fragment key={index}>
                            <li className='px-2  rounded-[6px] border border-gray-600 bg-white font-normal'>{ele}</li>
                        </Fragment>
                    })
                }
            </ul>
        </main>
        <section className=" h-[950px] flex flex-col justify-center items-center">
            <div className="flex w-[1030px] p-[20px] justify-between">
                <p className="font-semibold text-2xl">Courses</p>
                <button className="border rounded-[15px] w-[70px] h[30px] hover:border-green-700 hover:text-green-700">view All</button>
            </div>
            <div className="grid grid-cols-3  gap-20 gap-y-2 h-[780px] w-[1030px]">
                {
                    boxs.map((ele,index)=>{
                        let {img,rank,para1,bar,high,now}=ele
                        return <Fragment key={index}>
                            <div className="border border-green-700 h-[350px] rounded-[7px]">
                            <div className="rounded-t-[7px] h-[160px] w-[290px]">
                                {/* <span className=" w-[290px] rounded-[8px] p-[6px] flex justify-end">{rank}</span> */}
                                {/* <div className="w-full p-[25px]"> */}
                                    {/* <h1 className="font-bold">{para}</h1> */}
                                    {/* <p className="font-normal text-xs">{sent}</p> */}
                                {/* </div>  */}
                                <img src={img} alt=""  className="h-full rounded-t-[7px]"/>
                            </div>
                            <div className="rounded-b-[7px] h-[189px] pl-[10px] pt-[10px] pb-[20px]"> 
                                <span className="font-semibold text-lg">{para1}</span><br /><br /><br />
                                <p className="text-xs text-gray-400">{bar}</p><br />
                                <div className="flex text-xs item-center text-gray-400 h-[30px]">
                                    <p className="flex p-1 w-[90] ">{high}</p>
                                    <p className="  w-[130px] h-full flex justify-end"><button className="hover:border text-green-600 font-semibold hover:h-[25px] hover:w-[80px] hover:text-white hover:rounded-[8px] hover:bg-green-700">{now}</button></p>
                                </div>
                            </div>
                            </div>
                        </Fragment>
                    })
                }
            </div>
        </section>
        <section className=" h-[200px]  flex flex-col justify-top">
            <span className="flex item-center w-[610px]  justify-center font-semibold text-[22px]">Must Explore</span><br />
                <div className="flex item-center  h-[100px] justify-center gap-6 ">
                    {
                        must.map((ele,index)=>{
                            return<Fragment key={index}>
                                <div className=" h-[100px] w-[240px] rounded-[10px] p-3 font-semibold text-[20px] bg-[#ae84d1] text-white ">
                                    <span>{ele}</span>
                                    <div className="flex  justify-end item-end "><FaArrowRightLong /></div>
                                </div>
                            </Fragment>
                        })
                    }
                </div>
                <div>
            </div>
        </section>
        <section className="border h-[1300px]">
            <span className="flex item-center w-[100%]  px-[240px] font-semibold text-[26px]">Explore</span><br />
                <div className=" w-[100%]  flex flex-wrap gap-[40px] px-[100px] justify-center">
                    {
                        explore.map((ele,index)=>{
                            let {co,da}=ele
                            return<Fragment key={index}>
                                <div className={` h-[250px] w-[490px] flex flex-col justify-center items-center border rounded-[10px] p-2 font-semibold text-[20px] bg-${co}`}>
                                    <span className="font-semibold text-2xl">{da}</span><br />
                                    <div className="flex border p-2 rounded-4xl">
                                        <button className=" flex justify-center items-center text-center">View more</button>
                                    <IoIosArrowRoundForward className="h-8  w-8"/>
                                    </div>
                                </div>
                            </Fragment>
                        })
                    }
                </div>
                <div>
            </div>
        </section>
        <div className="flex w-[100%] px-[240px] py-[20px] justify-between">
                <p className="font-semibold text-2xl">Web Devepment</p>
                <button className="border rounded-[15px] w-[70px] h[30px] hover:border-green-700 hover:text-green-700">view All</button>
            </div>
        <section className=" h-[270px]  flex  justify-center item-center">
            
                <div className="flex item-center flex-wrap h-[100px] w-[1300px] justify-center gap-7 ">
                    {
                        web.map((ele,index)=>{
                            return<Fragment key={index}>
                                <div className=" h-[100px] w-[240px] rounded-[10px] p-3 font-semibold text-[20px] bg-[#5486BD] text-white ">
                                    <span>{ele}</span>
                                    <div className="flex  justify-end item-end "><FaArrowRightLong /></div>
                                </div>
                            </Fragment>
                        })
                    }
                </div>
                <div>
            </div>
        </section>
    </>
}
export default Greeks