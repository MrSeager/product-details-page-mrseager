//Components
import Link from "next/link";

type LinkProp = {
    name: string;
    link: string;
}

interface FooterItemProps {
    name: string;
    links: LinkProp[];
}

export default function FooterItem({ name, links }: FooterItemProps ) {
    return(
        <div className="flex flex-col gap-3">
            <h5 className="text-md uppercase">{name}</h5>
            {links.map((link, index) => (
                <Link
                    key={index}
                    href={link.link}
                    className="text-black duration-300 outline-none hover:lg:scale-115 hover:ps-5 focus:scale-103"
                >
                    {link.name}
                </Link>
            ))}
        </div>
    );
}