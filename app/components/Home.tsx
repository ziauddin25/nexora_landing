import Navbar from "./Navbar";
import "../globals.css";
function Home () {
    return (
        <div className="hero-root">
            <div className="container">
                <Navbar />
                <div className="hero-wrapper pt-22 flex gap-12 items-center justify-between flex-col md:flex-row">
                    <div className="max-w-full md:max-w-[50%]">
                        <p className="text-[#66D45F] text-sm font-bold uppercase mb-4">Full-service Amazon & Walmart growth partner</p>
                        <h2 className="text-[#161C2D] font-bold text-[36px] md:text-5xl mb-5">Shift your business fast with Shade Pro.</h2>
                        <p className="text-[#161C2D] text-lg font-normal mb-9">PPC management, store management, and conversion strategy for ambitious eCommerce brands that want stronger ROAS and more qualified growth.</p>
                        {/* <div className="flex gap-3 flex-wrap"> */}
                            {/* <a href="#book" className="btn-root bg-[#65D360] hover:bg-[#55b650]">Book a strategy call</a> */}
                            <a href="#studies" className="btn-root border-[2px] border-[#65D360] hover:bg-[#ededee]">View case studies</a>
                        {/* </div> */}
                    </div>
                    <div className="max-w-full md:max-w-[50%]">
                        <img src="/imgs/hero-img.png" alt="hero-img" className="h-full w-full cover" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;