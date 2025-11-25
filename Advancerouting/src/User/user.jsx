import { Fragment, useEffect, useState } from "react"
import { Link } from "react-router-dom";
import Loader from "./Loader";

let User = () => {
    let [users, Setusers] = useState([]);
    let getusers = async () => {
        let data = await fetch("https://fakestoreapi.com/users")
        let result = await data.json()
        console.log(result);
        Setusers(result)
    }
    useEffect(() => {
        getusers()
    }, [])
    return <>
        <section className=" overflow-y-scroll h-[calc(100vh-60px)] flex gap-5 px-10 flex-wrap mx-auto mt-3">
            {users.length > 0 ?
                users.map((user, index) => {
                    let { id, username} = user
                    return <Fragment key={index}>
                        <article className="flex gap-3 flex-col items-center justify-center h-auto w-[250px] border p-3">
                            <h1>{username}</h1>
                            <Link to={`/users/${id}`} state={user} className="bg-amber-400 rounded-[6px] px-5 py-1">View More</Link>

                        </article>

                    </Fragment>

                }) : <Loader />
            }
        </section>
    </>
}
export default User