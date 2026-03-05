import { Scissors, Stethoscope, Bath, Home } from "lucide-react";

const services = [
  {
    icon: Bath,
    title: "Banho & Hidratação",
    description: "Banho completo com produtos premium, secagem e perfume especial para seu pet.",
  },
  {
    icon: Scissors,
    title: "Tosa Artística",
    description: "Profissionais especializados em raças diversas, com acabamento impecável.",
  },
  {
    icon: Stethoscope,
    title: "Veterinário",
    description: "Consultas, vacinas e check-ups com veterinários experientes e carinhosos.",
  },
  {
    icon: Home,
    title: "Hotel & Creche",
    description: "Ambiente seguro e divertido para seu pet enquanto você estiver fora.",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-24 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            O que oferecemos
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Nossos Serviços
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-lg">
            Cuidamos do seu pet com todo o carinho e profissionalismo que ele merece.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-border"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
