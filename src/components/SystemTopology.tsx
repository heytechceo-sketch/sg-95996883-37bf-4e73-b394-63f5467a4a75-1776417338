import { Server, Monitor, Wifi, HardDrive, Activity, Network } from "lucide-react";
import Image from "next/image";

export function SystemTopology() {
  const topologyDiagrams = [
    {
      title: "Endoscope PACS Topology",
      image: "/Slide11.jpg",
      description: "Video capturing and filing system for endoscopic procedures",
    },
    {
      title: "CR/X-Ray PACS Topology",
      image: "/Slide12.jpg",
      description: "DICOM-ready imaging with CR station integration",
    },
    {
      title: "Comprehensive PACS Architecture",
      image: "/Slide13.jpg",
      description: "Complete system showing all equipment types and integrations",
    },
    {
      title: "Advanced PACS Configuration",
      image: "/Slide14.jpg",
      description: "Worklist editor and multi-modality support",
    },
  ];

  const components = [
    {
      icon: Server,
      title: "PACS Server",
      description: "Central DICOM server with worklist management",
    },
    {
      icon: HardDrive,
      title: "FS-Server",
      description: "Filing system for non-DICOM equipment",
    },
    {
      icon: Monitor,
      title: "Doctor Workstation",
      description: "FS-EZViewer for image review and report generation",
    },
    {
      icon: Activity,
      title: "DICOM Ready Devices",
      description: "Ultrasound, CR, DR, CT, MRI integration",
    },
    {
      icon: Wifi,
      title: "DICOM Camera",
      description: "Wireless image capture and transmission",
    },
    {
      icon: Network,
      title: "HIS Integration",
      description: "Seamless connection with hospital information systems",
    },
  ];

  return (
    <section id="topology" className="py-20 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            System Architecture
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible PACS topology supporting multiple equipment types and workflows
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {topologyDiagrams.map((diagram, index) => (
            <div key={index} className="bg-white rounded-xl border-2 border-border overflow-hidden hover:border-primary transition-colors">
              <div className="relative aspect-[4/3] bg-muted">
                <Image
                  src={diagram.image}
                  alt={diagram.title}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading font-semibold text-xl mb-2">{diagram.title}</h3>
                <p className="text-muted-foreground">{diagram.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-muted to-background rounded-2xl p-8 md:p-12">
          <h3 className="font-heading font-bold text-2xl md:text-3xl text-center mb-8">
            System Components
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {components.map((component, index) => {
              const Icon = component.icon;
              return (
                <div key={index} className="flex gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg mb-1">{component.title}</h4>
                    <p className="text-sm text-muted-foreground">{component.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
              <div>
                <div className="text-3xl font-heading font-bold text-primary mb-1">1 Day</div>
                <div className="text-sm text-muted-foreground">Installation</div>
              </div>
              <div className="hidden md:block h-12 w-px bg-border"></div>
              <div>
                <div className="text-3xl font-heading font-bold text-primary mb-1">1 Day</div>
                <div className="text-sm text-muted-foreground">Follow-up Training</div>
              </div>
              <div className="hidden md:block h-12 w-px bg-border"></div>
              <div>
                <div className="text-3xl font-heading font-bold text-primary mb-1">100%</div>
                <div className="text-sm text-muted-foreground">Integration Success</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white border-2 border-border rounded-xl p-8">
          <h3 className="font-heading font-semibold text-xl mb-4">Key Features</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <li className="flex items-start gap-2">
              <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
              </div>
              <span className="text-muted-foreground">Multiple doctors can work simultaneously</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
              </div>
              <span className="text-muted-foreground">Doctor's room and exam room isolation</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
              </div>
              <span className="text-muted-foreground">HIS ordering process support</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
              </div>
              <span className="text-muted-foreground">Equipment query and retrieve patient worklist</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
              </div>
              <span className="text-muted-foreground">Ultrasound SR support for reporting</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
              </div>
              <span className="text-muted-foreground">Endoscope frame image capturing</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
              </div>
              <span className="text-muted-foreground">All doctor workstations can view images</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
              </div>
              <span className="text-muted-foreground">Integrated patient report generation</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}