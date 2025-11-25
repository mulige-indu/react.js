import {Link} from 'react-router-dom'

const NavBar = () => {
  return <>
        <section className=' h-15 flex w-[100%] justify-between bg-yellow-300 '>
                <div className='flex justify-center items-center w-50  font-bold text-4xl'> Routing</div>
                <ul className=' flex h-full justify-around items-center w-200'>
                    <li  className=' h-8 w-19 flex items-center justify-center hover:rounded-xl hover:bg-emerald-100 hover:font-bold  rounded-2xl bg-amber-600'>
                        <Link to="/">Home</Link>
                    </li>
                    <li className=' h-8 w-19 flex items-center justify-center hover:rounded-xl hover:bg-emerald-100 hover:font-bold rounded-2xl bg-amber-600'>
                        <Link to="/contact">Contact</Link>
                    </li>
                    <li className=' h-8 w-19 flex items-center justify-center hover:rounded-xl hover:bg-emerald-100 hover:font-bold rounded-2xl bg-amber-600'>
                        <Link to="/about">About</Link>
                    </li>
                    <li className=' h-8 w-19 flex items-center justify-center hover:rounded-xl hover:bg-emerald-100 hover:font-bold rounded-2xl bg-amber-600'>
                        <Link to="/login">Login</Link>
                    </li>
                    <li className=' h-8 w-19 flex items-center justify-center hover:rounded-xl hover:bg-emerald-100 hover:font-bold rounded-2xl bg-amber-600'>
                        <Link to="/register">Register</Link>
                    </li>
                </ul>
        </section>
  </>
}

export default NavBar