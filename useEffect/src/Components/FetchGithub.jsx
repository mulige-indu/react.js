import { Fragment, useEffect, useState } from "react"

const FetchGithub = () => {
    let [products,setProducts]=useState([])
    let getProducts=async()=>{
        let data=await fetch("https://api.github.com/users")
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
                let {login,id,node_id,avater_url,gravatar_id,url,html_url,followers_url,following_url,gists_url,starred_url,subscriptions_url,organizations_url,repos_url,events_url,received_events_url,type,user_view_type,site_admin}=product
                return<Fragment key={index}>
                    <article className="h-200 w-[320px] flex flex-col gap-3">
                        <div>{login}</div>
                        <div>{id}</div>
                        <div>{node_id}</div>
                        <img src={avater_url} alt="" />
                        {/* <img src={gravatar_id} alt="" /> */}
                        <img src={url} alt="" />
                        <img src={html_url} alt="" />
                        <img src={followers_url} alt="" />
                        <img src={following_url} alt="" />
                        <img src={gists_url} alt="" />
                        <img src={starred_url} alt="" />
                        <img src={subscriptions_url} alt="" />
                        <img src={organizations_url} alt="" />
                        <img src={repos_url} alt="" />
                        <img src={events_url} alt="" />
                        <img src={received_events_url} alt="" />
                        <div>Type : {type}</div>
                        <div>{user_view_type}</div>
                        <div>{site_admin}</div>
                    </article>
                </Fragment>
            })
        }
    </section>
  </>
}

export default FetchGithub