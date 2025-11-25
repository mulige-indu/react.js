import { Fragment } from "react"

let links=["Home","Login","Sign","Contact","Logout"]
const NavBar = () => {
  return <>
    <nav className='flex h-[60px] justify=between bg-[#efefef] px-[50px]'>
        <aside className='h-full w-[20%]'>
            <div className='h=full leading-[60px]'>
                logo
            </div>
        </aside>
        <aside className='w-full h-full'>
            <ul className='flex h-full gap-x-2 justify-end items-center'>
                {
                    links.map((ele,index)=>{
                        return <Fragment key={index}>
                            <li className='px-6 bg-orange-400 py-2 rounded-[6px] text-white font-normal hover:bg-pink-200'>{ele}</li>
                        </Fragment>
                    })
                }
            </ul>
        </aside>
    </nav>
  </>
}

export default NavBar