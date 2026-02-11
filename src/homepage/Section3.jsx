import { RiShieldUserLine } from "react-icons/ri";
import { IoMdArrowForward } from "react-icons/io";
import { IoMdArrowBack } from "react-icons/io";
import prof1 from "../assets/profimg1.png";
import prof2 from "../assets/profimg2.png";
import prof3 from "../assets/profimg3.png";
import prof4 from "../assets/profimg4.png";
import prof5 from "../assets/profimg5.png";
import prof6 from "../assets/profimg6.png";
import prof7 from "../assets/profimg7.png";
import abtlft from "../assets/abt left.png";
import abtrgt from "../assets/abt right.png";
import tip from "../assets/Tip.png";
import quote from "../assets/quotes icon.png";


function Section3() {
    return (<>

    {/* whole container */}
        <div className="p-4 md:mt-5 xl:mt-7">

            {/* wrap container */}
            <div className="flex flex-col gap-3">

                {/* title container */}
                <div className="text-center">
                    <div className="flex justify-center">
                        <RiShieldUserLine className="text-2xl text-blue-500 || xl:text-4xl || lg:text-3xl || md:text-2xl " />
                    </div>
                    <div>
                        <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Hear from our Successful Learners</h1>
                        <p className="text-gray-600 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor</p>
                    </div>
                </div>

                {/* greeting card container */}
                <div className="mt-5 flex flex-col md:relative gap-10 md:p-10 lg:px-30 xl:px-50 xl:mx-20 xl:py-20 lg:py-15 md:bg-gray-100 md:border md:border-10 md:rounded-lg md:border-blue-300 ">

                    {/* profiles list */}
                    <div className="flex flex-row items-center justify-around xl:gap-30">
                        {/* arrowleft */}
                        <div>
                            <IoMdArrowBack className="bg-blue-500 border-none rounded-full p-2 text-3xl || xl:text-5xl"/>
                        </div>

                        {/* profiles */}
                        <div className="flex flex-row items-center w-50 relative right-5.5 || xl:relative xl:right-23 || md:relative md:right-6.5 || lg:relative lg:right-19 ">
                            <img className="hidden || lg:flex lg:relative lg:-left-15 lg:w-12 ||  xl:relative xl:-left-15 xl:w-13 xl:h-13" src={prof6} alt="" />

                            <img className="z-3 relative left-10 w-12 h-12 || xl:relative xl:-left-10 xl:w-13 xl:h-13 || md:relative md:-left-10" src={prof5} alt="" />
                            <img className="z-4 relative left-5 w-12 h-12 || xl:relative xl:-left-5 xl:w-13 xl:h-13 || md:relative md:-left-5" src={prof2} alt="" />
                            <img className="z-5 w-14 h-14 || xl:w-17 xl:h-17" src={prof1} alt="" />
                            <img className="z-6 relative right-5 w-12 h-12 || xl:relative xl:-right-5 xl:w-13 xl:h-13 || md:relative md:-right-5" src={prof3} alt="" />
                            <img className="z-7 relative right-10 w-12 h-12 || xl:relative xl:-right-10 xl:w-13 xl:h-13 || md:relative md:-right-10" src={prof4} alt="" />

                            <img className=" hidden || lg:flex lg:relative lg:-right-15 lg:w-12 ||  xl:relative xl:-right-15 xl:w-13 xl:h-13" src={prof7}  alt="" />
                        </div>

                        {/* arrowright */}
                        <div>
                            <IoMdArrowForward className="bg-blue-500 border-none rounded-full p-2 text-3xl || xl:text-5xl"/>
                        </div>
                    </div>

                    {/* abstract wings */}
                    <div>
                        <img className="hidden md:absolute md:flex md:w-70 lg:w-100 xl:w-120 md:left-0 md:bottom-0" src={abtlft} alt="" />
                        <img className="hidden md:absolute md:flex md:w-70 lg:w-100 xl:w-120 md:right-0 md:bottom-0" src={abtrgt} alt="" />
                    </div>

                    
                    {/* card container */}
                    <div className="p-7 md:border-6 md:rounded-md md:border-white md:border-5 md:backdrop-blur-xs md:bg-white/10 md:p-10 md:rounded-xl xl:px-15">
                        {/* inside container */}
                        <div className="p-5 relative flex flex-col gap-4 xl:p-10">
                            <img className="w-5 absolute -top-10 left-1/2 -translate-x-1/2 || sm:-top-14 || xl:w-8 xl:-top-15.5" src={tip} alt="" />
                            <img className="absolute -left-5 -top-5 h-10 w-10 xl:w-15 xl:h-15" src={quote}  alt="" />
                            <h1 className="text-lg font-bold xl:text-2xl">“Thank you so much for your support!” 🌟</h1>
                            <p className="text-sm font-medium xl:text-lg">I was so grateful to receive the financial assistance from ForHelp that helped me pay for my son's school fees. He was able to stay in school and continue his education, which is something I never would have been able to do without ForHelp's help. Thank you so much for your support!</p>
                            <h1 className="text-sm font-medium absolute -bottom-5 right-5 xl:text-lg">- John Smith</h1>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    </>);
}
export default Section3;