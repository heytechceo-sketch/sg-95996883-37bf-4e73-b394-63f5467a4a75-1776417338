import { Layers, Camera, FolderOpen, FileText, Edit3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function ProductsSection() {
  const products = [
    {
      icon: Layers,
      name: "DICOM Server",
      description: "Central PACS server for medical image storage and distribution",
    },
    {
      icon: FileText,
      name: "Report Engine",
      description: "Convert non-DICOM reports (ECG, lab results) to DICOM format",
    },
    {
      icon: Camera,
      name: "DICOM Camera",
      description: "Wireless image capture and instant DICOM conversion",
    },
    {
      icon: FolderOpen,
      name: "Filing System",
      description: "Video frame grabbing from endoscopes and medical equipment",
    },
    {
      icon: Edit3,
      name: "Worklist Editor",
      description: "Patient information management and workflow optimization",
    },
    {
      icon: FileText,
      name: "FS-SR",
      description: "Structured reporting for ultrasound and medical imaging",
    },
  ];

  return (
    <section id="products" className="py-20 md:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Versatile Product Suite
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive PACS solutions designed for clinics and small hospitals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Card key={index} className="border-2 hover:border-primary transition-colors">
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-xl mb-2">{product.name}</h3>
                  <p className="text-muted-foreground">{product.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-primary via-secondary to-primary rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="font-heading font-bold text-2xl md:text-3xl mb-4">
            Ready to Transform Your Clinic?
          </h3>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Installation: 1 day | Follow-up: 1 day | Full HIS integration available
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-colors"
            >
              Contact Us
            </a>
            <a
              href="#clinics"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              View Case Studies
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}