"use client"

import Link from "next/link"

interface links {
    Home? : () => void
    Recipes? : () => void
}


const Footer_Links:React.FC<links> = ({Home , Recipes}) => {


    return (
        
        <div className="xl:w-[25%] mm:w-full flex flex-col xl:my-0 mm:my-10">

            <p className="p-1 font-Capra text-[#d9d9d9] text-2xl">Quick Links</p>

            <div className="w-full flex flex-col mt-4">
                <Link className="p-1 font-Poppins text-[#6a7282] hover:text-white hover:cursor-pointer" href="/">Home</Link>
                <Link className="p-1 font-Poppins text-[#6a7282] hover:text-white cursor-pointer mt-2" href="/blogs">Blogs</Link>
            </div>
        </div>
    )
}



export default Footer_Links;