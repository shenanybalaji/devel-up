import { CiClock1 } from "react-icons/ci";
import { IoTvOutline } from "react-icons/io5";
import { IoLanguageOutline } from "react-icons/io5";
import { GoShareAndroid } from "react-icons/go";
import { IoLocationOutline } from "react-icons/io5";
import { LuCalendarDays } from "react-icons/lu";
import { MdKeyboardArrowDown } from "react-icons/md";
import hero  from '../assets/hero img.png';





function Hero() {
    return (<>
        <div className="p-4 md:p-4 lg:p-7 xl:p-10 || md:mb-5">

            {/* breadcrumbs container */}
            <div className="mb-5">
                <h1 className="text-sm xl:text-xl cursor-pointer"><span className="text-gray-400">Jobs</span> > Digital Marketing</h1>
            </div>

            {/* main content of the hero */}
            <div className="flex flex-col gap-3 sm:gap-2 md:gap-2 lg:gap-5 xl:gap-10 sm:flex-row-reverse lg:flex-row-reverse xl:flex-row-reverse md:flex-row-reverse">

                {/* image container */}
                <div>
                    <img className="w-full sm:w-120 md:w-180" src={hero} alt="" />
                </div>

                {/* content below image */}
                <div className="lg:mt-6 sm:mt-1 md:mt-1.5 xl:mt-10 lg:w-110 xl:w-170">

                    {/* main text */}
                    <div className="flex flex-col gap-2.5 md:gap-2 lg:gap-6 xl:gap-8">
                        <h1 className="text-lg font-medium md:text-2xl lg:text-3xl xl:text-5xl xl:font-medium ">Post Graduate Certification in Digital Marketing & Analytics</h1>
                        <p className="text-gray-600 md:text-lg lg:w-120 xl:text-3xl ">We are seeking a confident and enthusiastic Telesales Executive to join our growing team. </p>
                    </div>

                    {/* boxes */}
                    <div className="flex gap-2 items-center my-5 md:my-3 sm:my-2 lg:my-6 text-sm sm:w-81 md:w-90 md:text-md lg:w-100 lg:text-md xl:w-130 xl:text-xl xl:my-7">
                        {/* 12hours */}
                        <div className="border rounded-md px-1 py-1 grow basis-22 border-gray-300 sm:p-2 xl:p-3">
                            <h1 className="flex items-center gap-0.5 lg:gap-2 justify-center"><CiClock1 />12 Hours</h1>
                        </div>

                        {/* hybrid */}
                        <div className="border rounded-md px-1 py-1 grow basis-20 border-gray-300 sm:p-2 xl:p-3">
                            <h1 className="flex items-center gap-0.5 lg:gap-2 justify-center"><IoTvOutline />Hybrid</h1>
                        </div>

                        {/* language */}
                        <div className="border rounded-md px-1 py-1 grow basis-20 border-gray-300 sm:p-2 xl:p-3">
                            <h1 className="flex items-center gap-0.5 lg:gap-2 justify-center"><IoLanguageOutline />kannada</h1>
                        </div>

                        {/* share */}
                        <div className="border rounded-md px-1 py-1 text-blue-700 grow basis-7 sm:p-2 lg:px-3 xl:p-3">
                            <h1 className="flex items-center gap-0.5 lg:gap-2 text-lg sm:text-md md:text-sm lg:text-md xl:text-lg justify-center"><span className="hidden md:flex lg:flex">Share</span><GoShareAndroid className="lg:text-xl" /></h1>
                        </div>
                    </div>

                    {/* input box container */}
                    <div className="flex flex-col gap-2 md:gap-4 lg:gap-5 mb-5 lg:mb-8 xl:mb-8">

                        {/* label of container */}
                        <h1 className="text-sm md:inline-flex lg:text-md xl:text-xl">View Upcoming Details</h1>

                        {/* input box */}
                        <div className="flex flex-col gap-2 sm:flex-row sm:w-80 md:flex-row md:w-80 lg:w-110 xl:w-170 xl:pr-15">

                            {/* location */}
                            <div className="flex flex-col gap-2.5 sm:grow md:grow">
                                <h1 className="flex items-center gap-1 lg:text-lg xl:text-2xl"><IoLocationOutline />Location</h1>

                                {/* input box1 */}
                                <div className="relative xl:text-2xl">
                                    <select name="location" className="appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-400 border border-gray-300 w-full p-2.5 sm:p-1.5 lg:p-3 xl:p-4">
                                        <option>Select Location</option>
                                        <option value="chennai" className="text-black">Chennai</option>
                                        <option value="trichy" className="text-black">Trichy</option>
                                        <option value="madurai" className="text-black">Madurai</option>
                                        <option value="thanjvaur" className="text-black">Thanjvaur</option>
                                    </select>

                                    <div className="absolute inset-y-0 right-3 md:right-1.5 xl:right-3 xl:text-2xl flex text-lg items-center pointer-events-none text-gray-500">
                                        <MdKeyboardArrowDown />
                                    </div>
                                </div>
                            </div>

                            {/* batch details */}
                            <div className="flex flex-col gap-2.5 sm:grow md:grow">
                                <h1 className="flex items-center gap-1 lg:text-lg xl:text-2xl"><LuCalendarDays />Batch Details</h1>


                                {/* input box2 */}
                                <div className="relative xl:text-2xl">
                                    <select name="location" className="appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-400 border border-gray-300 w-full p-2.5 sm:p-1.5 lg:p-3 xl:p-4">
                                        <option>Select Batch</option>
                                        <option value="january" className="text-black">January</option>
                                        <option value="feburary" className="text-black">Feburary</option>
                                        <option value="march" className="text-black">Mrch</option>
                                        <option value="april" className="text-black">April</option>
                                    </select>

                                    <div className="absolute inset-y-0 right-3 md:right-1.5 xl:right-3 xl:text-2xl flex text-lg items-center pointer-events-none text-gray-500">
                                        <MdKeyboardArrowDown />
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* buttons */}
                    <div className="flex gap-3 md:w-80 lg:w-80">

                        {/* enrol btn */}
                        <button className="bg-blue-800 text-white border rounded-md px-5 py-3 md:px-2 md:py-2 lg:py-3 xl:py-4 xl:text-xl grow hover:bg-blue-900 hover:text-white md:basis-30">
                            Enroll Now
                        </button>

                        {/* book btn */}
                        <button className="bg-white text-blue-800 border rounded-md px-5 py-3 md:px-2 md:py-2 lg:py-3 xl:py-4 xl:text-xl grow hover:bg-gray-100 hover:text-black md:basis-20">
                            Book Demo
                        </button>
                    </div>

                </div>

            </div>
        </div>
    </>);

}
export default Hero;