import Image from 'next/image';

interface BulleProps {
    text: string;
}

export default function Bulle({ text }: BulleProps) {
    const parts = text.split('VRAIMENT');

    return (
        <div className="flex items-center justify-center gap-4 md:gap-8 bg-white rounded-full px-6 md:px-16 py-4 md:py-6 shadow-[0_0_50px_rgba(113,220,174,0.4)] border border-neon-green/30 animate-fade-in-up w-full max-w-4xl mx-auto">
            <div className="relative w-6 h-6 md:w-12 md:h-12 shrink-0">
                <Image
                    src="/2_Logo_Bulle.png"
                    alt="Logo"
                    fill
                    className="object-contain"
                />
            </div>
            <span className="text-background font-black text-[10px] sm:text-sm md:text-3xl tracking-[0.02em] uppercase flex items-center gap-1.5 md:gap-3 whitespace-nowrap">
                {parts[0]}
                <span className="relative inline-block">
                    VRAIMENT
                    <span className="absolute -bottom-0.5 md:-bottom-1 left-0 w-full h-[2px] md:h-[5px] bg-background rounded-full" />
                </span>
                {parts[1]}
            </span>
        </div>
    );
}
