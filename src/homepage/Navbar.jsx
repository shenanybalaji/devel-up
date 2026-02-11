import { BsFileEarmarkPerson } from "react-icons/bs";
import { LuBriefcaseBusiness } from "react-icons/lu";
import { LuSquarePlay } from "react-icons/lu";
import logo from "../assets/logo.png"; 


function Navbar() {
    return (<>
        <div className="sticky top-0 left-0 z-20">
            <div className="bg-blue-700 p-3 pl-5 flex justify-between items-center lg:p-4 lg:pl-15 shadow-xl">

                <img className="w-25 h-6 md:mt-1 md:w-30 md:h-8 lg:w-35 lg:h-9" src={logo} alt="" />

                <div className="flex flex-row gap-7 items-center md:gap-3">
                    <div className="md:flex hidden items-center" >
                        <ul className="flex flex-row gap-5 text-white lg:text-lg lg:h-15 md:gap-1">
                            <li className="border-transparent p-4 hover:border-b-2 border-white " ><a href="" className="flex flex-row  items-center gap-1"><BsFileEarmarkPerson/>Resume Builder</a></li>
                            <li className="border-transparent p-4 hover:border-b-2 border-white"><a href="" className="flex flex-row items-center gap-1"><LuBriefcaseBusiness/>Jobs</a></li>
                            <li className="border-transparent p-4 hover:border-b-2 border-white"><a href="" className="flex flex-row items-center gap-1"><LuSquarePlay/>Courses</a></li>
                        </ul>
                    </div>
                    <button className="bg-white border-none rounded-md text-black px-2.5 text-md  md:px-4 md:py-1 md:mt-0.5 lg:px-6 lg:text-xl lg:py-1 lg:h-10 hover:text-blue-700">Sign In</button>
                </div>
            </div>
        </div>
    </>);

}
export default Navbar;