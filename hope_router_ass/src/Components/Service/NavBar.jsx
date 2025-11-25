import { Fragment } from "react"
import logo from "../assets/logo.png"
import ser1 from "../assets/ser1.jpg"
import { Link } from "react-router"
const NavBar = () => {
  return <>
    <section className=" h-105 " style={{backgroundImage:`url(${ser1})`, backgroundSize:'cover',backgroundPosition:"0px"}}>
            <nav className="flex justify-between h-30 text-white  items-center">
                <main className=" w-93 flex justify-center">
                    <img src={logo} alt="" className=" h-15 "/>
                </main>
                <main className="flex gap-10 items-center w-181">
                    
                       <Link to="/">HOME</Link>
                       <Link to="/about">ABOUT</Link>
                        <Link to="/services">SERVICES</Link>
                        <Link to="/contact">CONTACT</Link>
            <main className="flex w-40  border border-white hover:bg-[#137547] rounded-[10px] justify-center h-15 items-center">202-555-7890</main>
                </main>
            </nav>
            <header className="flex flex-col gap-9  h-41 justify-center items-center">
                <div className=" font-semibold text-7xl text-center flex flex-col gap-3 text-white  w-230">our services</div>
            </header>
        </section>
  </>
}

export default NavBar