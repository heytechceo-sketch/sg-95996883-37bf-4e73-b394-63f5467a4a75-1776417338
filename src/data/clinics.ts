import { Baby, Microscope, Stethoscope, Ear, Activity, PawPrint } from "lucide-react";

export interface EquipmentItem {
  equipment: string;
  ewebProduct: string;
  remarks?: string;
}

export interface Clinic {
  id: number;
  name: string;
  specialty: string;
  specialtyIcon: any;
  location: string;
  website: string;
  equipment: EquipmentItem[];
  hisIntegration: boolean;
}

export const clinics: Clinic[] = [
  {
    id: 1,
    name: "Binkun Women and Children Hospital",
    specialty: "O&G, Pediatric",
    specialtyIcon: Baby,
    location: "Hualien, Taiwan",
    website: "http://www.binkun.com.tw/index.php?fn=web/index",
    hisIntegration: true,
    equipment: [
      { equipment: "X Ray (DR)", ewebProduct: "DICOM x 1" },
      { equipment: "Ultrasound x 5", ewebProduct: "DICOM x 5" },
      { equipment: "Ultrasound x 1 – high level", ewebProduct: "DICOM, SR x 1", remarks: "GE Logic E-10" },
      { equipment: "Endoscope x 1", ewebProduct: "Filing System" },
      { equipment: "DICOM Camera x 5", ewebProduct: "", remarks: "Picture baby" },
      { equipment: "Viewer x 5", ewebProduct: "", remarks: "Reading/reporting" },
    ],
  },
  {
    id: 2,
    name: "Nuwa Fertility Center",
    specialty: "IVF, O&G",
    specialtyIcon: Microscope,
    location: "Hsinchu, Taiwan",
    website: "https://www.nuwacare.com/",
    hisIntegration: true,
    equipment: [
      { equipment: "X-Ray (DR) x 1", ewebProduct: "DICOM x 1" },
      { equipment: "Endoscope x 1", ewebProduct: "Filing System x 1", remarks: "Hysteroscopy" },
      { equipment: "Ultrasound x 5", ewebProduct: "DICOM, SR x 5" },
      { equipment: "Lab instruments", ewebProduct: "Report Engine x 3", remarks: "embryo analyzer" },
      { equipment: "Viewer x 5", ewebProduct: "", remarks: "Reading/reporting" },
    ],
  },
  {
    id: 3,
    name: "Mega Trust Clinic",
    specialty: "Internal Medicine",
    specialtyIcon: Stethoscope,
    location: "Kaohsiung, Taiwan",
    website: "https://www.megatrustclinic.com.tw/index.html#",
    hisIntegration: false,
    equipment: [
      { equipment: "Endoscope x 1", ewebProduct: "DICOM x 1", remarks: "DICOM ready" },
      { equipment: "ECG x 3", ewebProduct: "Report Engine x 3" },
      { equipment: "Ultrasound x 5", ewebProduct: "DICOM, SR x 5" },
      { equipment: "DICOM camera x 3", ewebProduct: "", remarks: "Document scanning" },
      { equipment: "Viewer x 5", ewebProduct: "", remarks: "Reading/reporting" },
      { equipment: "Worklist editor x 1", ewebProduct: "", remarks: "Enter patient info" },
    ],
  },
  {
    id: 4,
    name: "Excell ENT Clinic",
    specialty: "ENT",
    specialtyIcon: Ear,
    location: "Hsinchu, Taiwan",
    website: "https://www.facebook.com/excellENTclinic/",
    hisIntegration: false,
    equipment: [
      { equipment: "Endoscope x 1", ewebProduct: "Filing system x 1" },
      { equipment: "Ultrasound x 1", ewebProduct: "DICOM x 1" },
      { equipment: "Viewer x 5", ewebProduct: "", remarks: "Reading/reporting" },
      { equipment: "Worklist editor x 1", ewebProduct: "", remarks: "Enter patient info" },
    ],
  },
  {
    id: 5,
    name: "Syu Kang Sport Clinic",
    specialty: "Rehab, Sports Medicine",
    specialtyIcon: Activity,
    location: "Nantou, Taiwan",
    website: "http://www.skclinic.com.tw/",
    hisIntegration: false,
    equipment: [
      { equipment: "CR x 1", ewebProduct: "DICOM x 1", remarks: "DICOM ready" },
      { equipment: "Ultrasound x 2", ewebProduct: "DICOM, SR x 2" },
      { equipment: "Viewer x 5", ewebProduct: "", remarks: "Reading/reporting" },
      { equipment: "Worklist editor x 1", ewebProduct: "", remarks: "Enter patient info" },
    ],
  },
  {
    id: 6,
    name: "Evergreen Animal Hospital",
    specialty: "VET",
    specialtyIcon: PawPrint,
    location: "Keelung, Taiwan",
    website: "https://www.egah.com.tw/hospital",
    hisIntegration: false,
    equipment: [
      { equipment: "Endoscope", ewebProduct: "Filing System" },
      { equipment: "US", ewebProduct: "DICOM", remarks: "DICOM Ready" },
      { equipment: "CT x 1", ewebProduct: "DICOM x 1", remarks: "DICOM Ready" },
      { equipment: "DX x 1", ewebProduct: "DICOM x 1", remarks: "DICOM Ready" },
      { equipment: "Lab report", ewebProduct: "Report Engine x 3" },
      { equipment: "iPad", ewebProduct: "DICOM Viewer x 3", remarks: "平板瀏覽影像" },
      { equipment: "Viewer x 10", ewebProduct: "" },
    ],
  },
  {
    id: 7,
    name: "Jong Shing Animal Hospital",
    specialty: "VET",
    specialtyIcon: PawPrint,
    location: "Kaohsiung, Taiwan",
    website: "https://www.jsah.com.tw/",
    hisIntegration: false,
    equipment: [
      { equipment: "US", ewebProduct: "DICOM", remarks: "DICOM Ready" },
      { equipment: "CT x 1", ewebProduct: "DICOM x 1", remarks: "DICOM Ready" },
      { equipment: "MRI x 1", ewebProduct: "DICOM x 1", remarks: "DICOM Ready" },
      { equipment: "DX x 1", ewebProduct: "DICOM x 1", remarks: "DICOM Ready" },
      { equipment: "iPad photo", ewebProduct: "DICOM Camera" },
      { equipment: "DICOM Viewer x 25", ewebProduct: "" },
    ],
  },
];