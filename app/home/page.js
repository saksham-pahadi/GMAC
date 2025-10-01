"use client"
// import React from 'react'
import { useState, useEffect } from 'react'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { useSession, signIn, signOut } from "next-auth/react"
import Profile from '@/component/Profile'
import Projects from '@/component/Projects'
import More from '@/component/More'
import Home from '@/component/Home'
import Image from 'next/image'
import CheckoutPage from '@/component/Checkout'



import * as React from 'react';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import FolderIcon from '@mui/icons-material/Folder';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ChatIcon from '@mui/icons-material/Chat';
import HomeIcon from '@mui/icons-material/Home';
import WidgetsRoundedIcon from '@mui/icons-material/WidgetsRounded';
import PersonIcon from '@mui/icons-material/Person';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import TipsAndUpdatesTwoToneIcon from '@mui/icons-material/TipsAndUpdatesTwoTone';
import ChatRoundedIcon from '@mui/icons-material/ChatRounded';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import AddToPhotosRoundedIcon from '@mui/icons-material/AddToPhotosRounded';
import ListRoundedIcon from '@mui/icons-material/ListRounded';

const HomePage = () => {
  const [value, setValue] = useState('recents');
  const { data: session } = useSession()
  const [aside, setaside] = useState(false)
  const [pannel, setpannel] = useState("Home")

  const [picture, setpicture] = useState(null)
  const [USER, setUSER] = useState({})

  const [sideOptions, setsideOptions] = useState({ Home: true, Search: false, Explore: false, Projects: false, Message: false, Notification: false, Create: false, Profile: false, More: false })



  if (!session) {
    redirect("/login")
  }

  useEffect(() => {

    const getuser = async () => {

      const UserData = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/fetchuser/${session.user.email}`)
      const User = await UserData.json()
      setUSER(User.getuser[0])
      setpicture(User.getuser[0].profilepic)



      return User.getuser[0];

    }

    getuser()

  }, [])

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  // console.log(session.user.image)



  return (<>



    <div className='md:h-screen font-sans  min-h-screen flex flex-col  md:flex-row w-full bg-purple-300  '>

      <div className='sidebar   h-screen w-auto  hidden md:flex  flex-col md:flex-row items-start  bg-green-300'>









        <aside id="sidebar-multi-level-sidebar" className={` ${aside ? "absolute  top-39  md:static" : "absolute -translate-x-full md:translate-x-0  md:static"}  z-4 w-full  md:w-fit lg:w-64 h-full md:h-screen transition-transform `} aria-label="Sidebar">
          <div className="h-screen px-3 py-4 text-black  bg-gray-300  ">

            <ul className="flex flex-col  space-y-2 font-medium">
              <div className="logo hidden lg:block  h-15 mb-3">
                <img className='h-15 z-5 ' src="GMAC.png" alt="" />
                <div className="bg-black opacity-30 relative rotate-x-[75deg] blur-md left-6 h-10 w-15 rounded-[200px] -top-4 z-4">

                </div>
              </div>
              <div className="logo  lg:hidden  h-15 mb-3">
                <h1 className='font-bold font-sans'>GMAC</h1>
              </div>





              <div className="flex items-center justify-center lg:justify-start lg:p-2 text-gray-900 rounded-lg  cursor-default">
                {session.user.image ? <img className='h-10 w-10 rounded-full' src={`${picture}`} alt="" /> : <div className='h-10 w-10 lg:h-[15%] lg:w-[15%]  bg-slate-600 flex items-center justify-center rounded-full text-2xl'>{session.user.name.split("")[0].toUpperCase()}</div>}
                <span className="ms-3 hidden font-bold lg:flex">{session.user.name}</span>
              </div>
              <div className='bg-gray-200 h-[1px]'>

              </div>

              <button onClick={() => { setsideOptions({ Home: true, Search: false, Explore: false, Projects: false, Message: false, Notification: false, Create: false, Profile: false, More: false }), setpannel("Home") }}>
                <Link href="#" className={`flex items-center justify-center p-2 text-gray-900 rounded-lg  hover:bg-purple-600 hover:text-white ${sideOptions.Home ? "bg-purple-600 text-white" : ""} group`}>
                  <HomeIcon />
                  <span className="flex-1 ms-3 whitespace-nowrap text-left hidden lg:flex">Home</span>
                </Link>
              </button>

              <button onClick={() => { setsideOptions({ Home: false, Search: true, Explore: false, Projects: false, Message: false, Notification: false, Create: false, Profile: false, More: false }), setpannel("Search") }}>
                <Link href="#" className={`flex items-center justify-center p-2 text-gray-900 rounded-lg  hover:bg-purple-600 hover:text-white ${sideOptions.Search ? "bg-purple-600 text-white" : ""} group`}>
                  <SearchRoundedIcon />
                  <span className="flex-1 ms-3 whitespace-nowrap text-left hidden lg:flex">Search</span>
                </Link>
              </button>

              <button onClick={() => { setsideOptions({ Home: false, Search: false, Explore: true, Projects: false, Message: false, Notification: false, Create: false, Profile: false, More: false }), setpannel("Explore") }}>
                <Link href="#" className={`flex items-center justify-center p-2 text-gray-900 rounded-lg  hover:bg-purple-600 hover:text-white ${sideOptions.Explore ? "bg-purple-600 text-white" : ""} group`}>
                  <ExploreRoundedIcon />
                  <span className="flex-1 ms-3 whitespace-nowrap text-left hidden lg:flex">Explore</span>
                </Link>
              </button>

              <button onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: true, Message: false, Notification: false, Create: false, Profile: false, More: false }), setpannel("Projects") }}>
                <Link href="#" className={`flex items-center justify-center p-2 text-gray-900 rounded-lg  hover:bg-purple-600 hover:text-white ${sideOptions.Projects ? "bg-purple-600 text-white" : ""} group`}>
                  <TipsAndUpdatesTwoToneIcon />
                  <span className="flex-1 ms-3 whitespace-nowrap text-left hidden lg:flex">Projects</span>
                </Link>
              </button>

              <button onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: false, Message: true, Notification: false, Create: false, Profile: false, More: false }), setpannel("Message") }}>
                <Link href="#" className={`flex items-center justify-center p-2 text-gray-900 rounded-lg  hover:bg-purple-600 hover:text-white ${sideOptions.Message ? "bg-purple-600 text-white" : ""} group`}>
                  <ChatRoundedIcon />
                  <span className="flex-1 ms-3 whitespace-nowrap text-left hidden lg:flex">Message</span>
                </Link>
              </button>
              <button onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: false, Message: false, Notification: true, Create: false, Profile: false, More: false }), setpannel("Notification") }}>
                <Link href="#" className={`flex items-center justify-center p-2 text-gray-900 rounded-lg  hover:bg-purple-600 hover:text-white ${sideOptions.Notification ? "bg-purple-600 text-white" : ""} group`}>
                  <FavoriteBorderRoundedIcon />
                  <span className="flex-1 ms-3 whitespace-nowrap text-left hidden lg:flex">Notification</span>
                </Link>
              </button>
              <button onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: false, Message: false, Notification: false, Create: true, Profile: false, More: false }), setpannel("Create") }}>
                <Link href="#" className={`flex items-center justify-center p-2 text-gray-900 rounded-lg  hover:bg-purple-600 hover:text-white ${sideOptions.Create ? "bg-purple-600 text-white" : ""} group`}>
                  <AddToPhotosRoundedIcon />
                  <span className="flex-1 ms-3 whitespace-nowrap text-left hidden lg:flex">Create</span>
                </Link>
              </button>
              <button onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: false, Message: false, Notification: false, Create: false, Profile: true, More: false }), setpannel("Profile") }}>
                <Link href="#" className={`flex items-center justify-center p-2 text-gray-900 rounded-lg  hover:bg-purple-600 hover:text-white ${sideOptions.Profile ? "bg-purple-600 text-white" : ""} group`}>
                  <PersonIcon />
                  <span className="flex-1 ms-3 whitespace-nowrap text-left hidden lg:flex">Profile</span>
                </Link>
              </button>

              <button onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: false, Message: false, Notification: false, Create: false, Profile: false, More: true }), setpannel("More") }} >
                <Link href="#" className={`flex items-center justify-center lg:justify-start p-2 text-gray-900 rounded-lg  hover:bg-purple-600 hover:text-white ${sideOptions.More ? "bg-purple-600 text-white" : ""} group`}>
                  <ListRoundedIcon />
                  <span className="hidden lg:flex ms-3 whitespace-nowrap text-left">More</span>
                </Link>
              </button>







            </ul>
          </div>
        </aside>



      </div>

      <div className='w-full   bg-white'>
        {/* <h2 className='text-xl font-bold  w-full pt-1 pl-2 flex items-center text-white bg-purple-600'>{pannel.toUpperCase()}</h2> */}


















        {pannel == "Home" && <div className=" flex h-screen overflow-scroll no-scrollbar ">

         <Home USER={USER} />

        </div>}

        {pannel == "Search" && <div className="p-4 ">
          Search

        </div>}

        {pannel == "Explore" && <div className="p-4 ">
          Explore

        </div>}

        {pannel == "Profile" && <div className="   h-screen overflow-scroll no-scrollbar ">
          <Profile
            Username={USER} />

        </div>}

        {pannel == "Projects" && <div className="p-4">
          <Projects />

        </div>}
        {pannel == "Message" && <div className="p-4  ">
          Message

        </div>}
        {pannel == "Notification" && <div className="p-4  ">
          Notification

        </div>}
        {pannel == "Create" && <div className="p-4  ">
          Create

        </div>}



        {/* Kanban  */}

        {pannel == "More" && <div className="p-4  ">
          More
          <button className='m-2 p-2 rounded-lg bg-red-200' onClick={() => { signOut() }}>Logout</button>
          <More USER={USER} setUSER={setUSER} picture={picture} setpicture={setpicture} />

        </div>}











        {pannel == "logout" && <div className="flex justify-center items-center h-[80vh] text-black ">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-lg font-bold mb-4">Confirm Logout</h2>
            <p className="mb-4">Do you really want to log out?</p>
            <div className="flex gap-4">
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="bg-red-500  px-4 py-2 rounded"
              >
                Yes, Logout
              </button>
              <button
                onClick={() => setpannel("pannel")}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
        }
      </div>

    </div>



    {/* Bottom Navigation  */}
    {/* <div className='md:hidden fixed bottom-0 w-full bg-red-200'>
      <BottomNavigation value={value} onChange={handleChange}>
        <BottomNavigationAction
          label="Recents"
          value="recents"
          icon={<RestoreIcon />}
        />
        <BottomNavigationAction
          label="Favorites"
          value="favorites"
          icon={<FavoriteIcon />}
        />
        <BottomNavigationAction
          label="Nearby"
          value="nearby"
          icon={<LocationOnIcon />}
        />
        <BottomNavigationAction
          label="chat"
          value="chat"
          icon={<ChatIcon />}
        />
        <BottomNavigationAction
          label="home"
          value="home"
          icon={<ChatIcon />}
        />
        <BottomNavigationAction label="Folder" value="folder" icon={<FolderIcon />} />
      </BottomNavigation>

    </div> */}



    {/* <div className="md:hidden fixed bottom-0 w-full bg-red-200">
  <BottomNavigation
    value={value}
    onChange={handleChange}
    sx={{
      display: "flex",
    }}
  >
    <BottomNavigationAction
      label="Recents"
      value="recents"
      icon={<RestoreIcon />}
      sx={{ flex: 1, minWidth: 0 }}
    />
    <BottomNavigationAction
      label="Favorites"
      value="favorites"
      icon={<FavoriteIcon />}
      sx={{ flex: 1, minWidth: 0 }}
    />
    <BottomNavigationAction
      label="Nearby"
      value="nearby"
      icon={<LocationOnIcon />}
      sx={{ flex: 1, minWidth: 0 }}
    />
    <BottomNavigationAction
      label="Chat"
      value="chat"
      icon={<ChatIcon />}
      sx={{ flex: 1, minWidth: 0 }}
    />
    <BottomNavigationAction
      label="Home"
      value="home"
      icon={<ChatIcon />}
      sx={{ flex: 1, minWidth: 0 }}
    />
    <BottomNavigationAction
      label="Folder"
      value="folder"
      icon={<FolderIcon />}
      sx={{ flex: 1, minWidth: 0 }}
    />
  </BottomNavigation>
</div> */}

    {/* <div className="md:hidden fixed bottom-0 w-full bg-red-200">
  <BottomNavigation
    value={value}
    onChange={handleChange}
    sx={{
      display: "flex",
    }}
  >
    <BottomNavigationAction
      label="Recents"
      value="recents"
      icon={<RestoreIcon />}
      sx={{
        flex: 1,
        minWidth: 0,
        "& .MuiBottomNavigationAction-label": {
          fontSize: "0.65rem", // smaller font size
        },
      }}
    />
    <BottomNavigationAction
      label="Favorites"
      value="favorites"
      icon={<FavoriteIcon />}
      sx={{
        flex: 1,
        minWidth: 0,
        "& .MuiBottomNavigationAction-label": {
          fontSize: "0.65rem",
        },
      }}
    />
    <BottomNavigationAction
      label="Nearby"
      value="nearby"
      icon={<LocationOnIcon />}
      sx={{
        flex: 1,
        minWidth: 0,
        "& .MuiBottomNavigationAction-label": {
          fontSize: "0.65rem",
        },
      }}
    />
    <BottomNavigationAction
      label="Chat"
      value="chat"
      icon={<ChatIcon />}
      sx={{
        flex: 1,
        minWidth: 0,
        "& .MuiBottomNavigationAction-label": {
          fontSize: "0.65rem",
        },
      }}
    />
    <BottomNavigationAction
      label="Home"
      value="home"
      icon={<ChatIcon />}
      sx={{
        flex: 1,
        minWidth: 0,
        "& .MuiBottomNavigationAction-label": {
          fontSize: "0.65rem",
        },
      }}
    />
    <BottomNavigationAction
      label="Folder"
      value="folder"
      icon={<FolderIcon />}
      sx={{
        flex: 1,
        minWidth: 0,
        "& .MuiBottomNavigationAction-label": {
          fontSize: "0.65rem",
        },
      }}
    />
  </BottomNavigation>
</div> */}

    <div className="md:hidden fixed bottom-0 w-full">
      <BottomNavigation
        value={value}
        onChange={handleChange}
        sx={{
          display: "flex",
          minHeight: 50, // compact height
          bgcolor: "white",
        }}
      >
        <BottomNavigationAction
          label="Home"
          value="Home"
          onClick={() => { setsideOptions({ Home: true, Search: false, Explore: false, Projects: false, Message: false, Notification: false, Create: false, Profile: false, More: false }), setpannel("Home") }}
          icon={<HomeIcon />}
          sx={{
            flex: 1,
            minWidth: 0,
            color: "#6a1b9a", // default = dark purple
            "&.Mui-selected": {
              color: "purple", // active = lighter purple
            },
            "& .MuiBottomNavigationAction-label": {
              fontSize: "0.65rem",
            },
          }}
        />
        <BottomNavigationAction
          label="Explore"
          value="Explore"
          onClick={() => { setsideOptions({ Home: false, Search: false, Explore: true, Projects: false, Message: false, Notification: false, Create: false, Profile: false, More: false }), setpannel("Explore") }}
          icon={<ExploreRoundedIcon />}
          sx={{
            flex: 1,
            minWidth: 0,
            color: "#6a1b9a",
            "&.Mui-selected": {
              color: "purple",
            },
            "& .MuiBottomNavigationAction-label": {
              fontSize: "0.65rem",
            },
          }}
        />
        <BottomNavigationAction
          label="Projects"
          value="Projects"
          onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: true, Message: false, Notification: false, Create: false, Profile: false, More: false }), setpannel("Projects") }}
          icon={<TipsAndUpdatesTwoToneIcon />}
          sx={{
            flex: 1,
            minWidth: 0,
            color: "#6a1b9a",
            "&.Mui-selected": {
              color: "purple",
            },
            "& .MuiBottomNavigationAction-label": {
              fontSize: "0.65rem",
            },
          }}
        />
        <BottomNavigationAction
          label="Create"
          value="Create"
          onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: false, Message: false, Notification: false, Create: true, Profile: false, More: false }), setpannel("Create") }}
          icon={<AddToPhotosRoundedIcon />}
          sx={{
            flex: 1,
            minWidth: 0,
            color: "#6a1b9a",
            "&.Mui-selected": {
              color: "purple",
            },
            "& .MuiBottomNavigationAction-label": {
              fontSize: "0.65rem",
            },
          }}
        />
        <BottomNavigationAction
          label="Message"
          value="Message"
          onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: false, Message: true, Notification: false, Create: false, Profile: false, More: false }), setpannel("Message") }}
          icon={<ChatRoundedIcon />}
          sx={{
            flex: 1,
            minWidth: 0,
            color: "#6a1b9a",
            "&.Mui-selected": {
              color: "purple",
            },
            "& .MuiBottomNavigationAction-label": {
              fontSize: "0.65rem",
            },
          }}
        />
        <BottomNavigationAction
          label="Profile"
          value="Profile"
          onClick={() => { setsideOptions({ Home: false, Search: false, Explore: false, Projects: false, Message: false, Notification: false, Create: false, Profile: true, More: false }), setpannel("Profile") }}
          icon={<PersonIcon />}
          sx={{
            flex: 1,
            minWidth: 0,
            color: "#6a1b9a",
            "&.Mui-selected": {
              color: "purple",
            },
            "& .MuiBottomNavigationAction-label": {
              fontSize: "0.65rem",
            },
          }}
        />
      </BottomNavigation>
    </div>




  </>)
}

export default HomePage

