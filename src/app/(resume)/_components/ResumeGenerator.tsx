"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { FileText, Eye, Download, RefreshCw } from "lucide-react";
import ResumePDF from "./ResumePDF";
import { dummyResumeData } from "@/app/(resume)/constants/resumeData";
import ButtonDownloadPDF from "./button-download-pdf";
import dynamic from "next/dynamic";

// Dynamic import untuk PdfViewer agar hanya dijalankan di client-side
const PdfViewer = dynamic(() => import("./PdfViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-96">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Memuat PDF viewer...</p>
      </div>
    </div>
  ),
});

const ResumeGenerator: React.FC = () => {
  const [activeTab, setActiveTab] = useState("preview");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateNew = () => {
    setIsGenerating(true);
    // Simulate generation delay
    setTimeout(() => {
      setIsGenerating(false);
      setActiveTab("preview");
    }, 1000);
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">
          Resume PDF Generator
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Generate dan preview resume PDF dengan data dummy yang sudah
          disiapkan. Anda dapat melihat preview, download PDF, dan mengatur
          tampilan sesuai kebutuhan.
        </p>

        <div className="flex justify-center gap-4">
          <Button
            onClick={handleGenerateNew}
            disabled={isGenerating}
            className="flex items-center gap-2"
          >
            {isGenerating ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            {isGenerating ? "Generating..." : "Generate New"}
          </Button>
        </div>
      </div>

      {/* Resume Info Card */}
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Informasi Resume
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-lg text-blue-600">
                {dummyResumeData.personalInfo.name}
              </h3>
              <p className="text-gray-600">
                {dummyResumeData.personalInfo.title}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {dummyResumeData.personalInfo.location}
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">
                  {dummyResumeData.experience.length} Pengalaman
                </Badge>
                <Badge variant="secondary">
                  {dummyResumeData.education.length} Pendidikan
                </Badge>
                <Badge variant="secondary">
                  {dummyResumeData.skills.reduce(
                    (acc, skill) => acc + skill.items.length,
                    0
                  )}{" "}
                  Skills
                </Badge>
              </div>
              <p className="text-sm text-gray-500">
                Email: {dummyResumeData.personalInfo.email}
              </p>
              <p className="text-sm text-gray-500">
                Phone: {dummyResumeData.personalInfo.phone}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="max-w-6xl mx-auto"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="preview" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Preview PDF
          </TabsTrigger>
          <TabsTrigger value="download" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download PDF
          </TabsTrigger>
        </TabsList>

        <TabsContent value="preview" className="mt-6">
          <PdfViewer
            pdfDocument={<ResumePDF data={dummyResumeData} />}
            fileName="resume-ahmad-rizki.pdf"
            resumeData={dummyResumeData}
          />
        </TabsContent>

        <TabsContent value="download" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Download Resume PDF</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                Klik tombol di bawah untuk langsung download resume PDF yang
                sudah di-generate.
              </p>
              <div className="flex justify-center">
                <ButtonDownloadPDF
                  data={dummyResumeData}
                  fileName="resume-ahmad-rizki.pdf"
                  size="lg"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Features Info */}
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Fitur yang Tersedia</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-600">📄 PDF Generation</h4>
              <p className="text-sm text-gray-600">
                Generate PDF resume menggunakan React PDF Renderer dengan
                styling yang profesional
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-600">👁️ PDF Preview</h4>
              <p className="text-sm text-gray-600">
                Preview PDF langsung di browser dengan zoom, rotate, dan
                navigasi halaman
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-600">💾 Download</h4>
              <p className="text-sm text-gray-600">
                Download PDF resume dengan nama file yang dapat dikustomisasi
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-600">
                🎨 Responsive Design
              </h4>
              <p className="text-sm text-gray-600">
                Interface yang responsive dan user-friendly untuk semua device
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-600">
                📱 Mobile Friendly
              </h4>
              <p className="text-sm text-gray-600">
                Optimized untuk mobile dengan touch controls dan responsive
                layout
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-600">
                🔄 Real-time Update
              </h4>
              <p className="text-sm text-gray-600">
                Update data dan regenerate PDF secara real-time tanpa refresh
                halaman
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResumeGenerator;
