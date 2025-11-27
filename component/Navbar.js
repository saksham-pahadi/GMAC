"use client"
import Link from 'next/link'
import React from 'react'
import { usePathname } from "next/navigation";
import { useState, useEffect } from 'react';
import { useSession, signIn, signOut } from "next-auth/react"

import { useInView } from "react-intersection-observer";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";


// Reusable component
function SlideInLeft({ children, direction = "left" }) {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    // Choose initial x based on direction
    const initialX = -100;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: initialX }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className=""
        >
            {children}
        </motion.div>
    );
}
function SlideInRight({ children, direction = "left" }) {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    // Choose initial x based on direction
    const initialX = 20;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: initialX }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
            className=""
        >
            {children}
        </motion.div>
    );
}

const Navbar = () => {
    const pathname = usePathname();
    const { data: session } = useSession()
    const [PFP, setPFP] = useState("")
    const showNavbar = ["/", "/login", "/payment"].includes(pathname);
    const [scrolled, setScrolled] = useState(false);


    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 1);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);








    const [navOptions, setnavOptions] = useState({ Home: true, About: false, Connect: false })
    // console.log(pathname)



    return (<>
        {showNavbar && <nav className={`m-0 w-full bg-white sticky top-0 z-10 ${scrolled ? 'shadow-md' : ''} flex justify-between items-center  p-3 px-6 `}>

            <SlideInLeft>


                <div className="logo h-15 mb-3">
                    <img className='h-15 z-5' src="GMAC.png" alt="" />
                    <div className="bg-black opacity-30 relative rotate-x-[75deg] blur-md left-6 h-10 w-15 rounded-[200px] -top-4 z-4">

                    </div>
                </div>
            </SlideInLeft>

            <SlideInRight>



                <div className='flex sm:gap-20 items-center justify-between'>
                    <ul className='hidden sm:flex sm:gap-10 font-mono  items-center'>
                        <li onClick={() => { setnavOptions({ Home: true, About: false, Connect: false }) }} className={`hover:text-purple-500 ${navOptions.Home ? "font-semibold text-purple-500" : ""}`}><Link href={"/"}>Home</Link></li>
                        <li onClick={() => { setnavOptions({ Home: false, About: true, Connect: false }) }} className={`hover:text-purple-500 ${navOptions.About ? "font-semibold text-purple-500" : ""}`}><Link href={"/"}>About</Link></li>
                        <li onClick={() => { setnavOptions({ Home: false, About: false, Connect: true }) }} className={`hover:text-purple-500 ${navOptions.Connect ? "font-semibold text-purple-500" : ""}`}><Link href={"/"}>Connect</Link></li>
                    </ul>
                    {!session && <Link onClick={() => { setnavOptions({ Home: false, About: false, Connect: false }) }} href={"/login"} type="button" className="text-white bg-gradient-to-b from-purple-400  to-purple-600  shadow-lg  hover:dark:shadow-lg hover:dark:shadow-purple-600/60 font-semibold rounded-full text-sm px-5 py-2.5 text-center transition-all duration-100 ">Sign in</Link>}


                    {session && <div className=''>
                        <img className='h-10 rounded-full' src={`${session.user.image}`} alt="profile" />
                    </div>}

                </div>
            </SlideInRight>



        </nav>}
    </>)
}

export default Navbar
