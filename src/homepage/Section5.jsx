import { RiSettingsLine } from "react-icons/ri";
import logo1 from "../assets/Logo 1.png";
import logo2 from "../assets/Logo 2.png";
import logo3 from "../assets/Logo 3.png";
import logo4 from "../assets/Logo 4.png";
import logo5 from "../assets/Logo 5.png";
import logo6 from "../assets/Logo 6.png";
import logo7 from "../assets/Logo 7.png";



function Section5() {
    return (<>

        {/* whole container */}
        <div className="p-4">

            {/* wrap container */}
            <div className="lg:py-3 lg:px-7" >

                {/* title container */}
                <div className="text-center">
                    <div className="flex justify-center">
                        <RiSettingsLine className="text-2xl text-blue-500 || xl:text-4xl || lg:text-3xl || md:text-2xl " />
                    </div>
                    <div>
                        <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Master These Tools</h1>
                        <p className="text-gray-600 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor</p>
                    </div>
                </div>


                {/* logos container */}
                <div className="grid grid-col-1 border rounded-md border-gray-300 px-4 mt-6 || md:grid md:grid-cols-4 md:py-4 md:gap-2 || lg:grid lg:grid-cols-4 || xl:grid xl:grid-cols-7 || lg:mt-10">

                    {/* logo1 */}
                    <div className="p-5 flex justify-center border-b border-gray-300 || md:border-b-transparent md:border-r md:border-gray-300 ">
                        <img className="w-30 self-center" src={logo1} alt="" />
                    </div>

                    {/* logo2 */}
                    <div className="p-5 flex justify-center border-b border-gray-300 || md:border-b-transparent md:border-r md:border-gray-300 ">
                        <img className="w-30 self-center" src={logo2}  alt="" />
                    </div>

                    {/* logo3 */}
                    <div className="p-5 flex justify-center border-b border-gray-300 || md:border-b-transparent md:border-r md:border-gray-300 ">
                        <img className="w-30 self-center" src={logo3} alt="" />
                    </div>

                    {/* logo4 */}
                    <div className="p-5 flex justify-center border-b border-gray-300 || md:border-b-transparent xl:border-b-transparent xl:border-r xl:border-gray-300">
                        <img className="w-30 self-center" src={logo4} alt="" />
                    </div>

                    {/* logo5 */}
                    <div className="p-5 flex justify-center border-b border-gray-300 || md:border-b-transparent md:border-r md:border-gray-300 ">
                        <img className="w-30 self-center" src={logo5} alt="" />
                    </div>

                    {/* logo6 */}
                    <div className="p-5 flex justify-center border-b border-gray-300 || md:border-b-transparent md:border-r md:border-gray-300 ">
                        <img className="w-30 self-center" src={logo6} alt="" />
                    </div>

                    {/* logo7 */}
                    <div className="p-5 flex justify-center">
                        <img className="w-30 self-center" src={logo7} alt="" />
                    </div>
                </div>

            </div>

        </div>
    </>);
}
export default Section5;