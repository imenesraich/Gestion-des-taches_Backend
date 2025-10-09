import React from 'react'
import { BsListTask,BsBell  } from "react-icons/bs";
import { FaRegBell } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { FiLogOut } from "react-icons/fi";
import { MdOutlineAccountCircle } from "react-icons/md";

export const SideBarData= [
    {
        title:"Home",
        Icon:<BsListTask />,
        Link:"/Tasks",
    },
    {
        title:"Profil",
        Icon:<MdOutlineAccountCircle />,
        Link:"/profil",
    },
    // {
    //     title:"Setting",
    //     Icon:<IoSettingsOutline />,
    //     Link:"/",
    // },
      {
        title:"Se deconnecter",
        Icon: <FiLogOut />,
        Link:"/Tasks",
    }
    
] 


