import { FaAngleRight } from "react-icons/fa6";
import msg from "../assets/msg.png"
import whatsapp from "../assets/whatsapp.png"
import hash from "../assets/hash.png"
import email from "../assets/email.png"
import pic from "../assets/pic.png"
import sign from "../assets/sign.jpg"
import video from "../assets/video.png"
import my from "../assets/my.png"
import Request from "../assets/Request.png"
import update from "../assets/update.png"
import create from "../assets/create.png"
import reset from "../assets/reset.png"
import track from "../assets/track.png"
import connect from "../assets/connect.png"
import lines from "../assets/lines.png"
import mumi from "../assets/mumi.png"
import club from "../assets/club.png"
import levl from "../assets/levl.png"
import price from "../assets/price.png"
import center from "../assets/center.png"
import contact from "../assets/contact.png"

let Support=()=>{
   return <>
      <section className="h-[2920px] bg-gray-200">
         {/* <section className="border-1 h-[450px] w-[100%]">

         </section> */}


         <section className="h-[1020px] w-[100%]">
            <h1 className="text-center text-[32px] font-[500] h-[150px] content-center">Xiaomi Support</h1>
            <aside className=" h-[870px] w-[83%] mx-auto flex flex-wrap gap-5">
               <div className="h-[200px] w-[49%] bg-white flex justify-around items-center">
                  <h1 className="text-[30px] font-[500]">Chat Now(English)</h1>
                  <div><FaAngleRight/></div>
                  <img src={msg} alt="" className="h-[100px]"/>
               </div>
               <div className="h-[200px] w-[49%] bg-white flex justify-around items-center">
                  <div className="flex items-center gap-3">
                     <h1 className="text-[30px] font-[500]">Online help</h1>
                     <div className=" pt-2"><FaAngleRight/></div>
                  </div>
                  <img src={whatsapp} alt="" className="h-[100px]"/>
               </div>
               <div className="h-[200px] w-[49%] bg-white flex justify-around items-center">
                  <h1 className="text-[30px] font-[500]">Book Service <br /> Appointments</h1>
                  <div><FaAngleRight/></div>
                  <img src={hash} alt="" className="h-[100px]"/>
               </div>
               <div className="h-[200px] w-[49%] "></div>
               <div className="h-[200px] w-[49%] bg-white flex justify-around items-center">
                  <div className="flex items-center gap-3">
                     <h1 className="text-[30px] font-[500]">Email Us</h1>
                     <div className="pt-2"><FaAngleRight/></div>
                  </div>
                  <img src={email} alt="" className="h-[100px]"/>
               </div>
               <div className="h-[200px] w-[49%] bg-white flex justify-around items-center">
                  <div className="flex items-center gap-3">
                     <h1 className="text-[30px] font-[500]">Pic Mi</h1>
                     <div className="pt-2"><FaAngleRight/></div>
                  </div>
                  <img src={pic} alt="" className="h-[100px]"/>
               </div>
               <div className="h-[200px] w-[49%] bg-white flex justify-around items-center leading-7">
                  <div className="flex items-center gap-3">
                     <h1 className="text-[30px] font-[500]">Sign Language <br /> <span className="text-gray-600 text-[19px]">We speak Your Sign</span></h1>
                     <div><FaAngleRight/></div>
                  </div>
                  <img src={sign} alt="" className="h-[100px]"/>
               </div>
               <div className="h-[200px] w-[49%] bg-white flex justify-around items-center leading-7">
                  <div className="flex items-center gap-3">
                     <h1 className="text-[30px] font-[500]">Video Assistance <br /> <span className="text-gray-600 text-[19px]">Tv Repair Service at Home</span></h1>
                     <div><FaAngleRight/></div>
                  </div>
                  <img src={video} alt="" className="h-[100px]"/>
               </div>
            </aside>
         </section>





         <section className="h-[340px]">
            <h1 className="text-center text-[32px] font-[500] h-[80px] content-center">My Services</h1>
             <aside className="h-[200px] w-[83%] mx-auto flex flex-wrap gap-5">
                  <div className="h-full w-[49%] gap-5 bg-white flex justify-around items-center">
                     <div className="flex items-center gap-3">
                        <h1 className="text-[30px] font-[500]">My Devices</h1>
                        <div><FaAngleRight/></div>
                     </div>
                     <img src={my} alt="" className="h-[100px]"/>
                  </div>
                  <div className="h-full w-[49%] gap-5 bg-white flex justify-around items-center">
                     <div className="flex items-center gap-3">
                        <h1 className="text-[30px] font-[500]">My Requests</h1>
                        <div><FaAngleRight/></div>
                     </div>
                     <img src={Request} alt="" className="h-[100px]"/>
                  </div>
             </aside>
         </section>




         <section className="h-[800px]">
            <h1 className="text-center text-[32px] font-[500] h-[80px] content-center">Trending Topics</h1>
             <aside className="h-[600px] w-[83%] mx-auto flex flex-wrap gap-3">
                <div className=" h-[300px] w-[24%] bg-white flex flex-col justify-around items-center  p-1">
                   <div className="flex items-center justify-around gap-6 ">
                        <h1 className="text-[25px] font-[500] leading-7">How to update the <br /> phone</h1>
                        <div className="pt-2"><FaAngleRight/></div>
                   </div>
                   <div><img src={update} alt="" className="h-[100px]"/></div>
                </div>
                <div className="h-[300px] w-[24%] bg-white flex flex-col justify-around items-center  p-1">
                   <div className="flex items-center justify-around gap-6 ">
                        <h1 className="text-[25px] font-[500] leading-7">How to create mi <br />account</h1>
                        <div className="pt-2"><FaAngleRight/></div>
                   </div>
                   <div><img src={create} alt="" className="h-[100px]"/></div>
                </div>
                <div className=" h-[300px] w-[24%] bg-white flex flex-col justify-around items-center  p-1">
                   <div className="flex items-center justify-around gap-6">
                        <h1 className="text-[25px] font-[500] leading-7">How to update/reset <br />TV</h1>
                        <div className="pt-2"><FaAngleRight/></div>
                   </div>
                   <div><img src={reset} alt="" className="h-[100px]"/></div>
                </div>
                <div className="h-[300px] w-[24%] bg-white flex flex-col justify-around items-center p-1">
                   <div className="flex items-center justify-around gap-6">
                        <h1 className="text-[25px] font-[500] leading-7">How to track order</h1>
                        <div className="pt-2"><FaAngleRight/></div>
                   </div>
                   <div><img src={track} alt="" className="h-[100px]"/></div>
                </div>
                <div className="h-[300px] w-[24%] bg-white flex flex-col justify-around items-center p-1">
                   <div className="flex items-center justify-around gap-6">
                        <h1 className="text-[25px] font-[500] leading-7">How to connect 5G <br /> network</h1>
                        <div className="pt-2"><FaAngleRight/></div>
                   </div>
                   <div><img src={connect} alt="" className="h-[100px]"/></div>
                </div>
                <div className=" h-[300px] w-[24%] bg-white flex flex-col justify-around items-center p-1">
                   <div className="flex items-center justify-around gap-6">
                         <h1 className="text-[25px] font-[500] leading-7">No sound on TV <br /> speaker</h1>
                        <div className="pt-2"><FaAngleRight/></div>
                   </div>
                   <div><img src={sign} alt="" className="h-[100px]"/></div>
                </div>
                <div className="h-[300px] w-[24%] bg-white flex flex-col justify-around items-center p-1">
                   <div className="flex items-center justify-around gap-6">
                        <h1 className="text-[25px] font-[500] leading-7">Lines on TV display</h1>
                        <div className="pt-2"><FaAngleRight/></div>
                   </div>
                   <div><img src={lines} alt="" className="h-[100px]"/></div>
                </div>
                <div className="h-[300px] w-[24%] bg-white flex flex-col justify-around items-center p-1">
                   <div className="flex items-center justify-around gap-6">
                       <h1 className="text-[25px] font-[500] leading-7">MUMI Links</h1>
                        <div className="pt-2"><FaAngleRight/></div>
                   </div>
                   <div><img src={mumi} alt="" className="h-[100px]"/></div>
                </div>
             </aside>
         </section>







      <section className=" h-[750px] w-[100%]">
         <aside className="h-[200px] w-[83%] mx-auto flex flex-wrap gap-5 mt-10">
            <div className="h-full w-[49%] gap-5 bg-white flex justify-around items-center">
                  <div className="flex items-center gap-3">
                     <h1 className="text-[30px] font-[500]">Xiaomi priority club</h1>
                     <div className="pt-2"><FaAngleRight/></div>
                  </div>
                  <img src={club} alt="" className="h-[100px]"/>
            </div>
            <div className="h-full w-[49%] gap-5 bg-white flex justify-around items-center">
                 <div className="flex items-center gap-3">
                     <h1 className="text-[30px] font-[500]">Grievance-three level</h1>
                     <div className="pt-2"><FaAngleRight/></div>
                  </div>
                  <img src={levl} alt="" className="h-[100px]"/> 
            </div>
            <div className="h-full w-[49%] gap-5 bg-white flex justify-around items-center">
                  <div className="flex items-center gap-3">
                     <h1 className="text-[30px] font-[500]">Spare part price</h1>
                     <div className="pt-2"><FaAngleRight/></div>
                  </div>
                  <img src={price} alt="" className="h-[100px]"/>
            </div>
            <div className="h-full w-[49%] gap-5 bg-white flex justify-around items-center">
                  <div className="flex items-center gap-3">
                     <h1 className="text-[30px] font-[500]">Service Center</h1>
                     <div className="pt-2"><FaAngleRight/></div>
                  </div>
                  <img src={center} alt="" className="h-[100px]"/>
            </div>
            <div className="h-full w-[49%] gap-5 bg-white flex justify-around items-center">
                  <div className="flex items-center gap-3">
                     <h1 className="text-[30px] font-[500]">Contuct Us</h1>
                     <div className="pt-2"><FaAngleRight/></div>
                  </div>
                  <img src={contact} alt="" className="h-[100px]"/>
            </div>
            <div className="h-full w-[49%] gap-5 bg-white flex justify-around items-center">
                  <div className="flex items-center gap-3">
                     <h1 className="text-[30px] font-[500]">Terms & Policy</h1>
                     <div className="pt-2"><FaAngleRight/></div>
                  </div>
                  <img src={my} alt="" className="h-[100px]"/>
            </div>
         </aside>
      </section>
      </section>
   </>
}
export default Support