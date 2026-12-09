import { useRouter } from "next/navigation";

const Buttons = () => {

    const router = useRouter();

    const render_all_recipe = () => {
        router.push("/all_recipe")
    }

    return (
        <div className="flex mt-10 xl:ml-121 mm:ml-10">

            <button className="flex cursor-pointer border-2 xl:border-[#16a34a] mm:border-[#B85C38] rounded-full p-0.5" onClick={render_all_recipe}>
                <div className="flex xl:bg-[#16a34a] mm:bg-[#B85C38] rounded-full justify-center">
                    <p className="text-white font-Poppins cursor-pointer px-6 py-1">Browse</p>   
                </div>
            </button>

            {/* <div className="w-[40%] relative">
                <div className="w-full border-2 border-[#16a34a] rounded-full bg-white p-5" />
                <div className="w-[95%] absolute bg-[#16a34a] rounded-full top-1 left-1 p-1.5 flex justify-center">
                    <button type="button" className="text-white font-Poppins">Tutorials</button>
                </div>
            </div> */}

        </div>
    )
}



export default Buttons;