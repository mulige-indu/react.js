import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const MyCart = () => {
    let [allcarts, setCarts] = useState([])
    let getMycart = async () => {
        let res = await fetch("http://localhost:3000/addtocart")
        let data = await res.json()
        setCarts(data)
    }

    let removeItemfromcart = async (id) => {
        await fetch(`http://localhost:3000/addtocart/${id}`, { method: "delete" })
        console.log("deletd");

    }
   useEffect(() => {
        getMycart()

    }, [allcarts])
    return (
        <div className='flex w-[90%] mx-auto gap-2'>
            {
                allcarts.map((cart) => {
                    let { title, image, id,trainer ,Duraction } = cart
                    return<>
                        <div className='border h-100 w-100 flex rounded-[8px] flex-col gap-6 justify-center items-center'>
              <img src={image} alt="" className='h-50 w-60'/>
              <div>
                <h1>Course :{title}</h1>
              <h1>Trainer Name :{trainer}</h1>
              <h1>Duration Of The Course :{Duraction}</h1>
              </div>
                        <Link to="/mycart" onClick={() => { removeItemfromcart(id) }} className='bg-blue-400 h-10 w-36 flex  rounded-[8px] justify-center items-center'>remove from cart</Link>
                    </div>
                    </>
                })
            }
        </div>
    )
}

export default MyCart