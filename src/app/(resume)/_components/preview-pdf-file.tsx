"use client";

import React from "react";

const PreviewPdfFile: React.FC = () => {
  return (
    <div className="w-full h-full">
      <iframe
        src="/pdfs/pdf-example.pdf"
        className="w-full h-full border-0"
        title="PDF Preview"
      />
    </div>
  );
};

export default PreviewPdfFile;
