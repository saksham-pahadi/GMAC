"use client"
import React,{useState, useEffect} from 'react'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import AssistantRoundedIcon from '@mui/icons-material/AssistantRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import BookmarkBorderRoundedIcon from '@mui/icons-material/BookmarkBorderRounded';
import BookmarkRoundedIcon from '@mui/icons-material/BookmarkRounded';
import FavoriteTwoToneIcon from '@mui/icons-material/FavoriteTwoTone';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import { InputBase } from "@mui/material";
import { useSession, signIn, signOut } from "next-auth/react"

const Home = ({ USER }) => {

    const { data: session } = useSession()

    const posts = Array.from({ length: 50 });
    const suggestedUsers = Array.from({ length: 50 });
    const [suggested, setsuggested] = useState([]);

    useEffect(() => {
        const getusers = async () => {

            const UserData = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/getusers/${session.user.email}`)
            const User = await UserData.json()
            setsuggested(User)
            console.log("suggested", suggested)



            return User;

        }
        getusers()
    }, [])
    return (
        <>
            <div className='left w-full lg:w-2/3 border-r border-gray-400  min-h-screen overflow-y-scroll no-scrollbar'>


                <div className='sticky md:hidden h-15 bg-purple-50 top-0 w-full text-white flex items-center justify-between px-5 border-b-[1px] border-gray-400 z-10'>
                    <div className="logo text-[#6a1b9a] font-bold text-3xl font-sans w-1/2">GMAC</div>
                    <div className="SearchNotification flex items-center gap-3 text-3xl w-50">
                        <div className="w-full flex justify-center px-3">
                            <div
                                className="flex items-center w-full max-w-md bg-white rounded-full shadow-md px-3 py-2 
                   focus-within:ring-2 focus-within:ring-purple-500"
                            >
                                <SearchRoundedIcon
                                    sx={{ color: "#6a1b9a", fontSize: "1.4rem" }}
                                    className="mr-2"
                                />
                                <InputBase
                                    placeholder="Search..."
                                    sx={{
                                        flex: 1,
                                        fontSize: {
                                            xs: "0.85rem", // small on mobile
                                            sm: "0.95rem", // slightly bigger on tablet
                                            md: "1rem",    // normal on desktop
                                        },
                                    }}
                                    className="text-gray-700 w-full"
                                />
                            </div>
                        </div>
                        <FavoriteBorderRoundedIcon sx={{ color: "#6a1b9a" }} fontSize='inherit' />

                    </div>
                </div>

                {!USER.password && <div className='fixed md:hidden h-15 bg-purple-50 top-15 w-full text-black flex items-center justify-start px-5 border-b-[1px] border-gray-400 z-10 cursor-default'>
                    <span className='text-red-500'>*</span>Please set a password to secure your account. <div onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: false, Message: false, Notification: false, Create: false, Profile: true, More: false }), setpannel("Profile") }} className='underline cursor-pointer'>Set Password</div>
                </div>}


                <div className="posts sm:px-5 h-fit mb-15 md:mb-0">

                    {suggested.map(( i,k) => (<div key={k}>

                        <div className="post   h-fit w-full sm:w-2/3 sm:mx-auto my-2 ">
                            <div className='h-13 px-2 flex items-center justify-between border-b-[1px] border-gray-200'>
                                <div className='flex  gap-2 items-center'>
                                    {i.profilepic ? <img className='h-7 md:h-10 rounded-full' src={`${i.profilepic}`} alt="" /> : <div className='h-10 w-10  bg-slate-600 flex items-center justify-center rounded-full text-2xl'>{i.name.split("")[0].toUpperCase()}</div>}
                                    <p className='text-sm font-semibold '>{i.username}<span className='text-gray-500 font-normal text-sm '> . 2d</span> </p>
                                </div>
                                <div className='text-3xl'>
                                    <MoreHorizIcon sx={{ color: "#6a1b9a" }} fontSize='inherit' />
                                </div>

                            </div>
                            <img className='h-fit w-full' src={`https://picsum.photos/400?random=${k}`}
                                alt={`Post ${i}`} />
                            <div className='h-fit px-1 flex items-center justify-between '>
                                <div className='flex gap-2'>
                                    <button className='text-3xl' type='button'><FavoriteTwoToneIcon sx={{ color: "#6a1b9a" }} fontSize='inherit' /></button>
                                    <button className='text-3xl' type='button'><AssistantRoundedIcon sx={{ color: "#6a1b9a" }} fontSize='inherit' /></button>
                                    <button className='text-3xl' type='button'><SendRoundedIcon sx={{ color: "#6a1b9a" }} fontSize='inherit' /></button>
                                </div>
                                <div>
                                    <button className='text-3xl' type='button'><BookmarkBorderRoundedIcon sx={{ color: "#6a1b9a" }} fontSize='inherit' /></button>
                                </div>
                            </div>
                            <div className='h-fit px-1 '>
                                <p className='font-semibold'>{i.username}</p>
                                <p>{i.bio}</p>
                            </div>

                        </div>

                        <div className='saperator bg-gray-200 w-full sm:w-2/3 sm:mx-auto h-[1px]'></div>


                    </div>))}




                </div>

            </div>

            <div className='right w-1/3 hidden lg:block  min-h-screen'>


                <div className='px-5 mt-2 flex items-center justify-between '>
                    <div className='flex items-center justify-start gap-2 cursor-pointer' onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: false, Message: false, Notification: false, Create: false, Profile: true, More: false }), setpannel("Profile") }}>
                        {session.user.image ? <img className='h-13 rounded-full' src={`${session.user.image}`} alt="" /> : <div className='h-13 w-13  bg-slate-600 flex items-center justify-center rounded-full text-2xl'>{session.user.name.split("")[0].toUpperCase()}</div>}
                        <div>
                            <p className='font-bold'>{USER.username}</p>
                            <p>{USER.name}</p>
                        </div>
                    </div>
                    <button type='button' className='hover:text-purple-500 cursor-pointer'>Switch</button>
                </div>



                <div className='px-5 my-5 flex items-center justify-between'>
                    <h4 className=' font-bold cursor-default'>Suggested for you</h4>
                    <button type='button' className='hover:text-purple-500 cursor-pointer'>See all</button>
                </div>




                <div className='px-3 mt-2 h-[80vh] overflow-y-scroll'>

                    {suggested.map((i) => (<div key={i} className=' mt-2 p-2 px-4 rounded-lg flex items-center hover:shadow-xl border-[1px] border-transparent hover:border-black justify-between '>
                        <div className='flex items-center justify-start gap-2 cursor-pointer' >
                            {i.profilepic ? <img className='h-13 rounded-full' src={`${i.profilepic}`} alt="" /> : <div className='h-13 w-13  bg-slate-600 flex items-center justify-center rounded-full text-2xl'>{i.name.split("")[0].toUpperCase()}</div>}

                            <div>
                                <p className='font-bold'>{i.username}</p>
                                <p>{i.name}</p>
                            </div>
                        </div>

                        <button type='button' className='hover:text-purple-500 cursor-pointer'>Follow</button>
                    </div>
                    ))}










                </div>
            </div>
        </>
    )
}

export default Home
