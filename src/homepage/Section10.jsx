import { LuShieldQuestion } from "react-icons/lu";
import { RxCross2 } from "react-icons/rx";
import { IoAddSharp } from "react-icons/io5";



function Section10() {
    return (<>

        {/* whole container */}
        <div className="p-4 mb-5 || lg:p-10">

            {/* wrap container */}
            <div className="flex flex-col gap-5  || lg:gap-10">

                {/* title container */}
                <div className="text-center">
                    <div className="flex justify-center">
                        <LuShieldQuestion className="text-2xl text-blue-500 || xl:text-4xl || lg:text-3xl || md:text-2xl " />
                    </div>
                    <div>
                        <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Frequently Asked Question ?</h1>
                        <p className="text-gray-600 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor</p>
                    </div>
                </div>

                {/* cards container */}
                <div className="flex flex-col gap-5 || lg:flex lg:flex-row lg:gap-5 lg:mx-5 ||  ">

                    {/* grid1 */}
                    <div className="grid grid-col-1 gap-5 || md:grid md:grid-cols-2 gap-5 || lg:w-5/5 || xl:w-5/7">

                        {/* grid1.1 */}
                        <div className="grid grid-col-1 gap-5 order-1 lg:order-2">

                            {/* card1 */}
                            <div className="border border-gray-300 bg-gray-50 rounded-2xl p-5 flex flex-col gap-5 items-center || lg:p-7">

                                <div className="flex flex-row items-center justify-between">
                                    <h1 className="text-sm || lg:text-lg  || xl:text-xl  ">What is the material of the Urban Explorer Denim Jacket?</h1>
                                    <RxCross2 className="text-xl font-medium || lg:text-2xl || xl:text-2xl xl:ml-1" />
                                </div>

                                <div>
                                    <p className="text-gray-700">The jacket is crafted from high-quality denim, composed of 100% cotton for a comfortable and durable wear.</p>
                                </div>

                            </div>


                            {/* card2 */}
                            <div className="border border-gray-300 rounded-2xl p-5 || lg:p-7">

                                <div className="flex flex-row items-center justify-between">
                                    <h1 className="text-sm || lg:text-lg  || xl:text-xl ">How do I determine the right size for</h1>
                                    <IoAddSharp className="text-xl font-medium ml-2" />
                                </div>

                            </div>

                        </div>

                        {/* grid1.2 */}
                        <div className="grid grid-col-1 gap-5 order-2 lg:order-1">

                            {/* card1 */}
                            <div className="border border-gray-300 rounded-2xl p-5 || lg:p-7">

                                <div className="flex flex-row items-center justify-between">
                                    <h1 className="text-sm || lg:text-lg  || xl:text-xl ">Does the jacket come in different colors?</h1>
                                    <IoAddSharp className="text-xl font-medium  " />
                                </div>

                            </div>

                            {/* card2 */}
                            <div className="border border-gray-300 rounded-2xl p-5 || lg:p-7">

                                <div className="flex flex-row items-center justify-between">
                                    <h1 className="text-sm || lg:text-lg  || xl:text-xl ">Are there any inside pockets in the jacket?</h1>
                                    <IoAddSharp className="text-xl font-medium" />
                                </div>

                            </div>

                            {/* card3 */}
                            <div className="border border-gray-300 rounded-2xl p-5 || lg:p-7">

                                <div className="flex flex-row items-center justify-between">
                                    <h1 className="text-sm || lg:text-lg  || xl:text-xl ">Can I machine wash the denim jacket?</h1>
                                    <IoAddSharp className="text-xl font-medium" />
                                </div>

                            </div>
                        </div>

                    </div>

                    {/* grid2 */}
                    <div className="grid grid-col-1 gap-5">

                        {/* card1 */}
                        <div className="border border-gray-300 rounded-2xl p-5 || lg:p-7">

                            <div className="flex flex-row items-center justify-between">
                                <h1 className="text-sm || lg:text-lg  || xl:text-xl  ">Is the distressed detailing on the jacket prone to fraying?</h1>
                                <IoAddSharp className="text-2xl font-medium || " />
                            </div>

                        </div>

                        {/* card2 */}
                        <div className="border border-gray-300 rounded-2xl p-5 || lg:p-7">

                            <div className="flex flex-row items-center justify-between">
                                <h1 className="text-sm || lg:text-lg  || xl:text-xl ">Does the jacket come in different colors?</h1>
                                <IoAddSharp className="text-xl font-light" />
                            </div>

                        </div>

                        {/* card3 */}
                        <div className="border border-gray-300 rounded-2xl p-5 || lg:p-7">

                            <div className="flex flex-row items-center justify-between">
                                <h1 className="text-sm || lg:text-lg  || xl:text-xl ">Can I machine wash the denim jacket?</h1>
                                <IoAddSharp className="text-xl font-light" />
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    </>);
}
export default Section10;