"use client"

import Image from "next/image";
import navbar_logo from "@/public/Images/logo.png"


const Footer_Intro = () => {

    
    return (
        
        <div className="xl:w-[30%] mm:w-full flex flex-col">

            <div className="flex items-center">
                <Image src={navbar_logo} alt="Logo Image" className="w-9" />
                <p className="pl-2 font-Capra text-[#d9d9d9] text-2xl">TastyTales</p>
            </div>

            <div className="flex mt-7">
                <p className="font-Poppins text-[#6a7282] px-1">Bringing delicious recipes to your kitchen. Our mission is to inspire home cooks of all levels</p>
            </div>

        </div>

    )
}



export default Footer_Intro;