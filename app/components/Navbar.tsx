'use client'
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar () {

    const [isMobile, setIsMobile] = useState(false);
    return (
        <div className="flex justify-between items-center">
            {/* <a href="/" className="max-w-24">
                <img className="w-full h-full cover" src="/imgs/logo-nav.png" alt="nav-logo" />
            </a> */}
            <a href="/" className="text-[#161C2D] text-2xl font-bold">Nexora</a>
            {/* desktop */}
            <nav className="">
                <ul className="hidden md:flex gap-7 items-center">
                    <li className=""><a className="nav-link" href="#Home">Home</a></li>
                    <li className=""><a className="nav-link" href="#Product">Product</a></li>
                    <li className=""><a className="nav-link" href="#FAQ">FAQ</a></li>
                    <li className=""><a className="nav-link" href="#Blog">Blog</a></li>
                    <li className=""><a className="nav-link" href="#About-Us">About Us</a></li>
                </ul>
            </nav>
            {/* mobile */}
            <div className="relative md:hidden">
                <button className="cursor-pointer" onClick={() => setIsMobile(!isMobile)}>{isMobile ? <X color='#161C2D'/> :<Menu color='#161C2D'/>}</button>
                {isMobile && (
                <nav className="">
                    <ul className="flex gap-4 flex-col bg-[#52BD94] rounded-md p-4 absolute top-full right-0 w-[200px]">
                        <li className=""><a className="nav-link" href="#Home">Home</a></li>
                        <li className=""><a className="nav-link" href="#Product">Product</a></li>
                        <li className=""><a className="nav-link" href="#FAQ">FAQ</a></li>
                        <li className=""><a className="nav-link" href="#Blog">Blog</a></li>
                        <li className=""><a className="nav-link" href="#About-Us">About Us</a></li>
                        <a href="#login" className="bg-[#161C2D] text-center text-white rounded-md px-6 py-3 hover:bg-[#030508]">Book a call</a>
                    </ul>
                </nav>
                )}
            </div>
            <a href="#login" className="hidden md:block bg-[#161C2D] text-white rounded-md px-6 py-3 hover:bg-[#030508]">Book a call</a>
        </div>
    );
};