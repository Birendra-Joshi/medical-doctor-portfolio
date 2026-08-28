export interface DoctorProfile {
  name: string;
  title: string;
  tagline: string;
  biography: string;
  imageUrl: string;
  imageAlt: string;
  contact: {
    email: string;
    phone: string;
    location: string;
  };
  social: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
  credentials: {
    license: string;
    licenseYear: number;
  };
  education: Array<{
    year: number;
    institution: string;
    degree: string;
    description: string;
  }>;
  training: Array<{
    year: number;
    institution: string;
    specialization: string;
    duration: string;
  }>;
  clinicalInterests: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  certifications: Array<{
    name: string;
    institution: string;
    year: number;
    description: string;
  }>;
  research: Array<{
    title: string;
    year: number;
    description: string;
  }>;
}

export const doctorProfile: DoctorProfile = {
  name: "[Doctor Full Name]",
  title: "Licensed Medical Doctor",
  tagline: "Compassionate care, grounded in medical knowledge.",
  biography:
    "[Professional biography describing the doctor's approach to healthcare, commitment to patient care, and clinical philosophy. This section should reflect the doctor's core values and professional identity.]",
  imageUrl: "[Replace with professional doctor portrait URL]",
  imageAlt: "Dr. [Name] - Licensed Medical Doctor",
  contact: {
    email: "[email@example.com]",
    phone: "[+1 (XXX) XXX-XXXX]",
    location: "[City, State]",
  },
  social: {
    linkedin: "",
    twitter: "",
    instagram: "",
  },
  credentials: {
    license: "[Medical License Number]",
    licenseYear: 2026,
  },
  education: [
    {
      year: 2026,
      institution: "[Medical College/University Name]",
      degree: "Doctor of Medicine (MD) / Bachelor of Medicine, Bachelor of Surgery (MBBS)",
      description:
        "[Description of medical education, research focus, or notable achievements during medical school]",
    },
  ],
  training: [
    {
      year: 2026,
      institution: "[Training Institution/Hospital]",
      specialization: "[Clinical Specialization or Training Focus]",
      duration: "[Duration of training]",
    },
  ],
  clinicalInterests: [
    {
      title: "[Clinical Interest 1]",
      description:
        "[Description of clinical interest and approach to this area of medicine]",
      icon: "stethoscope",
    },
    {
      title: "[Clinical Interest 2]",
      description:
        "[Description of clinical interest and approach to this area of medicine]",
      icon: "heart",
    },
    {
      title: "[Clinical Interest 3]",
      description:
        "[Description of clinical interest and approach to this area of medicine]",
      icon: "activity",
    },
  ],
  certifications: [
    {
      name: "[Certification Name]",
      institution: "[Issuing Organization]",
      year: 2026,
      description: "[Brief description of the certification]",
    },
  ],
  research: [],
};
