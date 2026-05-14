import { Check } from "lucide-react";

const benifitsInfo = [
    {
        text: 'Free Consulting With Experet Saving Money'
    },
    {
        text: 'Online Banking',
    },
    {
        text:'Investment Report Every Month'
    },
    {
        text: 'Saving Money For The Future'
    },
    {
        text: 'Online Transection'
    }
];

export default function BenifitFeatures() {
    return (
        <section className="py-10 md:py-22 bg-[#F4F7FA]">
            <div className="container flex flex-col md:flex-row justify-between gap-12 ">
                <div className="max-w-full md:max-w-[40%]">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#191A15] mb-5 md:mb-10">What Benifit Will You Get</h2>
                    <div className=""> 
                        {benifitsInfo.map((i, index) => (
                            <div className="flex gap-4 items-center mb-4" key={index}>
                                <div className="bg-[#54BD95] rounded-full p-1"><Check size={14} color="#fff"/></div>
                                <p className="text-[#191A15] text-lg font-normal">{i.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="max-w-full md:max-w-[50%]">
                    <img src="/imgs/benifit-img.png" alt="benifit-img" className="w-full cover"/>
                </div>
            </div>
        </section>
    );
}