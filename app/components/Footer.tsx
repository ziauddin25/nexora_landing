import { Dot } from "lucide-react";
import { BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";

export function Footer () {
    return (
        <section className="py-12 md:py-22 bg-[#161C2D]">
            <div className="container">
                <div className="flex flex-col md:flex-row gap-12 justify-between">
                    <div className="max-w-full md:max-w-[40%]">
                        <a href="/" className="text-white text-2xl font-bold">Nexora</a>
                        <p className="text-white text-base my-6">Full-service Amazon & Walmart agency helping eCommerce brands scale profitably with data-driven PPC and store management.</p>
                        <div className="flex item-center gap-5">
                            <a href="#twiter" className=""><BsTwitter color="#7D818D" /></a>
                            <a href="#fb.." className=""><FaFacebook color="#7D818D" /></a>
                            <a href="#istagram" className=""><BsInstagram color="#7D818D" /></a>
                            <a href="#linkedIn" className=""><BsLinkedin color="#7D818D" /></a>
                        </div>
                    </div>
                    <div className="max-w-full md:max-w-[50%] flex gap-22">
                        <div className="">
                            <h3 className="text-white text-lg mb-6">Company</h3>
                            <ul>
                                <li className="mb-3"><a href="#about-us" className="text-base text-[#c5c5c6] hover:underline">About us</a></li>
                                <li className="mb-3"><a href="#contact-us" className="text-base text-[#c5c5c6] hover:underline">Contact us</a></li>
                                <li className="mb-3"><a href="#careers" className="text-base text-[#c5c5c6] hover:underline">Careers</a></li>
                                <li className="mb-3"><a href="#press" className="text-base text-[#c5c5c6] hover:underline">Press</a></li>
                            </ul>
                        </div>
                        <div className="">
                            <h3 className="text-white text-lg mb-6">Product</h3>
                            <ul>
                                <li className="mb-3"><a href="#features" className="text-base text-[#c5c5c6] hover:underline">Features</a></li>
                                <li className="mb-3"><a href="#pricing" className="text-base text-[#c5c5c6] hover:underline">Pricing</a></li>
                                <li className="mb-3"><a href="#support" className="text-base text-[#c5c5c6] hover:underline">Support</a></li>
                                <li className="mb-3"><a href="#digital_marketing" className="text-base text-[#c5c5c6] hover:underline">Digital Marketing</a></li>
                                <li className="mb-3"><a href="#content_writing" className="text-base text-[#c5c5c6] hover:underline">Content Writing</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="text-end mt-16">
                    <div className="flex gap-3 items-center justify-end text-white mb-2">
                        <a href="#terms...." className="text-base hover:underline">Terms and Condtions</a>
                        <Dot />
                        <a href="#privacy_policy" className="text-base hover:underline">Privacy Policy</a>
                    </div>
                    <p className="text-base text-white">© 2026 <a href="/" className="text-base hover:underline">Nexora Inc.</a> Copyright and rights reserved.</p>
                </div>
            </div>
        </section>
    );
} 