import React from 'react';
import { Link } from 'react-router';
import logoImg from '../../assets/logo.png';
import githubImg from '../../assets/github.png';

const Navbar = () => {
    const links = <>
        <Link to="/"><li className='m-2 font-semibold hover:text-purple-600 cursor-pointer transition'>Home</li></Link>
        <Link to="/apps"><li className='m-2 font-semibold hover:text-purple-600 cursor-pointer transition'>Apps</li></Link>
        <Link to="/installation"><li className='m-2 font-semibold hover:text-purple-600 cursor-pointer transition'>Installation</li></Link>
    </>
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <div className='cursor-pointer flex items-center'>
                    <img className='h-10 w-10' src={logoImg} alt="" />
                    <a className="text-xl  text-purple-600 font-bold">HERO.IO</a>
                </div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                <div className="bg-purple-700 btn text-white ">
                    <img className='h-5 w-5 ' src={githubImg} alt="" />
                    <a>Contribute</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;