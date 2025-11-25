import { Fragment, useEffect, useState } from "react"
import Spinner from "./Spinner";

const FetchUser = () => {
    let [Users,setUsers]=useState([]);
    let getUser=async ()=>{
        let data=await fetch("https://fakestoreapi.com/users")
        let result=await data.json()
        console.log(result);
        setUsers(result)
    }
    useEffect(()=>{
        getUser()
    },[])
  return <>
  <section className=" h-184 w-377 flex justify-center bg-conic/decreasing from-violet-700 via-lime-300 to-violet-700 items-center gap-8 py-4 flex-wrap">
        {
            Users.length>0?Users.map((user,index)=>{
                let {id,username,email,password}=user
                    return<Fragment key={index}>
                        <main className="border-3 border-dashed bg-[#ffffb4] h-45 w-70 py-3 px-6 hover:bg-amber-500 flex flex-col gap-4">
                            <div className="flex hover:bg-cyan-300 hover:text-pink-500">
                                <h1 className="font-bold">Id : </h1>
                                <h1>{id}</h1>
                            </div>
                            <div className="flex hover:bg-cyan-300 hover:text-pink-500">
                                <h1 className="font-bold">UserName : </h1>
                                <h1>{username}</h1>
                            </div>
                            <div className="flex hover:bg-cyan-300 hover:text-pink-500">
                                <h1 className="font-bold">Email : </h1>
                                <h1> {email}</h1>
                            </div>
                            <div className="flex hover:bg-cyan-300 hover:text-pink-500">
                                <h1 className="font-bold">Password : </h1>
                                <h1>{password}</h1>
                            </div>
                        </main>
                    </Fragment>
            }):<Spinner/>
        }
    </section>
  </>
}

export default FetchUser