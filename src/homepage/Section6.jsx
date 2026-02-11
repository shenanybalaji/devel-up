import { RiBookShelfLine } from "react-icons/ri";
import { FaRegCheckCircle } from "react-icons/fa";
import sec6 from "../assets/sec6img.png";


function Section6() {
    return (<>

        {/* whole container */}
        <div className="p-4 lg:mt-5">

            {/* wrap container */}
            <div>

                {/* title container */}
                <div className="text-center">
                    <div className="flex justify-center">
                        <RiBookShelfLine className="text-2xl text-blue-500 || xl:text-4xl || lg:text-3xl || md:text-2xl " />
                    </div>
                    <div>
                        <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Skills You Will Gain</h1>
                        <p className="text-gray-600 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor</p>
                    </div>
                </div>

                {/* image and cards container */}
                <div className="mt-5 flex flex-col gap-5 || md:flex md:flex-wrap md:flex-row-reverse md:gap-2 || lg:p-5 lg:gap-3 || xl:px-10 xl:">

                    {/* image */}
                    <div>
                        <img className="w-full || md:w-112.5 || lg:w-125 || xl:w-150" src={sec6} alt="" />
                    </div>


                    {/* cards container */}
                    <div className="bg-gray-100 border border-gray-200 rounded-lg p-2 || md:grow ||">

                        {/* second container */}
                        <div className="bg-white border border-gray-200 rounded-lg p-2 || md:p-1 || lg:p-4 || xl:px-5 xl:pb-6 ">

                            {/* card1 */}
                            <div className="flex flex-row gap-2 items-center border-b border-gray-200 py-3 pl-2 || md:text-sm md:font-medium || xl:p-5">
                                <FaRegCheckCircle className="text-blue-500 bg-gray-200 border-none rounded-full p-2 text-4xl" />
                                <h1 className="lg:text-lg lg:font-light ">Search Engine Optimization</h1>
                            </div>

                            {/* card2 */}
                            <div className="flex flex-row gap-2 items-center border-b border-gray-200 py-3 pl-2 || md:text-sm md:font-medium || lg:p-3.5 || xl:p-5">
                                <FaRegCheckCircle className="text-blue-500 bg-gray-200 border-none rounded-full p-2 text-4xl" />
                                <h1 className="lg:text-lg lg:font-light">Social Media Management</h1>
                            </div>

                            {/* card3 */}
                            <div className="flex flex-row gap-2 items-center border-b border-gray-200 py-3 pl-2 || md:text-sm md:font-medium || lg:p-3.5 || xl:p-5">
                                <FaRegCheckCircle className="text-blue-500 bg-gray-200 border-none rounded-full p-2 text-4xl" />
                                <h1 className="lg:text-lg lg:font-light ">Content Marketing</h1>
                            </div>

                            {/* card4 */}
                            <div className="flex flex-row gap-2 items-center border-b border-gray-200 py-3 pl-2 || md:text-sm md:font-medium || lg:p-3.5 || xl:p-5">
                                <FaRegCheckCircle className="text-blue-500 bg-gray-200 border-none rounded-full p-2 text-4xl" />
                                <h1 className="lg:text-lg lg:font-light ">Email Marketing</h1>
                            </div>

                            {/* card5 */}
                            <div className="flex flex-row gap-2 items-center border-b border-gray-200 py-3 pl-2 || md:text-sm md:font-medium || lg:p-3.5 || xl:p-5">
                                <FaRegCheckCircle className="text-blue-500 bg-gray-200 border-none rounded-full p-2 text-4xl" />
                                <h1 className="lg:text-lg lg:font-light ">Web Analytics</h1>
                            </div>

                            {/* card6 */}
                            <div className="flex flex-row gap-2 items-center border-b border-gray-200 py-3 pl-2 || md:text-sm md:font-medium || lg:p-3.5 || xl:p-5">
                                <FaRegCheckCircle className="text-blue-500 bg-gray-200 border-none rounded-full p-2 text-4xl" />
                                <h1 className="lg:text-lg lg:font-light ">Pay-Per-Click (PPC) Advertising</h1>
                            </div>

                            {/* card7 */}
                            <div className="flex flex-row gap-2 items-center py-3 pl-2 || md:text-sm md:font-medium lg:p-3.5 || xl:p-5">
                                <FaRegCheckCircle className="text-blue-500 bg-gray-200 border-none rounded-full p-2 text-4xl" />
                                <h1 className="lg:text-lg lg:font-light ">Digital Advertising</h1>
                            </div>


                        </div>
                    </div>

                </div>

            </div>
        </div>
    </>);
}
export default Section6;