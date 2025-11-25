import logo from "./assets/logo.svg"
import { CiSearch } from "react-icons/ci";
import { FaMastodon } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";
import { FaChevronDown } from "react-icons/fa";
import { IoSunnyOutline } from "react-icons/io5";
import { IoLanguage } from "react-icons/io5";
import { Fragment } from "react";
let RollUp=()=>{
  let links=["guide","repl","chat","opencollective","|",<IoLanguage />,<FaChevronDown />,"|",<IoSunnyOutline />,"|",<IoLogoGithub />,<FaMastodon />]
  return<>
    <nav className='flex h-[65px] justify=between bg-[#efefef] ' >
      <aside className='h-full w-[9%] gap-x-2 border-1 border-red-200 flex h-full items-center px-[20px]'>
        <img src={logo} alt="" className='h-[10px] w-[10px] flex'/>
        <h1>Rollup</h1>
      </aside>
      <aside className='flex h-full w-[53%] gap-x-2 border-1 border-red-200 justify-start items-center '>
        <CiSearch />
        <div>search</div>
        <button>Ctrl K</button>
      </aside>
      <aside className='flex  justify-end border-1 border-red-200 '>
        <ul className='flex h-full justify-end items-center'>
                {
                    links.map((ele,index)=>{
                        return <Fragment key={index}>
                            <li className='px-3 py-2 rounded-[6px] font-normal hover:bg-pink-200'>{ele}</li>
                        </Fragment>
                    })
                }
        </ul>
        {/* <div>guide</div>
        <div>repl</div>
        <div>chat</div>
        <div>opencollective</div>
        <div>|</div>
        <div className='flex'><IoLanguage /><FaChevronDown /></div>
        <div>|</div>
        <button><IoSunnyOutline /></button>
        <div>|</div>
        <IoLogoGithub />
        <FaMastodon /> */}
      </aside>
    </nav>
  </>
}
export default RollUp