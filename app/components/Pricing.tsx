'use client';
import { Check } from "lucide-react";
import { useState } from "react";

const priicngData = [
    {
        title: 'Free',
        subTitle: 'Have a go  and test your  superpowers',
        price: '0',
        yearlyPrice: '0',
        buttonText: 'Get Started',
        buttonLink: '#free',
        features: [
            '2 Users', '2 Files', 'Public Share & Comments', 'Chat Support', 'New income apps'
        ],
        bgColor: '#F9FAFB'
    },
    {
        title: 'Pro',
        subTitle: 'Experiment the power of infinite possibilities',
        price: '10',
        yearlyPrice: '95',
        buttonText: 'Upgrade to Pro',
        buttonLink: '#propricing',
        features: [
            '4 Users', 'All apps', 'Unlimited editable exports', 'Folders and collaboration ', 'All incoming apps'
        ],
        bgColor: '#54BD95'
    },
    {
        title: 'Business',
        subTitle: 'Unveil new superpowers and join the Design Leaque',
        price: '15',
        yearlyPrice: '150',
        buttonText: 'Contact Sales',
        buttonLink: '#business',
        features: [
            'All the features of pro plan', 'Account success Manager', 'Single Sign-On (SSO)', 'Co-conception pogram', 'Collaboration-Soon'
        ],
        bgColor: '#F9FAFB'
    }
];

export default function Pricing() {
    const [isYearly, setIsYearly] = useState(false);

    const pricingBtns = (active: any) => ({
        backgroundColor: active ? '#54BD95' : 'transparent',
        color: active ? '#fff' : '#555d7d',
        boxShadow: active ? '0 2px 4px rgba(0,0,0,0.1)' : 'none',
        transition: '0.3s all ease'
    })

    return (
        <section className="py-10 md:py-22">
            <div className="container">
                <div className="text-center">
                    <h2 className="text-[#191A15] text-4xl md:text-5xl font-bold mb-5">Choose Plan That’s Right For You</h2>
                    <p className="text-[#A6A6A6] text-lg mb-7">Choose plan that works best for you, feel free to contact us</p>
                    <div className="inline-flex gap-1 bg-[#F4F7FA] p-2 rounded-md mb-3">
                        <button className="px-7 py-2 rounded-md cursor-pointer" style={pricingBtns(!isYearly)} onClick={()=> setIsYearly(false)}>Monthly</button>
                        <button className="px-7 py-2 rounded-md cursor-pointer" style={pricingBtns(isYearly)} onClick={()=> setIsYearly(true)}>Yeraly</button>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row gap-6 mt-10">
                    {priicngData.map((plan, index) => (
                        <div className={`w-full flex flex-col justify-between rounded-lg pt-8 pb-6 px-5 shadow text-center overflow-hidden ${index === 1 ? '!relative z-50' : ''}`} style={{backgroundColor: plan.bgColor,}} key={index}>
                            <div className="">
                                <h3 className={`text-[28px] relative z-50 font-bold mb-4 ${index === 1 ? 'text-white' : 'text-[#191A15]'}`}>{plan.title}</h3>
                                <p className={`text-lg mb-3 relative z-50 ${index === 1 ? 'text-white' : 'text-[#A6A6A6]'}`}>{plan.subTitle}</p>
                                <h3 className={`text-5xl mb-3 relative z-50 font-bold ${index === 1 ? 'text-white' : 'text-[#191A15]'}`}>${isYearly ? plan.yearlyPrice : plan.price}</h3>
                                {isYearly && index === 1 && (
                                    <div className="bg-[#85DAB9] relative z-50 text-white py-2 px-6 inline-block discount-radius">
                                        Save ${(Number(plan.price) * 12) - Number(plan.yearlyPrice)}
                                    </div>
                                )}
                            </div>
                            <div className='text-left mt-4 relative z-50'>
                                {plan.features.map((f) => (
                                    <div key={f} className='flex mb-4 gap-2.5 items-center'>
                                        <div className={`bg-[#54BD95] p-1 rounded-full ${index === 1 ? 'bg-white': ''}`}><Check size={14} className={`text-white ${index === 1 ? '!text-[#54BD95]' : ''}`} /></div>
                                        <p className={`text-lg text-[#191A15] ${index === 1 ? 'text-white' : ''}`}>{f}</p>
                                    </div>
                                ))}
                            </div>
                            <a href={plan.buttonLink} className={`bg-[#54BD95] p-3.5 rounded-md text-white mt-4 transition-all ease-in duration-200 relative z-50 hover:bg-[#6BC2A1] ${index === 1 ? 'bg-[#F9FAFB] !text-[#191A15] hover:bg-[#e9e9ea]' : ''}`}>{plan.buttonText}</a>
                            <div className={`${index === 1 ? 'absolute top-40 left-0 z-0' : 'hidden'}`}>
                                <svg width="385" height="538" viewBox="0 0 374 538" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="187" cy="300" r="300" fill="#6BC2A1"/>
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}