import { ArrowRight } from "lucide-react";

const servicesData = [
    {
        title: 'Amazon PPC Management',
        img: '/imgs/service-img1.png',
        desc: 'Advanced campaign structure, search term harvesting, bid optimization, and profit-first scaling.',
        color: '#68D585',
    },
     {
        title: 'Walmart Marketplace Growth',
        img: '/imgs/service-img3.png',
        desc: 'Listing optimization, Walmart Connect media buying, catalog structure, and account acceleration.',
        color: '#473BF0',
    },
     {
        title: 'Store Management',
        img: '/imgs/service-img2.png',
        desc: 'Day-to-day account operations, inventory coordination, promotions, and marketplace health monitoring.',
        color: '#F64B4B',
    },
];

export default function OurServices () {
    return (
        <section className="py-10 md:py-20 bg-[#ecf0ef]">
            <div className="container">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <p className="text-sm uppercase text-[#68D585]">Our services</p>
                    <h2 className="text-3xl text-[##161C2D]">Full-service execution across media, marketplace operations, and conversion</h2>
                </div>
                <div className="flex gap-9 flex-col md:flex-row">
                    {servicesData.map((card, index) => (
                        <div style={{backgroundColor: card.color}} className='p-7 rounded-md flex flex-col gap-8 items-center' key={index}>
                            <div className="max-w-[140px]">
                                <img src={card.img} alt='card-img' className="w-full h-full cover" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-white text-xl font-bold mb-4">{card.title}</h3>
                                <p className="text-[#e1dede] text-base mb-6">{card.desc}</p>
                                <a href="#learn" className="inline-flex items-center gap-2.5 text-base text-white hover:underline">Learn more <ArrowRight size={18}/></a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}