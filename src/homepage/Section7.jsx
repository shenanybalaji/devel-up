import { MdOutlineLiveHelp } from "react-icons/md";
import { ImWhatsapp } from "react-icons/im";
import { MdArrowOutward } from "react-icons/md";
import { MdArrowForward } from "react-icons/md";
import { IoMdCheckmark } from "react-icons/io";



function Section7() {
    return (<>

        {/* whole container */}
        <div className="p-4 xl:mt-5 xl:px-15 xl:py-10 ">

            {/* wrap container */}
            <div className="flex flex-col gap-8 || xl:gap-10">

                {/* title container */}
                <div className="text-center">
                    <div className="flex justify-center">
                        <MdOutlineLiveHelp className="text-2xl text-blue-500 || xl:text-4xl || lg:text-3xl || md:text-2xl " />
                    </div>
                    <div>
                        <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Who Can Apply For This Course</h1>
                        <p className="text-gray-600 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor</p>
                    </div>
                </div>

                {/* cards container */}
                <div className="grid grid-col-1 gap-3 || sm:grid sm:grid-cols-2 || lg:grid lg:grid-cols-3 || xl:grid xl:grid-cols-4 xl:gap-7">

                    {/* card1 */}
                    <div className="flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3">
                        <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                        <h1>Basic Computer Knowledge</h1>
                    </div>


                    {/* card2 */}
                    <div className="flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3">
                        <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                        <h1>Ready To Learn New Skills</h1>
                    </div>

                    {/* card3 */}
                    <div className="flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3">
                        <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                        <h1>Written Proficiency In English</h1>
                    </div>

                    {/* card4 */}
                    <div className="flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3">
                        <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                        <h1>Anyone Above 14 Years Of Age</h1>
                    </div>

                    {/* card5 */}
                    <div className="xl:invisible xl:flex || hidden md:hidden lg:hidden || hidden flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3">
                        <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                        <h1>Basic Interest In Technology</h1>
                    </div>

                    {/* card6 */}
                    <div className="flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3">
                        <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                        <h1>Basic Interest In Technology</h1>
                    </div>

                    {/* card7 */}
                    <div className="flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3">
                        <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                        <h1>Communication Proficiency</h1>
                    </div>

                    {/* card8 */}
                    <div className="xl:invisible xl:flex || hidden md:hidden lg:hidden|| flex items-center justify-center gap-2 border rounded-md border-gray-300 p-3">
                        <IoMdCheckmark className="text-blue-500 text-2xl bg-gray-300 border-none rounded-md p-1" />
                        <h1>Basic Interest In Technology</h1>
                    </div>

                </div>


                {/* below container */}
                <div className="border-t border-gray-300 pt-10 p-3 grid grid-col gap-7 || sm:grid sm:grid-cols-2 sm:gap-8 || md:grid md:grid-cols-2 md:gap-10 || lg:gap-15 || xl:gap-25">

                    {/* join container */}
                    <div className="text-center flex flex-col gap-3 || sm:text-left || md:text-left">

                        {/* description */}
                        <div className="flex flex-col gap-3">
                            <h1 className="text-lg font-medium || xl:text-2xl">Feature Heading Goes Here</h1>
                            <p className="text-gray-700 text-sm || xl:text-md">Complete the course, submit assignments, and earn a prestigious certification, solidifying your mastery in digital marketing</p>
                        </div>

                        {/* button */}
                        <div className="text-blue-500 flex flex-row gap-1 items-center justify-center || sm:flex sm:justify-start || md:flex md:justify-start ">
                            <h1 className="font-medium || xl:text-lg || flex items-center"><a href="#">Join Now <span className="lg:hidden">-></span></a></h1>
                            <MdArrowForward className="hidden lg:flex" />
                        </div>

                    </div>

                    {/* whatsapp container */}
                    <div className="bg-green-100 border-1 rounded-2xl border-green-600 px-4 py-3 flex flex-row items-center gap-3 justify-center || md:gap-5 ">
                        <ImWhatsapp className="text-green-600 text-3xl || md:text-5xl"/>

                        <div>
                            <h1 className="text-green-600 text-sm font-medium || md:text-3xl ">Join Our</h1>
                            <p className="flex flex-row items-center gap-1 text-xs || md:text-lg ">WhatsApp <span className="text-green-500 flex flex-row items-center gap-4 || md:gap-3 ">Community<MdArrowOutward/></span></p>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    </>);
}
export default Section7;