import { CiSearch } from "react-icons/ci";
import { LuJapaneseYen } from "react-icons/lu";
import { RxSwitch } from "react-icons/rx";
import { FaGithub } from "react-icons/fa";
import { SiWebtrees } from "react-icons/si";
import { Fragment } from "react";
import image from "./assets/logo.svg"
const Task = () => {
    let links = ["guide","repl","chat","opencollective"];
    let content1=[
    {
        img:"🌍",
        head:"The Web, Node …",
        details:"Rollup supports many output formats: ES modules, CommonJS, UMD, SystemJS and more. Bundle not only for the web but for many other platforms as well.",
        link:"See all formats"
    },{
        img:"🌳",
        head:"Tree-shaking",
        details:"Superior dead code elimination based on deep execution path analysis with the tool that brought tree-shaking to the JavaScript world.",
        link:"Learn about tree-shaking "
    },{
        img:"🗡️",
        head:"Code-splitting without overhead",
        details:"Split code based on different entry points and dynamic imports by just using the import mechanism of the output format instead of customer loader code.",
        link:"How to use code-splitting "
    },{
        img:"🔌",
        head:"Powerful plugins",
        details:"An easy to learn plugin API that allows you to implement powerful code injections and transformations with little code. Adopted by Vite and WMR.",
        link:"Learn how to write plugins "
    },{
        img:"🛠️",
        head:"Handles your special needs",
        details:"Rollup is not opinionated. Many configuration options and a rich plugin interface make it the ideal bundler for special build flows and higher level tooling.",
        link:"See all options "
    },{
        img:"🔖",
        head:"The bundler behind Vite",
        details:"Developing for the web? Vite pre-configures Rollup for you with sensible defaults and powerful plugins while giving you an insanely fast development server.",
        link:"Check out Vite "
    }
];
  return (
    <>
    <main>
            <nav className="flex justify-between px-[65px] pt-[10px] h-[60px] fixed w-full bg-white z-[100]">
        <aside className="flex w-[30%]">
            <div className="flex justify-center items-center gap-x-[7px] font-medium ">
            <img src={image} alt="" height={25} width={25} className="cursor-pointer"/>
            <label htmlFor="" className="cursor-pointer">Rollup</label>
        </div>
        <div className="flex items-center">
            <CiSearch className="relative left-[30px] text-[16px] "/>
            <input type="text" placeholder="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Search" className="border-1 py-1.5 w-[150px] rounded-[12px] border-none bg-[#F6F6F7] hover:outline-1 hover:outline-blue-600"/>
        </div>
        </aside>
        <aside className=" flex w-[45%]">
            <ul className=" flex justify-evenly items-center w-full text-[14px]">
                {
                    links.map((ele,index)=>{
                        return<Fragment key={index}>
                            <li className="hover:text-[#3451B2]"><a href="" >{ele}</a></li>
                        </Fragment>
                    })
                }
                <li className="text-[#E0E0E1] text-[20px]">|</li>
                <li><a href="" className="text-[20px] hover:text-[#3C3C43]"><LuJapaneseYen/></a></li>
                <li className="text-[#E0E0E1] text-[20px]">|</li>
                <li><a href="" className="text-[25px] hover:text-[#3C3C43]"><RxSwitch/></a></li>
                <li className="text-[#E0E0E1] text-[20px]">|</li>
                <li><a href="" className="text-[23px] hover:text-[#3C3C43]"><FaGithub/></a></li>
                <li><a href="" className="text-[23px] hover:text-[#3C3C43]"><SiWebtrees/></a></li>
            </ul>
        </aside>
    </nav>
    <section className="pt-[150px] flex items-center w-full pl-[12%] gap-x-[120px] ">
                <aside className=" w-[550px]">
                <h1 className="text-[#FF6033] text-[56px] font-bold">rollup.js</h1>
                <h1 className="text-[56px]/[70px] font-bold">The JavaScript module bundler</h1>
                <p className="text-[24px] text-[#67676C]">Compile small pieces of code into something larger and more complex</p><br />
                <div className="flex gap-x-[10px]">
                    <button className="text-[14px] bg-[#3A5CCC] py-[10px] px-[20px] rounded-full cursor-pointer">Get Started</button>
                    <button className="text-[14px] bg-[#E4E4E9] py-[10px] px-[20px] rounded-full cursor-pointer">View on GitHub</button>
                </div>
                </aside>
                <aside className="p-9  ">
                    <img src={image} alt="" height={500} width={280} className="cursor-pointer drop-shadow-[0_0_100px_#ff1100]" id="logo"/>
                </aside>
    </section>
    <section>
        <div className="flex mt-[70px] gap-[50px] mx-[9%] flex-wrap ">
            {
                content1.map((ele,index)=>{
                    let{img,head,details,link}=ele;
                    return<Fragment key={index} >
                    <div className=" h-[270px] w-[372px] p-4 rounded-[18px] bg-[#F6F6F7] pt-6 relative hover:outline-1 hover:outline-blue-600">
                    <span className=" p-2 rounded-[20%] bg-[#E7E8EC] text-[18px]/[12px]">{img}</span>
                    <h1 className="text-[20px]/[35px] pt-[10px]">{head}</h1>
                    <p className="text-[16px]/[35px] ">{details}</p>
                    <p className="text-[16px]/[35px] text-blue-600 cursor-pointer absolute top-[85%]">{link} &rarr;</p>
                        </div>
                    </Fragment>
                })
            }
        </div>
    </section>
    <br /><br /><br /><br /><hr className="h-[2px] bg-gray-400 border-0 my-4" /><br />
    <div>
        <p className="text-center text-[#67676C]">Released under the MIT License. <br /> Copyright © 2015-present Rollup contributors</p>
    </div><br /><br />
    </main>
    </>
  )
}

export default Task