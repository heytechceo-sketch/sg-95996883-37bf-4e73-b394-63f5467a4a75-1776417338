import { Server, Monitor, Wifi, HardDrive, Activity, Network } from "lucide-react";
import { Card } from "@/components/ui/card";

export function SystemTopology() {
  return (
    <section id="topology" className="py-24 bg-background">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground">
            GENERAL TOPOLOGY
          </h2>
          <p className="text-xl text-muted-foreground">
            Complete PACS architecture for clinics and small hospitals
          </p>
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-lg bg-accent/10 border border-accent/20 text-sm font-medium">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-accent" />
              <span>Installation: 1 day</span>
            </div>
            <div className="h-4 w-px bg-accent/30"></div>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-accent" />
              <span>Follow up: 1 day</span>
            </div>
          </div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 rounded-3xl blur-3xl"></div>
          
          <div className="relative bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8 md:p-12 border border-border/50 backdrop-blur-sm">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 bg-background/50 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Server className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-lg">HIS Server</h3>
                </div>
                <p className="text-sm text-muted-foreground">Hospital Information System integration</p>
              </Card>

              <Card className="p-6 bg-background/50 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <HardDrive className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="font-heading font-bold text-lg">PACS Server</h3>
                </div>
                <p className="text-sm text-muted-foreground">Central image archive and worklist management</p>
              </Card>

              <Card className="p-6 bg-background/50 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Monitor className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-heading font-bold text-lg">Workstation</h3>
                </div>
                <p className="text-sm text-muted-foreground">Image viewing and report generation</p>
              </Card>
            </div>

            <div className="flex items-center justify-center mb-8">
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-border to-transparent"></div>
              <Network className="h-8 w-8 text-primary mx-4 shrink-0" />
              <div className="h-1 w-full bg-gradient-to-r from-border via-transparent to-transparent"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 text-center">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-2">
                  <Wifi className="h-4 w-4 text-primary" />
                </div>
                <p className="font-medium text-sm mb-1">DICOM Ready</p>
                <p className="text-xs text-muted-foreground">US, CR, DR, CT, MRI</p>
              </div>

              <div className="p-4 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 text-center">
                <div className="h-8 w-8 rounded-lg bg-secondary/10 flex items-center justify-center mx-auto mb-2">
                  <Monitor className="h-4 w-4 text-secondary" />
                </div>
                <p className="font-medium text-sm mb-1">Report Engine</p>
                <p className="text-xs text-muted-foreground">ECG, Lab reports</p>
              </div>

              <div className="p-4 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 text-center">
                <div className="h-8 w-8 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-2">
                  <Activity className="h-4 w-4 text-accent" />
                </div>
                <p className="font-medium text-sm mb-1">Filing System</p>
                <p className="text-xs text-muted-foreground">Endoscope capture</p>
              </div>

              <div className="p-4 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 text-center">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-2">
                  <Wifi className="h-4 w-4 text-primary" />
                </div>
                <p className="font-medium text-sm mb-1">DICOM Camera</p>
                <p className="text-xs text-muted-foreground">Wireless capture</p>
              </div>
            </div>

            <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border border-border/50">
              <h4 className="font-heading font-bold text-lg mb-3">Key Features</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <li className="flex items-start gap-2 text-sm">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-xs">✓</span>
                  </div>
                  <span>Multiple doctors can work simultaneously</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-xs">✓</span>
                  </div>
                  <span>Doctor's room and exam room won't interfere</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-xs">✓</span>
                  </div>
                  <span>HIS ordering process support</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-xs">✓</span>
                  </div>
                  <span>Ultrasound SR for reporting</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-xs">✓</span>
                  </div>
                  <span>Endoscope frame image capturing</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-xs">✓</span>
                  </div>
                  <span>All doctors can view images and generate reports</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}