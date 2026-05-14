export default function Review () {
    const userImg = [
        {
            link: '/imgs/user1.jpg',
        },
        {
            link: '/imgs/user2.jpg',
        },
        {
            link: '/imgs/user3.jpg',
        }
    ];

    return (
        <section className="py-12 md:py-22 bg-[#ecf0ef]">
            <div className="container flex flex-col md:flex-row gap-12 items-center">
                <div className="max-w-full md:max-w-[50%]">
                    <h2 className="text-[#161C2D] text-4xl md:text-5xl font-bold mb-5">People are Saying About Nexora</h2>
                    <p className="text-[#222938] text-lg font-normal mb-16">Implemented role-based access control and end-to-end encryption protocols.</p>
                    <p className="text-[#222938] text-lg font-normal mb-6">Nexora provides an intuitive platform that simplifies complex data workflows. It successfully balances robust backend functionality with a clean, user-friendly interface.</p>
                    <p className="text-[#222938] text-lg font-normal mb-7">_Alferd Sadip</p>
                    <div className="flex gap-4 items-center">
                        {userImg.map((img, index) => (
                            <div className="w-[55px] h-[55px]" key={index}>
                                <img className="w-full h-full rounded-full object-cover" src={img.link} alt={`user${index}`} />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-[#222938] rounded-lg p-6 md:p-12 w-full">
                    <h3 className="text-center text-white font-bold text-2xl mb-5">Get Started</h3>
                    <form className="flex flex-col gap-3">
                        <label htmlFor="email" className="text-white text-lg">Email</label>
                        <input className="bg-white rounded-md p-3 mb-2 focus:outline-none" type="text" placeholder="Enter your email..." />
                        <label htmlFor="text" className="text-white text-lg">Message</label>
                        <textarea className="bg-white rounded-md p-3 mb-2 focus:outline-none" name="txt" placeholder="What are you say ?"></textarea>
                        <button type="submit" className="bg-[#54BD95] text-white rounded-md p-3.5 cursor-pointer hover:bg-[#6BC2A1] ">Submit</button>
                    </form>
                </div>
            </div>
        </section>
    );
}