import { Fragment } from "react"
import logo from "../assets/logo.png"
import home1 from "../assets/home1.jpg"
import { Link } from "react-router"
const NavBar = () => {
  return <>
    <section className=" h-148 " style={{backgroundImage:`url(${home1})`, backgroundSize:'cover',}}>
        <nav className="flex justify-between h-30 text-white  items-center">
            <main className=" w-93 flex justify-center">
                <img src={logo} alt="" className="bg-black h-15 "/>
            </main>
            <main className="flex gap-10 items-center w-181">
                
                   <Link to="/">HOME</Link>
                   <Link to="/about">ABOUT</Link>
                    <Link to="/services">SERVICES</Link>
                    <Link to="/contact">CONTACT</Link>
            <main className="flex w-40  border border-white hover:bg-[#137547] rounded-[10px] justify-center h-15 items-center">202-555-7890</main>
            </main>
        </nav>
        <header className="flex flex-col gap-9  h-118 justify-center items-center">
            <div className=" font-semibold text-6xl flex flex-col gap-3 text-white  justify-center  h-40 w-230">
                <h1 className="text-7xl flex justify-center items-center">Once you choose hope,</h1>
                <h1 className="flex justify-center items-center">anything is possible...</h1>
                </div>
            <button className="h-15 rounded-2xl text-white text-[20px] bg-[#137547] w-50">Get Started</button>
        </header>
    </section>
  </>
}

export default NavBar