"use client";

import React, { useState, useEffect } from "react";
import { pdf } from "@react-pdf/renderer";
import ResumePDF from "./ResumePDF";
import { ResumeData } from "@/app/(resume)/constants/types";

interface PreviewResumePDFProps {
  data: ResumeData;
}

const PreviewResumePDF: React.FC<PreviewResumePDFProps> = ({ data }) => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const generatePDF = async () => {
      try {
        // Generate PDF blob dari ResumePDF component
        const pdfElement = <ResumePDF data={data} />;
        const blob = await pdf(pdfElement).toBlob();

        // Create URL untuk iframe
        const url = URL.createObjectURL(blob);
        setPdfUrl(url);
        setIsLoading(false);
      } catch (error) {
        console.error("Error generating PDF:", error);
        setIsLoading(false);
      }
    };

    generatePDF();

    // Cleanup URL saat component unmount
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [data]);

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Generating PDF...</p>
        </div>
      </div>
    );
  }

  if (!pdfUrl) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center text-red-600">
          <p>Error generating PDF</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <iframe
        src={pdfUrl}
        className="w-full h-full border-0"
        title="Resume PDF Preview"
      />
    </div>
  );
};

export default PreviewResumePDF;
