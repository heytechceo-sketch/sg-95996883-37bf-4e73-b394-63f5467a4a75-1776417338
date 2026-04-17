import Link from "next/link";
import { ExternalLink, Building, CheckCircle2, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Clinic } from "@/data/clinics";

interface ClinicCardProps {
  clinic: Clinic;
}

export function ClinicCard({ clinic }: ClinicCardProps) {
  const Icon = clinic.specialtyIcon;

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-b">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <div className="space-y-2 flex-1">
              <h3 className="font-heading font-bold text-xl text-foreground leading-tight">
                {clinic.name}
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground border-secondary/30">
                  {clinic.specialty}
                </Badge>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Building className="h-3.5 w-3.5" />
                  {clinic.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-4">
        <div className="rounded-lg border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Equipment</TableHead>
                <TableHead className="font-semibold">EWeb Product</TableHead>
                <TableHead className="font-semibold">Remarks</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clinic.equipment.map((item, idx) => (
                <TableRow key={idx} className="hover:bg-muted/30">
                  <TableCell className="font-medium">{item.equipment}</TableCell>
                  <TableCell>{item.ewebProduct}</TableCell>
                  <TableCell className="text-muted-foreground">{item.remarks || "—"}</TableCell>
                </TableRow>
              ))}
              <TableRow className="bg-muted/20">
                <TableCell className="font-semibold">HIS Integration</TableCell>
                <TableCell colSpan={2}>
                  <div className="flex items-center gap-2">
                    {clinic.hisIntegration ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span className="text-green-700 font-medium">Yes</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground font-medium">No</span>
                      </>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        <Link
          href={clinic.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          Visit Website
          <ExternalLink className="h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}