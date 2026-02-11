import { LuBookOpenText } from "react-icons/lu";
import { CiClock1 } from "react-icons/ci";
import { MdKeyboardArrowDown } from "react-icons/md";


function Section4() {
    return (<>

        {/* whole container */}
        <div className="p-4 mt-7 xl:mt-10">

            {/* wrap container */}
            <div>

                {/* title container */}
                <div className="text-center">
                    <div className="flex justify-center">
                        <LuBookOpenText className="text-2xl text-blue-500 || xl:text-4xl || lg:text-3xl || md:text-2xl " />
                    </div>
                    <div>
                        <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Curriculum Designed to Take You to the Top </h1>
                        <p className="text-gray-600 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor</p>
                    </div>
                </div>


                {/* box container */}
                <div className="py-4 px-2 grid grid-col gap-3 grow || md:py-6 md:px-4 || lg:py-7 lg:px-6 || xl:py-10">

                    {/* box1 */}
                    <div className="p-2 flex flex-row items-center border border-gray-200 rounded-md justify-between || md:p-5 || xl:p-7">

                        {/* text on left */}
                        <div className="w-fit">
                            <h1 className="text-gray-400 || xl:text-lg">Module 01</h1>
                            <h1 className="text-md || xl:text-xl">Conducting User Research and Interviews</h1>
                        </div>

                        {/* right box */}
                        <div className="flex items-center md:gap-1">
                            {/* hour box */}
                            <div>
                                <h1 className="flex flex-row items-center gap-1 text-gray-700 bg-gray-200 border-none rounded-md w-20 p-1 md:p-2 md:w-22"><CiClock1 />1 Hour</h1>
                            </div>

                            {/* arrow down */}
                            <div>
                                <MdKeyboardArrowDown className="text-2xl" />
                            </div>
                        </div>
                    </div>

                    {/* box2 */}
                    <div className="p-2 flex flex-row items-center border border-gray-200 rounded-md justify-between || md:p-5 || xl:p-7">

                        {/* text on left */}
                        <div className="w-fit">
                            <h1 className="text-gray-400 || xl:text-lg">Module 02</h1>
                            <h1 className="text-md || xl:text-xl">Analyzing User Needs and Behavior</h1>
                        </div>

                        {/* right box */}
                        <div className="flex items-center md:gap-1">
                            {/* hour box */}
                            <div>
                                <h1 className="flex flex-row items-center gap-1 text-gray-700 bg-gray-200 border-none rounded-md w-20 p-1 md:p-2 md:w-22"><CiClock1 />1 Hour</h1>
                            </div>

                            {/* arrow down */}
                            <div>
                                <MdKeyboardArrowDown className="text-2xl" />
                            </div>
                        </div>
                    </div>

                    {/* box3 */}
                    <div className="p-2 flex flex-row items-center border border-gray-200 rounded-md justify-between || md:p-5 || xl:p-7">

                        {/* text on left */}
                        <div className="w-fit">
                            <h1 className="text-gray-400 || xl:text-lg">Module 03</h1>
                            <h1 className="text-md || xl:text-xl">Creating User Personas and Scenariosr</h1>
                        </div>

                        {/* right box */}
                        <div className="flex items-center md:gap-1">
                            {/* hour box */}
                            <div>
                                <h1 className="flex flex-row items-center gap-1 text-gray-700 bg-gray-200 border-none rounded-md w-27 p-1 md:p-2 md:w-30"><CiClock1 />45 Minutes</h1>
                            </div>

                            {/* arrow down */}
                            <div>
                                <MdKeyboardArrowDown className="text-2xl" />
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    </>);
}
export default Section4;