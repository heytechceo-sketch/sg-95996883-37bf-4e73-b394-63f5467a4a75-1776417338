import { Layers, Camera, FolderOpen, FileText, Edit3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ProductsSection() {
  const products = [
    {
      icon: FileText,
      name: "Report Engine",
      description: "Convert non-DICOM documents (JPG, BMP, PDF, Word) into printable reports. Perfect for ECG, lab results, and embryo analysis.",
      color: "primary",
    },
    {
      icon: Camera,
      name: "DICOM Camera",
      description: "Wireless image capture solution for tablets and mobile devices. Ideal for documenting procedures and patient conditions.",
      color: "secondary",
    },
    {
      icon: FolderOpen,
      name: "Filing System",
      description: "Frame-by-frame video capture for endoscopy procedures. Seamlessly integrate non-DICOM visual data into your PACS.",
      color: "accent",
    },
    {
      icon: Layers,
      name: "FS SR",
      description: "Advanced structured reporting for ultrasound. Generate professional reports with integrated image viewing capabilities.",
      color: "primary",
    },
    {
      icon: Edit3,
      name: "Worklist Editor",
      description: "Manual patient information entry for clinics without HIS integration. Streamline workflow and maintain data accuracy.",
      color: "secondary",
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return "bg-primary/10 text-primary";
      case "secondary":
        return "bg-secondary/10 text-secondary";
      case "accent":
        return "bg-accent/10 text-accent";
      default:
        return "bg-primary/10 text-primary";
    }
  };

  return (
    <section id="products" className="py-24 bg-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground">
            Versatile Product Offering
          </h2>
          <p className="text-xl text-muted-foreground">
            Complete solutions for complex medical imaging applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product, idx) => {
            const Icon = product.icon;
            return (
              <Card key={idx} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${getColorClasses(product.color)}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="font-heading text-xl">{product.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="max-w-4xl mx-auto mt-16 p-8 md:p-12 rounded-2xl bg-gradient-to-br from-primary via-secondary to-primary text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
          
          <div className="relative text-center space-y-6">
            <h3 className="font-heading font-bold text-3xl md:text-4xl">
              Ready to Transform Your Clinic?
            </h3>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              Join the growing network of healthcare providers in Taiwan using EWeb PACS solutions. Fast installation, reliable support, and proven results.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-white text-primary font-semibold hover:bg-white/90 transition-colors shadow-lg"
              >
                Request a Demo
              </a>
              <a
                href="#clinics"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-white/10 backdrop-blur-sm text-white font-semibold hover:bg-white/20 transition-colors border border-white/20"
              >
                View Case Studies
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}