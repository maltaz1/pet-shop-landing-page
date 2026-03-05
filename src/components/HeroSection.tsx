import heroImage from "@/assets/hero-pets.jpg";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Golden retriever e gato em um ambiente aconchegante"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-1.5 text-sm font-semibold text-primary-foreground backdrop-blur-sm mb-6">
            <Heart className="w-4 h-4" />
            Cuidado com amor
          </span>
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Seu pet merece o{" "}
            <span className="text-primary">melhor</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 font-body mb-8 max-w-md">
            Banho, tosa, veterinário e muito carinho. Tudo o que seu melhor amigo precisa em um só lugar.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="text-lg px-8 py-6 rounded-full font-semibold shadow-lg">
              Agendar Agora
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 rounded-full font-semibold border-primary-foreground text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20"
            >
              Nossos Serviços
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
