import { GiGraduateCap } from "react-icons/gi";
import emily from "../assets/emilyR.png";
import michael from "../assets/michaelk.png";

function Section2() {
    return (<>
        <div className="p-4">

            {/* wrap container */}
            <div className="flex flex-col gap-5 || xl:gap-7">

                {/* title container */}
                <div className="text-center">
                    <div className="flex justify-center">
                        <GiGraduateCap className="text-2xl text-blue-500 || xl:text-4xl || lg:text-3xl || md:text-2xl " />
                    </div>
                    <div>
                        <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Hear from our Successful Learners</h1>
                        <p className="text-gray-600 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor</p>
                    </div>
                </div>

                {/* grid container */}
                <div className="grid grid-row gap-4 || md:grid md:grid-cols-2 || xl:mx-10 xl:gap-6">

                    {/* grid 1 */}
                    <div className="grid grid-col gap-4 || xl:gap-6">

                        {/* profile 1 */}
                        <div className="border rounded-lg border-gray-200 || md:flex md:flex-col md:justify-between">

                            {/* para container */}
                            <div className="border-transparent p-7 border-b-1 border-gray-200">
                                <h1 className="text-sm text-gray-700 || xl:text-lg">The mobile app development course was fantastic! The step-by-step tutorials and hands-on projects helped me grasp the concepts easily. I'm now building my own app. Great course!</h1>
                            </div>

                            {/* profile container */}
                            <div className="flex gap-4 items-center border-t border-gray-200  rounded-b-lg p-5 bg-gray-50 || md:border-t md:border-gray-200">
                                <img src={emily} alt="" />
                                <h1 className="text-lg font-medium">Emily R</h1>
                            </div>

                        </div>

                        {/* profile 3 */}
                        <div className=" hidden md:block md:border md:rounded-lg md:border-gray-200 || md:flex md:flex-col md:justify-between">

                            {/* para container */}
                            <div className="border-tranpsarent p-7 ">
                                <h1 className="text-sm text-gray-700 || xl:text-lg">The mobile app development course was fantastic! The step-by-step tutorials and hands-on projects helped me grasp the concepts easily. I'm now building my own app. Great course!</h1>
                            </div>

                            {/* profile container */}
                            <div className="flex gap-4 items-center border-transparent rounded-b-lg p-5 bg-gray-50 || md:border-t md:border-gray-200">
                                <img src={emily} alt="" />
                                <h1 className="text-lg font-medium">Emily R</h1>
                            </div>
                        </div>

                    </div>


                    {/* grid 2 */}
                    <div className="grid grid-col gap-4 || xl:gap-6">

                        {/* profile 2 */}
                        <div className="border rounded-lg border-gray-200">

                            {/* para container */}
                            <div className="border-tranpsarent p-7 border-b-1 border-gray-200">
                                <h1 className="text-sm text-gray-700 || xl:text-lg">I enrolled in the graphic design course as a beginner, and it was the perfect starting point. The instructor's guidance and feedback improved my design abilities significantly. I'm grateful for this course!</h1>
                            </div>

                            {/* profile container */}
                            <div className="flex gap-4 items-center border-none rounded-b-lg p-5 bg-gray-50">
                                <img src={michael} alt="" />
                                <h1 className="text-lg font-medium">Michael k</h1>
                            </div>
                        </div>


                        {/* profile 4 */}
                        <div className=" hidden md:block md:border md:rounded-lg md:border-gray-200">

                            {/* para container */}
                            <div className="border-tranpsarent p-7 border-b-1 border-gray-200">
                                <h1 className="text-sm text-gray-700 || xl:text-lg">I enrolled in the graphic design course as a beginner, and it was the perfect starting point. The instructor's guidance and feedback improved my design abilities significantly. I'm grateful for this course!</h1>
                            </div>

                            {/* profile container */}
                            <div className="flex gap-4 items-center border-none rounded-b-lg p-5 bg-gray-50">
                                <img src={michael} alt="" />
                                <h1 className="text-lg font-medium">Michael k</h1>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    </>);
}
export default Section2;