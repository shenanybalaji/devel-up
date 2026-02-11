import { IoPlaySharp } from "react-icons/io5";
import { GoPerson } from "react-icons/go";
import { LuBriefcaseBusiness } from "react-icons/lu";
import { LuBadgeIndianRupee } from "react-icons/lu";
import { FiTrendingUp } from "react-icons/fi";
import { LuHandshake } from "react-icons/lu";
import mainimg from "../assets/section1img.png";


function Section1() {
    return (<>
        <div className="p-4 || lg:p-7 || xl:p-10">

            {/* wrap container */}
            <div className="flex flex-col gap-4 || md:flex-row gap-5 || xl:gap-15">

                {/* image container */}
                <div className="relative z-1 ||">
                    <img className="border-none rounded-lg ||" src={mainimg} alt="" />
                    <IoPlaySharp className="absolute right-1/2 top-1/2 translate-x-1/2 text-gray-800 z-10 text-4xl self-center border-none rounded-full p-2 bg-white || xl:text-6xl xl:p-3 " />
                </div>

                {/* text container */}
                <div className="flex flex-col gap-5 || xl:mt-4 xl:gap-1 || md:gap-3 || lg:gap-5">

                    {/* heading of text */}
                    <div className="flex flex-col gap-3 || xl:mb-7 xl:gap-4 || md:gap-1">
                        <h1 className="text-md font-medium || lg:text-xl || xl:text-4xl">Why choose Digital Academy 360?</h1>
                        <p className="text-xs font-light || lg:text-sm || xl:text-xl xl:w-120">We providing world class reusable components that help's you to 10x your speed.</p>
                    </div>

                    {/* grid container */}
                    <div className="flex flex-col gap-3 || xl:gap-10 || xl:w-160 || md:gap-2 || lg:gap-3">

                        {/* grid 1 */}
                        <div>
                            {/* card1 */}
                            <div className="flex flex-row gap-3 items-center border rounded-lg border-gray-200 p-2 || xl:p-6">

                                {/* icon */}
                                <div>
                                    <GoPerson className="text-white border-none rounded-md bg-blue-800 text-5xl p-3 || xl:text-6xl xl:p-3 || md:p-1 md:text-4xl || lg:text-5xl lg:p-3" />
                                </div>

                                {/* details */}
                                <div>
                                    <h1 className="text-lg font-medium || xl:text-2xl || md:text-sm || lg:text-lg">50,000+</h1>
                                    <p className="text-sm || xl:text-lg || md:text-xs || lg:text-sm">Students Trained</p>
                                </div>
                            </div>
                        </div>

                        {/* grid 2 */}
                        <div className="xl:grid xl:grid-cols-2 xl:gap-10 || lg:grid lg:grid-col-1 lg:gap-3 || grid grid-col-1 gap-3 ||md:grid md:grid-col-1 md:gap-2 ||lg:grid lg:grid-col-1 lg:gap-3 ">
                            {/* card2 */}
                            <div className="flex flex-row gap-3 items-center border rounded-lg border-gray-200 p-2 || xl:p-6">

                                {/* icon */}
                                <div>
                                    <LuBriefcaseBusiness className="text-white border-none rounded-md bg-blue-800 text-5xl p-3 || xl:text-6xl xl:p-3 || md:p-1 md:text-4xl || lg:text-5xl lg:p-3" />
                                </div>

                                {/* details */}
                                <div>
                                    <h1 className="text-lg font-medium || xl:text-2xl || md:text-sm || lg:text-lg">98%</h1>
                                    <p className="text-sm || xl:text-lg || md:text-xs || lg:text-sm">Placement Record</p>
                                </div>
                            </div>

                            {/* card3 */}
                            <div className="flex flex-row gap-3 items-center border rounded-lg border-gray-200 p-2 || xl:p-6">

                                {/* icon */}
                                <div>
                                    <LuBadgeIndianRupee className="text-white border-none rounded-md bg-blue-800 text-5xl p-3 || xl:text-6xl xl:p-3 || md:p-1 md:text-4xl || lg:text-5xl lg:p-3" />
                                </div>

                                {/* details */}
                                <div>
                                    <h1 className="text-lg font-medium || xl:text-2xl || md:text-sm || lg:text-lg">18 LPA</h1>
                                    <p className="text-sm || xl:text-lg || md:text-xs || lg:text-sm">Highesty CTC</p>
                                </div>
                            </div>
                        </div>

                        {/* grid 3 */}
                        <div className="xl:grid xl:grid-cols-2 xl:gap-10 || lg:grid lg:grid-col-1 lg:gap-3 || grid grid-col-1 gap-3 ||md:grid md:grid-col-1 md:gap-2 ||lg:grid lg:grid-col-1 lg:gap-3">
                            {/* card4 */}
                            <div className="flex flex-row gap-3 items-center border rounded-lg border-gray-200 p-2 || xl:p-6">

                                {/* icon */}
                                <div>
                                    <FiTrendingUp className="text-white border-none rounded-md bg-blue-800 text-5xl p-3 || xl:text-6xl xl:p-3 || md:p-1 md:text-4xl || lg:text-5xl lg:p-3" />
                                </div>

                                {/* details */}
                                <div>
                                    <h1 className="text-lg font-medium || xl:text-2xl || md:text-sm || lg:text-lg">80%</h1>
                                    <p className="text-sm || xl:text-lg || md:text-xs || lg:text-sm">Hight Salary Hike</p>
                                </div>
                            </div>


                            {/* card5 */}
                            <div className="flex flex-row gap-3 items-center border rounded-lg border-gray-200 p-2 || xl:p-6">

                                {/* icon */}
                                <div>
                                    <LuHandshake className="text-white border-none rounded-md bg-blue-800 text-5xl p-3 || xl:text-6xl xl:p-3 || md:p-1 md:text-4xl || lg:text-5xl lg:p-3" />
                                </div>

                                {/* details */}
                                <div>
                                    <h1 className="text-lg font-medium || xl:text-2xl || md:text-sm || lg:text-lg">1000+</h1>
                                    <p className="text-sm || xl:text-lg || md:text-xs || lg:text-sm">Hiring Partners</p>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    </>);

}
export default Section1;