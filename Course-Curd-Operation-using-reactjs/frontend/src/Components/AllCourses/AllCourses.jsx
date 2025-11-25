import React, { Fragment, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';

const AllCourses = () => {
  let id=useParams()
  let [course,setcourse]=useState([]);
  let getCourse= async()=>{
    let data =await fetch("http://localhost:3000/courses")
    let result=await data.json();
    setcourse(result)
  }
  let deletesingleCourse =async (id)=>{
    await fetch(`http://localhost:3000/courses/${id}`,{
      method:"delete"
    })
  }
  useEffect(()=>{
    getCourse()
  },[deletesingleCourse])
   let addtocart = async (id, title,image) => {
        await fetch(`http://localhost:3000/addtocart`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: id,
                title: title,
                image:image
            })
        })
        console.log("added to cart");
        navigate("/mycart")
    }

   return <>
   <section className=' h-full flex flex-wrap gap-7 justify-center p-20'>
      {
        course.map((ele,index)=>{
          let {id,image,title,trainer,Duraction}=ele
          return<Fragment key={index}>
            <div className='border h-100 w-100 flex rounded-[8px] flex-col gap-6 justify-center items-center'>
              <img src={image} alt="" className='h-50 w-60'/>
              <div>
                <h1>Course :{title}</h1>
              <h1>Trainer Name :{trainer}</h1>
              <h1>Duration Of The Course :{Duraction}</h1>
              </div>
              <div className=' w-full flex justify-center gap-8'>
                <Link onClick={() => { addtocart(id, title,image) }} className='bg-cyan-500 h-10 w-25 flex justify-center items-center text-amber-900 rounded-[8px]'>Add to Cart</Link>
                <Link to={`/editecourse/${id}`} state={ele} className='bg-cyan-500 h-10 w-20 flex justify-center items-center text-amber-900 rounded-[8px]'>Edit</Link>
                <Link onClick={()=>{deletesingleCourse(id)}} state={course} className='bg-cyan-500 h-10 w-20 flex justify-center items-center text-red-600  rounded-[8px]'>Delete</Link>
              </div>
            </div>
          </Fragment>
        })
      }
    </section>
  </>
  // let cou=[
  //   {
  //     img:"https://tse3.mm.bing.net/th/id/OIP.OwRGo9dJMbBzXwf7H42ewwHaFj?pid=Api&P=0&h=180",
  //     name:"Java",
  //     trainer:"pavan sir",
  //     duration:"6 Months"
  //   },
  //   {
  //     img:"https://tse3.mm.bing.net/th/id/OIP.l1Fs266QGwLJgyfWd2GZHAHaDe?pid=Api&P=0&h=180",
  //     name:"SQL",
  //     trainer:"yogi sir",
  //     duration:"6 Months"
  //   },
  //   {
  //     img:"https://tse3.mm.bing.net/th/id/OIP.1u2p917cvlyP6SuHcq3t0QHaEc?pid=Api&P=0&h=180",
  //     name:"HTML",
  //     trainer:"resham mam",
  //     duration:"1 Months"
  //   },
  //   {
  //     img:"https://tse1.mm.bing.net/th/id/OIP.dlN3XoOEiJxtzCtbKUBNAQHaE8?pid=Api&P=0&h=180",
  //     name:"CSS",
  //     trainer:"resham mam",
  //     duration:"1.5 Months"
  //   },
  //   {
  //     img:"https://tse1.mm.bing.net/th/id/OIP.Hf1fzVhQli-QEEdHhyDydwHaIr?pid=Api&P=0&h=180",
  //     name:"JS",
  //     trainer:"resham mam",
  //     duration:"2 Months"
  //   },
  //   {
  //     img:"https://tse4.mm.bing.net/th/id/OIP.o8ubNKazDVWgRKfCY1iB7gHaHa?pid=Api&P=0&h=180",
  //     name:"React Js",
  //     trainer:"shiva sir",
  //     duration:"2 Months"
  //   }
  // ]
  // return <>
  //   <section className=' h-full flex flex-wrap gap-7 justify-center p-20'>
  //     {
  //       cou.map((ele,index)=>{
  //         let {img,name,trainer,duration}=ele
  //         return<Fragment key={index}>
  //           <div className='border h-100 w-100 flex rounded-[8px] flex-col gap-6 justify-center items-center'>
  //             <img src={img} alt="" className='h-50 w-60'/>
  //             <div>
  //               <h1>Course :{name}</h1>
  //             <h1>Trainer Name :{trainer}</h1>
  //             <h1>Duration Of The Course :{duration}</h1>
  //             </div>
  //           </div>
  //         </Fragment>
  //       })
  //     }
  //   </section>
  // </>
}

export default AllCourses