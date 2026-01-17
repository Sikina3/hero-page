import Bulle from "@/components/Bulle";
import Headline from "@/components/Headline";
import Subheadline from "@/components/Subheadline";
import Button from "@/components/Button";
import { FaCalendarAlt } from "react-icons/fa";
import { HiOutlineArrowNarrowDown } from "react-icons/hi";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-10 relative overflow-hidden bg-background text-foreground selection:bg-neon-green selection:text-background">
      {/* Dynamic Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-neon-green/10 blur-[150px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-dark-green/10 blur-[150px] rounded-full -z-10 animate-pulse [animation-duration:4s]" />

      <div className="flex flex-col items-center gap-8 md:gap-10 max-w-6xl w-full">
        {/* Top Pill */}
        <Bulle text="CRÉER UN SITE WEB VRAIMENT UNIQUE" />

        {/* Main Headline */}
        <Headline />

        {/* Subheadline */}
        <Subheadline />

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row items-center gap-6 mt-2 relative">
          {/* Left Button with "Un ptit click" annotation */}
          <div className="relative">
            <Button
              icon={<FaCalendarAlt className="text-lg" />}
              className="min-w-[220px] text-lg py-4"
            >
              Prendre RDV
            </Button>

            {/* Annotation Image - Positioned below and slightly left */}
            <div className="absolute -left-14 -bottom-18 hidden xl:block">
              <div className="relative w-32 h-20 animate-bounce duration-[4000ms]">
                <Image
                  src="/3_Un_Ptit_Click.png"
                  alt="Un ptit click ?"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <Button
            variant="outline"
            icon={<HiOutlineArrowNarrowDown className="text-xl" />}
            iconPosition="right"
            className="min-w-[220px] text-lg py-4"
          >
            Découvrir nos projets
          </Button>
        </div>
      </div>
    </main>
  );
}
