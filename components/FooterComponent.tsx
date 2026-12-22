//Components
import Image from "next/image";
import FooterItem from "./FooterItem";

export default function FooterComponent() {
    return(
        <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-15 col-span-2 w-full mt-15">
            <div className="md:col-span-2 flex flex-col gap-2">
                <h4 className="text-lg font-semibold text-black">Join our newsletter</h4>
                <p>We&apos;ll send you a nice letter once pew week. No spam.</p>
            </div>
            <div className="md:col-span-2 flex items-center justify-end gap-2">
                <input 
                    type="email"
                    placeholder="Enter your email"
                    className="max-w-full lg:max-w-75 w-full bg-black/2 border border-2 border-gray-100 p-2 rounded-md"
                />
                <button
                    type="submit"
                    className="py-2 px-10 cursor-pointer outline-none bg-indigo-700 text-white rounded-md duration-300
                            hover:bg-indigo-500 focus:bg-indigo-500"
                >
                    Subscribe
                </button>
            </div>
            <div className="md:col-span-2 flex flex-col gap-5 lg:gap-10">
                <Image 
                    src={'/images/Screenshot 2026-10-27 111349.png'}
                    alt="logo"
                    width={100}
                    height={20}
                />
                <p className="text-pretty">Craft stunning style journeys that weave more joy into every thread.</p>
            </div>
            <FooterItem 
                name="Shop categories"
                links={[
                    {name: 'Unisex', link: '/'},
                    {name: 'Women', link: '/'},
                    {name: 'Men', link: '/'},
                ]}
            />
            <FooterItem 
                name="Shop collection"
                links={[
                    {name: 'Latest arrivals', link: '/'},
                    {name: 'Urban Oasis', link: '/'},
                    {name: 'Cozy Comfort', link: '/'},
                    {name: 'Fresh Fusion', link: '/'},
                ]}
            />
        </footer>
    );
}