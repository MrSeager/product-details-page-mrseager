interface GridIconItemProps {
    icon: React.ReactNode;
    title: string;
}

export default function GridIconItem({ icon, title }: GridIconItemProps) {
    return(
        <div className="flex items-center gap-3">
            <div className="shadow-sm rounded-full text-indigo-700 p-2">
                {icon}
            </div>
            <h3>{title}</h3>
        </div>
    );
}