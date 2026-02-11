import { LuGift } from "react-icons/lu";
import { PiBackpackFill } from "react-icons/pi";
import { GrBook } from "react-icons/gr";
import { BsFillPuzzleFill } from "react-icons/bs";
import { LuSiren } from "react-icons/lu";



function Section9() {
    return (<>

        {/* whole container */}
        <div className="p-4">

            {/* wrap container */}
            <div>

                {/* title container */}
                <div className="text-center">
                    <div className="flex justify-center">
                        <LuGift className="text-2xl text-blue-500 || xl:text-4xl || lg:text-3xl || md:text-2xl " />
                    </div>
                    <div>
                        <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">That’s not it! Unlock more Rewards</h1>
                        <p className="text-gray-600 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor</p>
                    </div>
                </div>

                {/* cards container */}
                <div className="grid grid-col-1 gap-5 mt-7 || sm:grid sm:grid-cols-2 sm:gap-6 || md:gap-7 md:px-5 md:mt-8 || lg:mt-10 lg:px-7 || xl:px-10 xl:gap-10">

                    {/* card 1 */}
                    <div className="border rounded-lg border-gray-300 p-5 flex flex-col gap-3">

                        <PiBackpackFill className="border-none bg-gray-300 rounded-lg p-2 text-blue-500 text-4xl"/>
                        <h1 className="text-lg font-medium">Provide Practical Skills</h1>
                        <p className="text-gray-700">We focus on delivering practical skills that are relevant to the current industry demands. Our courses are designed to equip learners with the knowledge and tools needed to excel in their chosen field.</p>

                    </div>

                    {/* card 2 */}
                    <div className="border rounded-lg border-gray-300 p-5 flex flex-col gap-3">

                        <GrBook className="border-none bg-gray-300 rounded-lg p-2 text-blue-500 text-4xl"/>
                        <h1 className="text-lg font-medium">Foster Creative Problem-Solving</h1>
                        <p className="text-gray-700">We encourage creative thinking and problem-solving abilities, allowing our students to tackle real-world challenges with confidence and innovation.</p>

                    </div>

                    {/* card 3 */}
                    <div className="border rounded-lg border-gray-300 p-5 flex flex-col gap-3">

                        <BsFillPuzzleFill className="border-none bg-gray-300 rounded-lg p-2 text-blue-500 text-4xl"/>
                        <h1 className="text-lg font-medium">Promote Collaboration and Community</h1>
                        <p className="text-gray-700">We believe in the power of collaboration and peer learning. Our platform fosters a supportive and inclusive community where learners can connect, share insights, and grow together.</p>

                    </div>

                    {/* card 4 */}
                    <div className="border rounded-lg border-gray-300 p-5 flex flex-col gap-3">

                        <LuSiren className="border-none bg-gray-300 rounded-lg p-2 text-blue-500 text-4xl"/>
                        <h1 className="text-lg font-medium">Stay Ahead of the Curve</h1>
                        <p className="text-gray-700">The digital landscape is constantly evolving, and we strive to stay at the forefront of industry trends. We regularly update our course content to ensure our students receive the latest knowledge and skills.</p>

                    </div>

                </div>

            </div>
            
        </div>
    </>);
}
export default Section9;