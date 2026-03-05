import { PawPrint } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 py-5 px-6 md:px-12">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PawPrint className="w-7 h-7 text-primary" />
          <span className="font-heading text-2xl font-bold text-primary-foreground">
            PetVida
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-primary-foreground/80 font-semibold text-sm">
          <a href="#" className="hover:text-primary transition-colors">Início</a>
          <a href="#" className="hover:text-primary transition-colors">Serviços</a>
          <a href="#" className="hover:text-primary transition-colors">Sobre</a>
          <a href="#" className="hover:text-primary transition-colors">Contato</a>
        </div>

        <Button className="rounded-full px-6 font-semibold shadow-md">
          Agendar
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
