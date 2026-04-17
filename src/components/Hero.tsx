import { Building2, MapPin, CheckCircle2 } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary via-secondary to-primary py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium">
            <CheckCircle2 className="h-4 w-4" />
            Trusted PACS Solutions in Taiwan
          </div>
          
          <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl text-white leading-tight">
            AN OUTLOOK IN<br />
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Clinics & Small Hospital
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Experiences in Taiwan - Proven PACS deployments across diverse medical specialties
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 pt-8">
            <div className="flex items-center gap-3 text-white">
              <div className="h-12 w-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Building2 className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="text-3xl font-heading font-bold">7+</div>
                <div className="text-sm text-white/80">Active Clinics</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 text-white">
              <div className="h-12 w-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="text-3xl font-heading font-bold">5</div>
                <div className="text-sm text-white/80">Medical Specialties</div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-white">
              <div className="h-12 w-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="text-3xl font-heading font-bold">100%</div>
                <div className="text-sm text-white/80">Integration Success</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}