import { Server, Monitor, Wifi, HardDrive, Activity, Network } from "lucide-react";
import Image from "next/image";

export function SystemTopology() {
  const architectures = [
    {
      title: "Endoscope PACS Configuration",
      image: "/Slide11.jpg",
      description: "Specialized setup for endoscopy with frame grabbing and filing system",
    },
    {
      title: "CR/X-Ray PACS Configuration",
      image: "/Slide12.jpg",
      description: "Digital radiography integration with CR station and DICOM workflow",
    },
    {
      title: "FS-SR Workstation",
      image: "/3._FS-SR_Workstation_partner_page-0028.jpg",
      description: "Complete structured reporting workstation for medical imaging and diagnostic workflow",
    },
    {
      title: "Advanced Worklist Configuration",
      image: "/Slide14.jpg",
      description: "Enhanced setup with Worklist Editor for patient management and workflow optimization",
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
            Flexible PACS topologies designed for various clinic scenarios and equipment configurations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {architectures.map((arch, index) => (
            <div key={index} className="bg-card rounded-xl overflow-hidden border-2 border-border hover:border-primary transition-colors">
              <div className="relative aspect-video bg-muted">
                <Image
                  src={arch.image}
                  alt={arch.title}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading font-semibold text-xl mb-2">{arch.title}</h3>
                <p className="text-muted-foreground">{arch.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 rounded-2xl p-8 md:p-12 border-2 border-primary/20">
          <h3 className="font-heading font-bold text-2xl md:text-3xl text-center mb-8">
            Comprehensive PACS Architecture
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border-2 border-primary/20">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Server className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-heading font-semibold mb-2">HIS Integration</h4>
              <p className="text-sm text-muted-foreground">Seamless hospital information system connection</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border-2 border-primary/20">
              <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <HardDrive className="h-8 w-8 text-secondary" />
              </div>
              <h4 className="font-heading font-semibold mb-2">PACS Server</h4>
              <p className="text-sm text-muted-foreground">Central image storage and distribution</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border-2 border-primary/20">
              <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <Monitor className="h-8 w-8 text-accent" />
              </div>
              <h4 className="font-heading font-semibold mb-2">Workstation</h4>
              <p className="text-sm text-muted-foreground">FS-EZViewer for image review and reporting</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border-2 border-primary/20">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Network className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-heading font-semibold mb-2">Medical Devices</h4>
              <p className="text-sm text-muted-foreground">DICOM Ready equipment integration</p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-lg text-muted-foreground mb-2">
              <strong>Installation:</strong> 1 day | <strong>Follow-up:</strong> 1 day
            </p>
            <p className="text-sm text-muted-foreground">
              Complete deployment with training and support
            </p>
          </div>
        </div>

        <div className="mt-16 bg-card rounded-xl p-8 border-2 border-border">
          <h3 className="font-heading font-semibold text-xl mb-6 text-center">Key Features</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <li className="flex items-start gap-3">
              <Server className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Eligible for multiple doctors to work simultaneously</span>
            </li>
            <li className="flex items-start gap-3">
              <Monitor className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Doctor's room and Exam room won't interfere with each other</span>
            </li>
            <li className="flex items-start gap-3">
              <Network className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Support HIS ordering process, equipment can query/retrieve patient worklist</span>
            </li>
            <li className="flex items-start gap-3">
              <Activity className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Specifically support Ultrasound SR for reporting, and Endoscope frame image capturing</span>
            </li>
            <li className="flex items-start gap-3">
              <HardDrive className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <span>All doctors' room can view images and generating patient report</span>
            </li>
            <li className="flex items-start gap-3">
              <Wifi className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Wireless DICOM Camera support for mobile image capture</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}