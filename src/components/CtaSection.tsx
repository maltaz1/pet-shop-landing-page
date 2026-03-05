import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const CtaSection = () => {
  return (
    <section className="py-24 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="bg-primary rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full border-4 border-primary-foreground" />
            <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full border-4 border-primary-foreground" />
            <div className="absolute top-1/2 left-1/3 w-20 h-20 rounded-full border-4 border-primary-foreground" />
          </div>
          <div className="relative z-10">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Agende uma visita hoje!
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-md mx-auto mb-8">
              Primeira consulta com 20% de desconto. Seu pet vai adorar conhecer nosso espaço.
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6 rounded-full font-semibold shadow-lg"
            >
              <Phone className="w-5 h-5 mr-2" />
              (11) 99999-9999
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
