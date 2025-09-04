"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Download, RefreshCw } from "lucide-react";
import { pdf } from "@react-pdf/renderer";
import { ResumeData } from "@/app/(resume)/constants/types";
import ResumePDF from "./ResumePDF";

interface ButtonDownloadPDFProps {
  data: ResumeData;
  fileName?: string;
  variant?:
    | "default"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | "destructive";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  children?: React.ReactNode;
  showIcon?: boolean;
  showLoadingText?: boolean;
}

const ButtonDownloadPDF: React.FC<ButtonDownloadPDFProps> = ({
  data,
  fileName = "resume.pdf",
  variant = "default",
  size = "default",
  className = "",
  children,
  showIcon = true,
  showLoadingText = true,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);

  // Generate PDF blob saat data berubah
  useEffect(() => {
    const generatePDF = async () => {
      try {
        const pdfElement = <ResumePDF data={data} />;
        const blob = await pdf(pdfElement).toBlob();
        setPdfBlob(blob);
      } catch (error) {
        console.error("Error generating PDF:", error);
      }
    };

    generatePDF();
  }, [data]);

  const handleDownloadPDF = async () => {
    if (!pdfBlob) {
      console.error("PDF blob is not ready yet");
      return;
    }

    setIsGenerating(true);
    try {
      // Create download link
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;

      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Cleanup
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading PDF:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const getButtonText = () => {
    if (children) return children;

    if (!pdfBlob) {
      return "Preparing PDF...";
    }

    if (isGenerating && showLoadingText) {
      return "Downloading...";
    }

    return "Download PDF";
  };

  const getIcon = () => {
    if (isGenerating || !pdfBlob) {
      return <RefreshCw className="h-4 w-4 animate-spin" />;
    }

    if (showIcon) {
      return <Download className="h-4 w-4" />;
    }

    return null;
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleDownloadPDF}
      disabled={isGenerating || !pdfBlob}
      className={`flex items-center gap-2 ${className}`}
    >
      {getIcon()}
      {getButtonText()}
    </Button>
  );
};

export default ButtonDownloadPDF;
