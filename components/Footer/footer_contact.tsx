import email from "@/public/Images/email.png";
import contact from "@/public/Images/contact.png"
import Image from "next/image";

const Footer_Contact = () => {

    return (
        <div className="xl:w-[25%] mm:w-full">

            <p className="p-1 font-Capra text-[#d9d9d9] text-2xl">Contact Us</p>

            <div className="flex flex-col mt-6">
                <div className="flex items-center">
                    <Image src={email} alt="Email" className="p-1 w-8" />
                    <p className="font-Poppins text-[#6a7282] pl-2">abc@gmail.com</p>
                </div>

                <div className="flex mt-2 items-center">
                    <Image src={contact} alt="Email" className="p-1 w-8"/>
                    <p className="font-Poppins text-[#6a7282] pl-1">+91-xxxxx000000</p>
                </div>
            </div>

        </div>
    )
}



export default Footer_Contact;