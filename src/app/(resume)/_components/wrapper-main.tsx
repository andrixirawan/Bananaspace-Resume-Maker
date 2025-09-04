"use client";

import React from "react";
import PreviewPdfFile from "./preview-pdf-file";
import PreviewResumePDF from "./preview-resume-pdf";
import { ResumeData } from "@/app/(resume)/constants/types";

interface WrapperMainProps {
  data: ResumeData;
  showStaticPdf?: boolean;
}

const WrapperMain: React.FC<WrapperMainProps> = ({
  data,
  showStaticPdf = false,
}) => {
  return (
    <div className="flex-1 border h-screen">
      <div className="h-full">
        {showStaticPdf ? <PreviewPdfFile /> : <PreviewResumePDF data={data} />}
      </div>
    </div>
  );
};

export default WrapperMain;
