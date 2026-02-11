import { LuBriefcaseBusiness } from "react-icons/lu";
import { IoMdCheckmark } from "react-icons/io";
import { MdVerified } from "react-icons/md";
import certicate from "../assets/certificate.png";



function Section8() {
    return (<>

        {/* whole container */}
        <div className="p-4 mt-6 md:p-6">

            {/* wrap container */}
            <div className="grid grid-col gap-7 || md:grid md:grid-cols-2 md:gap-40 || lg:gap-100 lg:border lg:rounded-md lg:border-gray-300 lg:px-5 lg:pt-5 lg:pb-0 || xl:p-10 xl:gap-150">


                {/* when screen in medium widht */}
                <div className="md:flex md:flex-col md:w-100 md:gap-5 md:mt-2.5 || lg:w-170 || xl:w-200 xl:mt-7 ">
                    {/* title container */}
                    <div className="text-center || md:flex flex-row gap-2 items-center || mb-5 || md:mb-1">
                        <div className="flex justify-center">
                            <LuBriefcaseBusiness className="text-2xl text-blue-500 || xl:text-4xl || lg:text-3xl || md:text-2xl " />
                        </div>
                        <div>
                            <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">High Demand Job Awaits For You</h1>
                            <p className="text-gray-600 || md:hidden ||">Lorem ipsum dolor</p>
                        </div>
                    </div>

                    {/* cards container */}
                    <div className="grid grid-col-1 gap-3 || md:grid md:grid-cols-3 md:w-105 || lg:w-165 || xl:w-200">

                        {/* card1 */}
                        <div className="flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3 || md:p-1 || lg:p-2 || xl:p-3">
                            <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                            <h1 className="md:text-xs || lg:text-sm">Basic Computer Knowledge</h1>
                        </div>

                        {/* card2 */}
                        <div className="flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3 || md:p-1 || lg:p-2 || xl:p-3 ">
                            <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                            <h1 className="md:text-xs || lg:text-sm">Ready To Learn New Skills</h1>
                        </div>

                        {/* card3 */}
                        <div className="flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3 || md:p-1 || lg:p-2 || xl:p-3">
                            <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                            <h1 className="md:text-xs || lg:text-sm">Written Proficiency In English</h1>
                        </div>

                        {/* card4 */}
                        <div className=" hidden flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3 || md:flex md:p-1 || lg:p-2 || xl:p-3">
                            <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                            <h1 className="md:text-xs || lg:text-sm">Anyone Above 14 Years Of Age</h1>
                        </div>


                        {/* card5 */}
                        <div className=" hidden flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3 || md:flex md:p-1 || lg:p-2 || xl:p-3">
                            <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                            <h1 className="md:text-xs || lg:text-sm">Communication Proficiency</h1>
                        </div>


                    </div>

                    {/* title container 2 */}
                    <div className="md:text-left md:flex flex-col md:gap-5 || hidden">
                        <div className="flex justify-left gap-2 items-center">
                            <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Get Certified</h1>
                            <MdVerified className="text-2xl text-blue-700 || xl:text-4xl || lg:text-3xl || md:text-2xl " />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm || xl:text-xl || lg:text-md || md:text-md || lg:text-sm lg:w-140 || xl:w-190 xl:text-sm ">Complete the course, submit assignments, and earn a prestigious certification, solidifying your mastery in digital marketing</p>
                        </div>
                    </div>

                    {/* button */}
                    <div>
                        <button className="md:flex  md:w-50 md:justify-center bg-blue-800 w-full text-white px-5 py-3 border rounded-lg || hidden || hover:border hover:bg-white hover:text-blue-800">Enroll Now</button>
                    </div>
                </div>


                {/* below container */}
                <div className="grid grid-col gap-5 text-center || md:grid md:grid-col md:w-70 || lg:w-70 lg:mt-3 || xl:w-80 ">

                    {/* title container 2 */}
                    <div className="text-center flex flex-col gap-5 || md:hidden">
                        <div className="flex justify-center gap-2 items-center">
                            <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Get Certified</h1>
                            <MdVerified className="text-2xl text-blue-700 || xl:text-4xl || lg:text-3xl || md:text-2xl " />
                        </div>
                        <div>

                            <p className="text-gray-600 text-sm || xl:text-xl || lg:text-lg ||">Complete the course, submit assignments, and earn a prestigious certification, solidifying your mastery in digital marketing</p>
                        </div>
                    </div>

                    {/* certificate image */}
                    <div>
                        <img className="border-none w-full " src={certicate} alt="" />
                    </div>

                    {/* button */}
                    <div>
                        <button className="bg-blue-800 w-full text-white px-5 py-3 border rounded-lg || md:hidden">Enroll Now</button>
                    </div>

                </div>

            </div>
        </div>
    </>);
}
export default Section8;