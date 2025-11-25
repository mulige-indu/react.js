import { Fragment, useEffect, useState } from "react"

const FetchProducts = () => {
    let [products,setProducts]=useState([])
    let getProducts=async()=>{
        let data=await fetch("https://fakestoreapi.com/products")
        let result=await data.json()
        console.log(result);
        setProducts(result)
    }
    useEffect(()=>{
        getProducts()
    },[])
  return <>
    <section className="w-[90%] mx-auto flex gap-5 flex-wrap">
        {
            products.map((product,index)=>{
                let {category,description,image,price}=product
                return<Fragment key={index}>
                    <article className="h-auto w-[320px] flex flex-col gap-3">
                        <img src={image} alt="" className="h-[300px] w-[100%]"/>
                        <h2 className="font-bold">{category}</h2>
                        <p>{description}</p>
                        <span><strike>${price}</strike><b>${price*25/100}</b></span>
                    </article>
                </Fragment>
            })
        }
    </section>
  </>
}

export default FetchProducts