import React from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../../public/assets/Logo.png'; 
import logo1 from '../../public/assets/logo1.png'; 

const Navbar = () => {
    return (
        <div>
           <div className="navbar bg-white text-black shadow-sm  ">
  <div className="navbar-start ">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       <li>
        <NavLink to='/Home'>Home</NavLink>
      </li>
      <li>
        <NavLink to='/Apps'>Apps</NavLink>
      </li>
      <li>
        <NavLink to='/Installation'>Installation</NavLink>
      </li>
      </ul>
    </div>
     <Link to="Home" className="btn btn-ghost text-lg flex items-center ">
      <img src={logo} alt="HERO.IO Logo" className="w-8 h-8 rounded-full" />
      HERO.IO
    </Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li>
        <NavLink to='/Home'>Home</NavLink>
      </li>
      <li>
        <NavLink to='/Apps'>Apps</NavLink>
      </li>
      <li>
        <NavLink to='/Installation'>Installation</NavLink>
      </li>
      
    </ul>
  </div>
  <div className="navbar-end ">
    
   <a
      href="https://github.com/?q=productive"
      target="_blank"
      rel="noopener noreferrer"
      className="btn flex items-center text-white gap-2 bg-linear-to-bl from-violet-500 to-fuchsia-500"
    >
      <img src={logo1} alt="GitHub Logo" className="w-5 h-5 " />
      Contribute
    </a>
  </div>
</div>
        </div>
    );
};

export default Navbar;