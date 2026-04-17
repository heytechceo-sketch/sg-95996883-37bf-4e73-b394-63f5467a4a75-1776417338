import { Server, Monitor, Wifi, HardDrive, Activity, Network } from "lucide-react";
import Image from "next/image";

export function SystemTopology() {
  const architectures = [
  {
    title: "Endoscope PACS Configuration",
    image: "/Slide11.jpg",
    description: "Specialized setup for endoscopy with frame grabbing and filing system"
  },
  {
    title: "CR/X-Ray PACS Configuration",
    image: "/Slide12.jpg",
    description: "Digital radiography integration with CR station and DICOM workflow"
  },
  {
    title: "Multi-Equipment PACS Integration",
    image: "/Slide13.jpg",
    description: "Versatile architecture supporting DICOM Ready, Report Engine, Filing System, and DICOM Camera"
  },
  {
    title: "Advanced Worklist Configuration",
    image: "/Slide14.jpg",
    description: "Enhanced setup with Worklist Editor for patient management and workflow optimization"
  }];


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
          {architectures.map((arch, index) =>
          <div key={index} className="bg-card rounded-xl overflow-hidden border-2 border-border hover:border-primary transition-colors">
              <div className="relative aspect-video bg-muted">
                <Image
                src="/3._FS-SR_Workstation_partner_page-0028.jpg"
                alt={arch.title}
                fill
                className="object-contain" />
              
              </div>
              <div className="p-6">
                <h3 className="font-heading font-semibold text-xl mb-2">FS-SR Workstation</h3>
                <p className="text-muted-foreground">Complete end-to-end PACS solution with FS-SR Workstation for structured reporting and medical imaging workflow</p>
              </div>
            </div>
          )}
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
    </section>);

}