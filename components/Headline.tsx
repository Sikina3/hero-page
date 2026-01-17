export default function Headline() {
    return (
        <h1 className="relative z-10 max-w-4xl mx-auto text-center text-4xl sm:text-6xl md:text-7xl font-regular leading-[1.1] tracking-tight animate-fade-in-up [animation-delay:200ms]">
            Votre <span className="text-neon-green">site</span> doit <span className="text-neon-green">donner envie</span> de{" "}
            <span className="text-white">rester</span>, pas de{" "}
            <span className="text-neon-green line-through decoration-[#1c1c1c] decoration-[6px] md:decoration-[8px]">
                revenir en arrière.
            </span>
        </h1>
    );
}