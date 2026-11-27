interface CsBtnProps {
    title: 'sustainability' | 'comfort' | 'durability' | 'versatility';
    sect: 'sustainability' | 'comfort' | 'durability' | 'versatility'; 
    setSect: (sect: 'sustainability' | 'comfort' | 'durability' | 'versatility') => void
}

export default function CsBtn({ title, sect, setSect }: CsBtnProps) {
    return(
        <button
            type="button"
            onClick={() => setSect(title)}
            className={`cursor-pointer outline-none capitalize duration-300 p-3 border-b-2 focus:border-indigo-700 ${title === sect ? 'text-indigo-700 border-indigo-700' : 'border-transparent text-black'}`} 
        >
            {title}
        </button>
    );
}