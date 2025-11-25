import {Link} from "react-router-dom"
const NavBar = () => {
  return <>
        <nav className="border flex justify-around h-15 ">
            <div className="flex justify-center items-center">Logo</div>
            <ul className=" flex w-330 justify-end gap-10 items-center">
                <li className="border bg-amber-300 text-neutral-600 h-10 w-20 flex justify-center items-center rounded-2xl">
                    <Link to="/">Home</Link>
                </li >
                <li className="border bg-amber-300 text-neutral-600 h-10 w-20 flex justify-center items-center rounded-2xl">
                    <Link to="/login">Login</Link>
                </li>
                <li className="border bg-amber-300 text-neutral-600 h-10 w-20 flex justify-center items-center rounded-2xl">
                    <Link to="/about">About</Link>
                </li>
                <li className="border bg-amber-300 text-neutral-600 h-10 w-20 flex justify-center items-center rounded-2xl">
                    <Link to="/contact">Contact</Link>
                </li>
                <li className="border bg-amber-300 text-neutral-600 h-10 w-20 flex justify-center items-center rounded-2xl">
                    <Link to="/register">Register</Link>
                </li>
            </ul>
        </nav>
        
  </>
}

export default NavBar