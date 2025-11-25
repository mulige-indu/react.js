import { Fragment, useEffect, useState } from "react"

const FetchCarts = () => {
    let [Carts,setCarts]=useState([]);
    let getCarts=async ()=>{
        let data=await fetch("https://fakestoreapi.com/carts")
        let result=await data.json()
        console.log(result);
        setCarts(result)
    }
    useEffect(()=>{
        getCarts()
    },[])
  return <>
  <section className="w-[100%] flex  justify-center bg-amber-900 items-center gap-8 py-8 flex-wrap">
        {
            Carts.map((cart,index)=>{
                let {userId,products}=cart
                    return<Fragment key={index}>
                        <main className="border-3 border-dashed  bg-[#ffffb4] h-80 w-90 py-3 px-6 hover:bg-amber-500 flex flex-col gap-4">
                            
                            <div className="flex hover:bg-cyan-300 hover:text-pink-500">
                                <h1 className="font-bold">UserId : </h1>
                                <h1>{userId}</h1>
                            </div>
                           {
                            products.map((item,i)=>{
                                let {productId,quantity,description,category,image}=item
                                return<Fragment key={i}>

                                    <header className="border-4 border-spacing-x-36 border-blue-900 px-4 flex flex-col bg-blue-600 gap-1 h-60">
                                 <div className="flex hover:bg-cyan-300 hover:text-pink-500">
                                <h1 className="font-bold">Title : </h1>
                                <h1> {productId}</h1>
                            </div>
                            <div className="flex hover:bg-cyan-300 hover:text-pink-500">
                                <h1 className="font-bold">Price : </h1>
                                <h1> {quantity}</h1>
                            </div>
                            <div className="flex hover:bg-cyan-300 hover:text-pink-500">
                                <h1 className="font-bold">Description : </h1>
                                <h1> {description}</h1>
                            </div>
                            <div className="flex hover:bg-cyan-300 hover:text-pink-500">
                                <h1 className="font-bold">Category : </h1>
                                <h1> {category}</h1>
                            </div>
                            <div className="flex hover:bg-cyan-300 hover:text-pink-500">
                                <h1 className="font-bold">Image : </h1>
                                <h1> {image}</h1>
                            </div>
                           </header>
                                </Fragment>
                            })
                           }
                        </main>
                    </Fragment>
            })
        }
    </section>
  </>
}

export default FetchCarts