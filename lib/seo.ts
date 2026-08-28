/**
 * SEO utilities for medical professional
 */

import type { Metadata } from "next";

interface DoctorMetadataProps {
  name: string;
  title: string;
  description: string;
  imageUrl: string;
  location?: string;
  email?: string;
  phone?: string;
  siteUrl?: string;
}

export const generateDoctorMetadata = ({
  name,
  title,
  description,
  imageUrl,
  location,
  email,
  phone,
  siteUrl = "https://medical-doctor-portfolio.example.com",
}: DoctorMetadataProps): Metadata => {
  const fullTitle = `${name} | ${title}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "doctor",
      "physician",
      "medical",
      "healthcare",
      location || "",
      name,
    ].filter(Boolean),
    authors: [{ name }],
    openGraph: {
      type: "profile",
      title: fullTitle,
      description,
      url: siteUrl,
      siteName: name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${name} - ${title}`,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
    robots: "index, follow",
    alternates: {
      canonical: siteUrl,
    },
  };
};

export const generateMedicalStructuredData = (doctorProfile: any) => {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: doctorProfile.name,
    jobTitle: doctorProfile.title,
    description: doctorProfile.biography,
    image: doctorProfile.imageUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: doctorProfile.contact?.location || "",
    },
    email: doctorProfile.contact?.email,
    telephone: doctorProfile.contact?.phone,
    // Only include if information is real and verifiable
    ...(doctorProfile.credentials?.license && {
      licenseNumber: doctorProfile.credentials.license,
    }),
  };
};
