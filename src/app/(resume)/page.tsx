"use client";

import { dummyResumeData } from "@/app/(resume)/constants/resumeData";
import WrapperSidebar from "./_components/wrapper-sidebar";
import WrapperMain from "./_components/wrapper-main";
import { useIsMobile } from "@/hooks/use-mobile";
import { Monitor, Smartphone } from "lucide-react";

export default function Home() {
  const isMobile = useIsMobile();

  // Tampilkan UI khusus mobile jika dibuka di mobile
  if (isMobile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="mb-6">
            <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Monitor className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Desktop Only
            </h1>
            <p className="text-gray-600 mb-6">
              Aplikasi Resume Generator ini dirancang khusus untuk desktop.
              Silakan buka di komputer atau laptop untuk pengalaman terbaik.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 text-sm text-gray-500">
              <Smartphone className="h-4 w-4" />
              <span>Mobile Device Detected</span>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">
                Mengapa Desktop?
              </h3>
              <ul className="text-sm text-blue-800 space-y-1 text-left">
                <li>• Layout sidebar yang optimal</li>
                <li>• Preview PDF yang lebih baik</li>
                <li>• Pengalaman editing yang nyaman</li>
                <li>• Fitur download yang lengkap</li>
              </ul>
            </div>

            <div className="text-xs text-gray-400">
              <p>Gunakan desktop atau laptop untuk mengakses aplikasi ini</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tampilkan UI desktop normal
  return (
    <section className="flex h-full">
      <WrapperSidebar data={dummyResumeData} />
      <WrapperMain data={dummyResumeData} />
    </section>
  );
}
