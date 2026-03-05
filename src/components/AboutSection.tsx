import { PawPrint, Award, Clock, Users } from "lucide-react";

const stats = [
  { icon: PawPrint, value: "5.000+", label: "Pets atendidos" },
  { icon: Award, value: "10+", label: "Anos de experiência" },
  { icon: Users, value: "15", label: "Profissionais" },
  { icon: Clock, value: "7 dias", label: "Por semana" },
];

const AboutSection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-card">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">
              Sobre nós
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 text-foreground leading-tight">
              Amor pelos animais é o que nos move
            </h2>
            <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
              Desde 2014, o <strong className="text-foreground">PetVida</strong> é referência em cuidado animal. Nossa equipe é formada por apaixonados por pets, que tratam cada animal como se fosse da família.
            </p>
            <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
              Utilizamos produtos de alta qualidade, equipamentos modernos e técnicas atualizadas para garantir o bem-estar e a felicidade do seu companheiro.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-background rounded-2xl p-6 text-center border border-border"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="font-heading text-3xl font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
