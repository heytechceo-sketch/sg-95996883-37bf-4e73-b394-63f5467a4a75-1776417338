import { ClinicCard } from "@/components/ClinicCard";
import { clinics } from "@/data/clinics";

export function ClinicsShowcase() {
  return (
    <section id="clinics" className="py-24 bg-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground">
            WHERE IN THE MARKET?
          </h2>
          <p className="text-xl text-muted-foreground">
            ...in all kind clinics, all over the country
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm border border-primary/20">
              O&G
            </span>
            <span className="px-4 py-2 rounded-full bg-secondary/10 text-secondary font-medium text-sm border border-secondary/20">
              IVF
            </span>
            <span className="px-4 py-2 rounded-full bg-accent/10 text-accent-foreground font-medium text-sm border border-accent/20">
              Internal Medicine
            </span>
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm border border-primary/20">
              ENT
            </span>
            <span className="px-4 py-2 rounded-full bg-secondary/10 text-secondary font-medium text-sm border border-secondary/20">
              Rehabilitation
            </span>
            <span className="px-4 py-2 rounded-full bg-accent/10 text-accent-foreground font-medium text-sm border border-accent/20">
              Veterinary
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {clinics.map((clinic) => (
            <ClinicCard key={clinic.id} clinic={clinic} />
          ))}
        </div>
      </div>
    </section>
  );
}