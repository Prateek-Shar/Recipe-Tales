"use client"

import Link from "next/link";
import Image from "next/image";
import blog from "@/public/Images/blog.png"
import { useRef } from "react";

const Links = () => {

    const blogBorder = useRef<HTMLDivElement>(null)

    const change = () => {

        if(blogBorder.current) {
            blogBorder.current.style.borderBottomColor = "#16a34a";
        }
    }

    const defaultColor = () => {
        if(blogBorder.current) {
            blogBorder.current.style.borderBottomColor = "#364153";
        }
    }

    return (

        <div className="xl:flex mm:hidden justify-center items-center xl:ml-30 mm:ml-0 hover:cursor-pointer border-b-2 border-gray-700 rounded-full pb-0.5" ref={blogBorder} onMouseEnter={change} onMouseLeave={defaultColor}>
            <Image src={blog} alt="Blog Iamge" className="w-6 ml-2 p-0.5" />

            <Link className="font-Poppins xl:pl-3 mm:pl-0 mr-3" href="/blogs">Blogs</Link>
        </div>
    )
}


export default Links;