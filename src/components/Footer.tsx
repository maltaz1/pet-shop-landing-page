import { PawPrint, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground py-16 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <PawPrint className="w-7 h-7 text-primary" />
              <span className="font-heading text-2xl font-bold text-primary-foreground">
                PetVida
              </span>
            </div>
            <p className="text-primary-foreground/60 leading-relaxed">
              Cuidando do seu melhor amigo com amor e dedicação desde 2014.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold text-primary-foreground mb-4">
              Horário
            </h4>
            <div className="space-y-2 text-primary-foreground/60">
              <p>Seg - Sex: 8h às 20h</p>
              <p>Sábado: 8h às 18h</p>
              <p>Domingo: 9h às 14h</p>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold text-primary-foreground mb-4">
              Contato
            </h4>
            <div className="space-y-3 text-primary-foreground/60">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                Rua dos Animais, 123 - São Paulo
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                (11) 99999-9999
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                contato@petvida.com.br
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-primary-foreground/40 text-sm">
          © 2024 PetVida. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
