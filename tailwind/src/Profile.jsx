import img from "./img/indu.jpg"
import { FaLinkedin } from "react-icons/fa6";
let Profile = () => {
  return<>
  {/* <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet'></link> */}
    <section className='flex h-[730px] bg-white-800 py-[180px] px-[550px] '>
        <aside className='rounded-b-[30px] bg-alabaster-800 shadow-xl shadow-black-500/50 h-[320px]'>
            <div className='bg-blue-500 border-3 border-blue-700 h-[120px] w-[340px] rounded-t-[30px] relative'>
              <img src={img} alt="" className=' border-solid  bg-white border-4 border-blue-600  h-[130px] w-[130px] rounded-[70px] absolute top-[20px] left-[100px]'/></div>
            <div className=' text-center rounded-b-[30px] bg-wheat-200px h-[200px] w-[340px]'> 
             <br /><br />   <h1 className='font-semibold text-lg'>Frontend-developer</h1>
                <p>Tech-Job-Seeker</p>
                <span ><FaLinkedin className='font-semibold text-lg bg-blue-500 border-3 border-blue-700'/></span>
                <span></span>
                <span></span>
               <br /> <button className='h-[40px] w-[120px] bg-blue-500 rounded-[50px] text-white border-3 border-blue-700'>manage</button>
            </div>
        </aside>
    </section>
    <FaLinkedin/>
  </>
}

export default Profile
//imageto text,,figma,,