import { FaAngleRight } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";
import { FaAngleLeft } from "react-icons/fa6";
import { IoEyeOutline } from "react-icons/io5";

import women from "../assets/women.jpg"
import phone from "../assets/phone.webp"


let Discover=()=>{
    return <>
       <section className="border-1 border-gray-100 h-[2500px] w-[100%] bg-gray-200">
            <div className="h-[150px] w-[80%] mx-auto">
                <aside className="h-[70px]">
                    <ul className="flex justify-center items-center gap-9 mt-4">
                        <li>Recommended</li>
                        <li className="text-gray-300">|</li>
                        <li>Articles</li>
                        <li className="text-gray-300">|</li>
                        <li>Videos</li>
                        <li className="text-gray-300">|</li>
                        <li>Newsroom</li>
                        <li className="text-gray-300">|</li>
                        <li>Events</li>
                        <li className="text-gray-300">|</li>
                        <li>More</li>
                    </ul>
                </aside>
                <aside className="h-[70px] flex justify-between items-center">
                    <div className="flex gap-30 ">
                        <FaAngleLeft  className="text-[25px] text-gray-400"/>
                        <FaAngleRight className="text-[25px] text-gray-400"/>
                    </div>
                    <div className="flex gap-6 justify-start items-center  h-9 w-[25%] rounded-[20px] bg-white px-4">
                        <div className="text-[18px]"><CiSearch /></div>
                        <input  type="text" name="" id="" placeholder="Search in discover"/>
                    </div>
                </aside>
            </div>



        <section className=" w-[80%] mx-auto flex flex-wrap gap-5">
           <div className="h-[450px] w-[49%] flex flex-col gap-5 bg-white">
            <div className="h-[280px]"><img src={phone} alt="" /></div>
            <h1 className="text-[25px] font-[400] w-[92%] mx-auto">Watch the recap of #RunWithMi</h1>
            <p className="text-[16px] w-[92%] mx-auto">Powered by Mi Band - HRX Edition</p>
            <aside className="flex justify-between items-center w-[92%]  mx-auto">
                <div>05/29/2025</div>
                <div className="flex justify-center items-center gap-2"><IoEyeOutline /><h1>1518</h1></div>
            </aside>
           </div>
           <div className=" h-[450px] w-[49%] flex flex-col gap-5 bg-white">
                <div className="h-[280px]"><img src={women} alt="" /></div>
                <h1 className="text-[25px] font-[400] w-[92%] mx-auto">Redmi Note 14 pro+5G</h1>
                <p className="text-[16px] w-[92%] mx-auto">Introducing Redmi Note14 Pro+ 5G, a smartphone that blends advanced <br /> #AI features with cutting-edge technology.</p>
                <aside className="flex justify-between items-center w-[92%]  mx-auto">
                    <div>04/22/2025</div>
                    <div className="flex justify-center items-center gap-2"><IoEyeOutline /><h1>1527</h1></div>
                </aside>
           </div>
           <div className="h-[400px] w-[49%] flex flex-col gap-5 bg-white">
                  <div className="h-[280px]"><img src={phone} alt="" /></div>
                  <h1 className="text-[25px] font-[400] w-[92%] mx-auto">Xiaomi India Partners with Jigra ft Alia</h1>
                  <aside className="flex justify-between items-center w-[92%]  mx-auto">
                      <div>04/14/2025</div>
                      <div className="flex justify-center items-center gap-2"><IoEyeOutline /><h1>1342</h1></div>
                  </aside>
           </div>
           <div className="h-[400px] w-[49%] flex flex-col gap-5 bg-white">
                  <div className="h-[280px]"><img src={phone} alt="" /></div>
                  <h1 className="text-[25px] font-[400] w-[92%] mx-auto">Empowering Every Voice with XiaomiCare</h1>
                  <aside className="flex justify-between items-center w-[92%]  mx-auto">
                      <div>03/07/2025</div>
                      <div className="flex justify-center items-center gap-2"><IoEyeOutline /><h1>2261</h1></div>
                  </aside>
           </div>
           <div className="h-[450px] w-[49%] flex flex-col gap-5 bg-white">
                  <div className="h-[280px]"><img src={women} alt="" /></div>
                  <h1 className="text-[25px] font-[400] w-[92%] mx-auto">Unboxing the Aqua Blue Xiaomi 14 CIVI</h1>
                  <aside className="flex justify-between items-center w-[92%]  mx-auto">
                      <div>03/06/2025</div>
                      <div className="flex justify-center items-center gap-2"><IoEyeOutline /><h1>1957</h1></div>
                  </aside>
           </div>
           <div className="h-[450px] w-[49%] flex flex-col gap-4 bg-white">
                  <div className="h-[280px]"><img src={phone} alt="" /></div>
                  <h1 className="text-[25px] font-[400] w-[92%] mx-auto">Xiaomi India's CMO, Anuj ft. BeerBiceps</h1>
                  <p className="text-[16px] w-[92%] mx-auto leading-5">In this tech-geek oriented discussion, Anuj & Ranveer delve into the latest <br /> advancements in the tech world, exploring the future of EV cars, artificial <br /> intelligence, and more</p>
                  <aside className="flex justify-between items-center w-[92%]  mx-auto">
                      <div>03/06/2025</div>
                      <div className="flex justify-center items-center gap-2"><IoEyeOutline /><h1>1415</h1></div>
                  </aside>
           </div>
           <div className="h-[400px] w-[49%] flex flex-col gap-5 bg-white">
                  <div className="h-[280px]"><img src={women} alt="" /></div>
                  <h1 className="text-[25px] font-[400] w-[92%] mx-auto">Xiaomi India Turns 10</h1>
                  <aside className="flex justify-between items-center w-[92%]  mx-auto">
                      <div>03/04/2025</div>
                      <div className="flex justify-center items-center gap-2"><IoEyeOutline /><h1>1582</h1></div>
                  </aside>
           </div>
           <div className="h-[400px] w-[49%] flex flex-col gap-5 bg-white">
                  <div className="h-[280px]"><img src={phone} alt="" /></div>
                  <h1 className="text-[25px] font-[400] w-[92%] mx-auto">Xiaomi :10 Years of Tomorrow</h1>
                  <aside className="flex justify-between items-center w-[92%]  mx-auto">
                      <div>05/29/2025</div>
                      <div className="flex justify-center items-center gap-2"><IoEyeOutline /><h1>1524</h1></div>
                  </aside>
           </div>
           <div className="h-[450px] w-[49%] flex flex-col gap-5 bg-white">
                  <div className="h-[280px]"><img src={phone} alt="" /></div>
                  <h1 className="text-[25px] font-[400] w-[92%] mx-auto">Cupture Your World With Xiaomi 14 CIVI</h1>
                  <br /><br />
                  <aside className="flex justify-between items-center w-[92%]  mx-auto">
                      <div>05/29/2025</div>
                      <div className="flex justify-center items-center gap-2"><IoEyeOutline /><h1>1221</h1></div>
                  </aside>
           </div>
           <div className="h-[450px] w-[49%] flex flex-col gap-5 bg-white">
                  <div className="h-[280px]"><img src={women} alt="" /></div>
                  <h1 className="text-[25px] font-[400] w-[92%] mx-auto">Xiaomi Priority Club</h1>
                  <p className="text-[16px] w-[92%] mx-auto">Xiaomi Priority Club Unveiled in India: Elevating User Experience with <br /> Exclusive Benefits</p>
                  <aside className="flex justify-between items-center w-[92%]  mx-auto">
                      <div>05/29/2025</div>
                      <div className="flex justify-center items-center gap-2"><IoEyeOutline /><h1>948</h1></div>
                  </aside>
           </div>
       </section> <br />

       <div className="w-[80%] mx-auto bg-gray-300 text-center h-[60px] content-center text-[18px] text-gray-500">See more</div>

       </section>
    </>
}
export default Discover