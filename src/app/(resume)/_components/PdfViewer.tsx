"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Eye } from "lucide-react";
import { pdf } from "@react-pdf/renderer";
import ButtonDownloadPDF from "./button-download-pdf";
import { ResumeData } from "@/app/(resume)/constants/types";

interface PdfViewerProps {
  pdfDocument: React.ReactElement<any>;
  fileName?: string;
  resumeData?: ResumeData;
}

const PdfViewer: React.FC<PdfViewerProps> = ({
  pdfDocument,
  fileName = "resume.pdf",
  resumeData,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  // Generate PDF blob
  useEffect(() => {
    const generatePDF = async () => {
      setIsGenerating(true);
      try {
        const blob = await pdf(pdfDocument).toBlob();
        setPdfBlob(blob);
        const url = URL.createObjectURL(blob);
        setPdfUrl(url);
      } catch (error) {
        console.error("Error generating PDF:", error);
      } finally {
        setIsGenerating(false);
      }
    };

    generatePDF();
  }, [pdfDocument]);

  if (isGenerating) {
    return (
      <Card className="w-full max-w-6xl mx-auto">
        <CardContent className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Memuat PDF...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!pdfBlob || !pdfUrl) {
    return (
      <Card className="w-full max-w-6xl mx-auto">
        <CardContent className="flex items-center justify-center h-96">
          <div className="text-center text-red-600">
            <p>Error memuat PDF</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold">Resume PDF Viewer</CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(pdfUrl, "_blank")}
              className="flex items-center gap-2"
            >
              <Eye className="h-4 w-4" />
              Buka di Tab Baru
            </Button>
            {resumeData && (
              <ButtonDownloadPDF
                data={resumeData}
                fileName={fileName}
                size="sm"
              />
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="h-[800px] border border-gray-300 rounded-lg overflow-hidden">
          <iframe src={pdfUrl} className="w-full h-full" title="PDF Preview" />
        </div>
        <div className="text-sm text-gray-500 mt-4 text-center">
          File:{" "}
          <code className="bg-gray-200 px-2 py-1 rounded">{fileName}</code>
        </div>
      </CardContent>
    </Card>
  );
};

export default PdfViewer;
