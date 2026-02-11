import { FaYoutube } from "react-icons/fa";
import { HiArrowSmLeft, HiArrowSmRight } from "react-icons/hi";
import { FaPhoneAlt } from "react-icons/fa";
import sarahl from "../assets/sarahl.png";
import ytimg from "../assets/ytimg.png";




function Section11() {
    return (<>
        {/* whole container */}
        <div className="p-4 ">

            {/* wrap container */}
            <div className="md:grid md:grid-cols-2 md:gap-5 || lg:gap-40 lg:mx-5 || xl:mx-10 xl:gap-65 lg:border-t lg:border-gray-200 lg:pt-15">

                {/* title container */}
                <div className="text-center || md:hidden">
                    <div>
                        <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Join Our Free Webinar</h1>
                        <p className="text-gray-600 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor</p>
                    </div>
                </div>

                {/* screen responsive appearence when in medium */}
                <div className="md:grid md:grid-col md:gap-4 || lg:w-135 || xl:w-190 ">

                    {/* title container */}
                    <div className="hidden || md:block text-left">
                        <div>
                            <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Join Our Free Webinar</h1>
                            <p className="text-gray-600 text-sm mt-2 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.</p>
                        </div>
                    </div>

                    {/* gap */}
                    <div className="hidden ||  md:flex text-center my-1">
                        <h1 className="text-lg text-blue-700">Attendance Testimonial ⭐</h1>
                    </div>

                    {/* profile and btns */}
                    <div className="hidden || md:block">
                        {/* profile  */}
                        <div className="border rounded-lg border-gray-200 || md:flex md:flex-col md:justify-between">

                            {/* para container */}
                            <div className="border-transparent p-7 border-b-1 border-gray-200">
                                <h1 className="text-sm text-gray-700 || xl:text-lg">The web design course provided a solid foundation for me. The instructors were knowledgeable and supportive, and the interactive learning environment was engaging. I highly recommend it!</h1>
                            </div>

                            {/* profile container */}
                            <div className="flex gap-4 items-center border-t border-gray-200  rounded-b-lg p-5 bg-gray-50 || md:border-t md:border-gray-200">
                                <img src="src\assets\sarahl.png" alt="" />
                                <h1 className="text-lg">Sarah L</h1>
                            </div>

                        </div>

                        {/* btns */}
                        <div className="flex items-center gap-5 justify-end mt-2">
                            <button className=" bg-gray-50 p-2 border border-gray-200 rounded-md text-xl"><HiArrowSmLeft /></button>
                            <button className=" bg-gray-50 p-2 border border-gray-200 rounded-md text-xl"><HiArrowSmRight /></button>
                        </div>
                    </div>

                    {/* title container 2 */}
                    <div className="hidden || md:flex text-left md:-mt-3">
                        <div>
                            <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Contact Us</h1>
                            <p className="text-gray-600 text-sm mt-2 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh</p>
                        </div>
                    </div>

                    {/* contact container */}
                    <div className="hidden || md:grid grid-cols-3 gap-4 mt-1">
                        {/* card1 */}
                        <div className="flex items-center bg-gray-50 justify-center gap-2 border rounded-md border-gray-300 ">
                            <FaPhoneAlt className="text-2xl bg-gray-300 border-none rounded-md p-1" />
                            <h1 className="md:text-xs || lg:text-sm">+91 00000 00000</h1>
                        </div>

                        {/* card2 */}
                        <div className="flex items-center bg-gray-50 justify-center gap-2 border rounded-md border-gray-300 ">
                            <FaPhoneAlt className="text-2xl bg-gray-300 border-none rounded-md p-1" />
                            <h1 className="md:text-xs || lg:text-sm">+91 00000 00000</h1>
                        </div>

                        {/* card3 */}
                        <div className="flex items-center bg-gray-50 justify-center gap-2 border rounded-md border-gray-300">
                            <FaPhoneAlt className="text-2xl bg-gray-300 border-none rounded-md p-1" />
                            <h1 className="md:text-xs || lg:text-sm">+91 00000 00000</h1>
                        </div>
                    </div>
                </div>

                {/* yt and form */}
                <div className="border border-gray-200 rounded-xl p-2 py-4 mt-5 || md:mt-0 || lg:w-100 || xl:w-135">


                    {/* yt video image  */}
                    <div className="flex flex-col gap-3">

                        <h1 className="flex items-center justify-center gap-1 || md:text-xl md:my-3"><FaYoutube className="text-red-500" /> YouTube Webinar</h1>

                        <img className="md:mb-4" src={ytimg} alt="" />

                    </div>

                    {/* form */}
                    <div className="px-2 flex flex-col gap-3">

                        {/* input box1 */}
                        <div className="flex flex-col gap-2 m-2">
                            <label htmlFor="">Email</label>
                            <input className="border border-gray-200 p-3 m-1" type="email" placeholder="Enter Email..." />
                        </div>

                        {/* input box2 */}
                        <div className="flex flex-col gap-2 m-2 relative">
                            <label htmlFor="">Phone Number</label>
                            <input className="border border-gray-200 p-3 m-1" type="email" placeholder="Enter Phone Number..." />
                            <h1 className="text-gray-700 absolute -bottom-5 right-0"><a href="">Forget Password?</a></h1>
                        </div>


                        {/* checkbox */}
                        <div className="m-1 flex gap-1 items-center">
                            <input className="border-gray-200 rounded-none" type="checkbox" />
                            <label className="text-gray-700" htmlFor="">Get updates on WhatsApp</label>

                        </div>


                        {/* button */}
                        <button className="bg-blue-800 text-white p-3 border rounded-lg hover:bg-white hover:text-blue-800">Register Now</button>

                    </div>



                </div>

                {/* gap */}
                <div className="text-center my-5 || md:hidden">

                    <h1 className="text-lg text-blue-700">Attendance Testimonial</h1>

                </div>


                {/* profile and btns */}
                <div className="|| md:hidden">
                    {/* profile  */}
                    <div className="border rounded-lg border-gray-200 || md:flex md:flex-col md:justify-between">

                        {/* para container */}
                        <div className="border-transparent p-7 border-b-1 border-gray-200">
                            <h1 className="text-sm text-gray-700 || xl:text-lg">The web design course provided a solid foundation for me. The instructors were knowledgeable and supportive, and the interactive learning environment was engaging. I highly recommend it!</h1>
                        </div>

                        {/* profile container */}
                        <div className="flex gap-4 items-center border-t border-gray-200  rounded-b-lg p-5 bg-gray-50 || md:border-t md:border-gray-200">
                            <img src={sarahl} alt="" />
                            <h1 className="text-lg">Sarah L</h1>
                        </div>

                    </div>

                    {/* btns */}
                    <div className="flex items-center justify-between mt-5">
                        <button className=" bg-gray-50 p-2 border border-gray-200 rounded-md text-xl"><HiArrowSmLeft /></button>
                        <button className=" bg-gray-50 p-2 border border-gray-200 rounded-md text-xl"><HiArrowSmRight /></button>
                    </div>
                </div>

                {/* title container 2 */}
                <div className="text-center || md:hidden">
                    <div>
                        <h1 className="text-lg font-medium || xl:text-3xl || lg:text-2xl || md:text-xl">Contact Us</h1>
                        <p className="text-gray-600 text-sm mt-4 || xl:text-xl || lg:text-lg ||">Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh</p>
                    </div>
                </div>

                {/* contact container */}
                <div className="grid grid-col-1 gap-4 mt-7 || md:hidden">
                    {/* card1 */}
                    <div className="flex items-center bg-gray-50 justify-center gap-2 border rounded-md border-gray-300 p-5 || md:p-1 || lg:p-2 || xl:p-3">
                        <FaPhoneAlt className="text-2xl bg-gray-300 border-none rounded-md p-1" />
                        <h1 className="md:text-xs || lg:text-sm">+91 00000 00000</h1>
                    </div>

                    {/* card2 */}
                    <div className="flex items-center bg-gray-50 justify-center gap-2 border rounded-md border-gray-300 p-5 || md:p-1 || lg:p-2 || xl:p-3">
                        <FaPhoneAlt className="text-2xl bg-gray-300 border-none rounded-md p-1" />
                        <h1 className="md:text-xs || lg:text-sm">+91 00000 00000</h1>
                    </div>

                    {/* card3 */}
                    <div className="flex items-center bg-gray-50 justify-center gap-2 border rounded-md border-gray-300 p-5 || md:p-1 || lg:p-2 || xl:p-3">
                        <FaPhoneAlt className="text-2xl bg-gray-300 border-none rounded-md p-1" />
                        <h1 className="md:text-xs || lg:text-sm">+91 00000 00000</h1>
                    </div>
                </div>


            </div>
        </div>
    </>);
}

export default Section11;