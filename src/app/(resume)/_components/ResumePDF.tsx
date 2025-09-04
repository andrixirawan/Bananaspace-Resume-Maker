"use client";

import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { ResumeData } from "@/app/(resume)/constants/types";

// Konstanta untuk ukuran kertas dan margin
const PAPER_CONFIG = {
  // DPI (Dots Per Inch) - resolusi untuk rendering
  DPI: 96, // Standar web/Word/PowerPoint

  // Ukuran A4 dalam mm
  A4_WIDTH_MM: 210,
  A4_HEIGHT_MM: 297,

  // Margin dalam mm
  MARGIN_TOP_MM: 15,
  MARGIN_BOTTOM_MM: 15,
  MARGIN_LEFT_MM: 15,
  MARGIN_RIGHT_MM: 15,

  // Color
  COLOR_PRIMARY: "#0D0D0D",
  COLOR_SECONDARY: "#424242",

  // Konversi mm ke pixel berdasarkan DPI
  // Rumus: mm ÷ 25.4 × DPI
  MM_TO_PX_RATIO: 96 / 25.4, // ≈ 3.779527559
};

// DPI presets untuk berbagai kebutuhan
const DPI_PRESETS = {
  WEB_STANDARD: 72, // Layar biasa/web
  WEB_HIGH: 96, // Web/Word/PowerPoint (default)
  PRINT_QUALITY: 300, // Print high quality
};

// Fungsi untuk menghitung ukuran berdasarkan DPI
const calculatePaperSize = (dpi: number = PAPER_CONFIG.DPI) => {
  const ratio = dpi / 25.4;
  return {
    width: Math.round(PAPER_CONFIG.A4_WIDTH_MM * ratio),
    height: Math.round(PAPER_CONFIG.A4_HEIGHT_MM * ratio),
  };
};

// Fungsi untuk menghitung margin berdasarkan DPI
const calculateMargins = (dpi: number = PAPER_CONFIG.DPI) => {
  const ratio = dpi / 25.4;
  return {
    top: Math.round(PAPER_CONFIG.MARGIN_TOP_MM * ratio),
    bottom: Math.round(PAPER_CONFIG.MARGIN_BOTTOM_MM * ratio),
    left: Math.round(PAPER_CONFIG.MARGIN_LEFT_MM * ratio),
    right: Math.round(PAPER_CONFIG.MARGIN_RIGHT_MM * ratio),
  };
};

// Perhitungan ukuran kertas dalam pixel (default 96 DPI)
const PAPER_SIZE = calculatePaperSize(PAPER_CONFIG.DPI); // ≈ 794x1123px

// Perhitungan margin dalam pixel (default 96 DPI)
const MARGINS = calculateMargins(PAPER_CONFIG.DPI); // ≈ 76px semua sisi

// Export konstanta untuk digunakan di komponen lain jika diperlukan
export {
  PAPER_CONFIG,
  DPI_PRESETS,
  calculatePaperSize,
  calculateMargins,
  PAPER_SIZE,
  MARGINS,
};

/*
PERHITUNGAN DPI UNTUK A4:

A4 Physical Size: 210 × 297 mm
1 inch = 25.4 mm

Rumus: mm ÷ 25.4 × DPI

Contoh perhitungan untuk berbagai DPI:

72 DPI (layar biasa/web):
- Lebar: 210 ÷ 25.4 × 72 ≈ 595px
- Tinggi: 297 ÷ 25.4 × 72 ≈ 842px
- Margin 20mm: 20 ÷ 25.4 × 72 ≈ 57px

96 DPI (web/Word/PowerPoint - DEFAULT):
- Lebar: 210 ÷ 25.4 × 96 ≈ 794px
- Tinggi: 297 ÷ 25.4 × 96 ≈ 1123px
- Margin 20mm: 20 ÷ 25.4 × 96 ≈ 76px

300 DPI (print high quality):
- Lebar: 210 ÷ 25.4 × 300 ≈ 2480px
- Tinggi: 297 ÷ 25.4 × 300 ≈ 3508px
- Margin 20mm: 20 ÷ 25.4 × 300 ≈ 236px

Penggunaan:
- Web/Preview: 96 DPI (default)
- Print Quality: 300 DPI
- Mobile Preview: 72 DPI
*/

// Menggunakan font default tanpa registration

// Reusable base styles
const baseStyles = {
  // Default text style
  text: {
    fontSize: 11,
    lineHeight: 1.5,
    color: PAPER_CONFIG.COLOR_SECONDARY,
  },
};

const styles = StyleSheet.create({
  page: {
    fontSize: 11,
    lineHeight: 1.5,
    color: PAPER_CONFIG.COLOR_PRIMARY,
    flexDirection: "column",
    backgroundColor: "#FFFFFF",
    paddingTop: MARGINS.top,
    paddingBottom: MARGINS.bottom,
    paddingLeft: MARGINS.left,
    paddingRight: MARGINS.right,
  },
  h1: {
    fontSize: 18,
    fontWeight: "bold",
    color: PAPER_CONFIG.COLOR_PRIMARY,
    marginBottom: 2,
  },
  h2: {
    fontSize: 11,
    fontWeight: "bold",
    color: PAPER_CONFIG.COLOR_SECONDARY,
    borderBottom: "1px solid #E5E7EB",
    paddingBottom: 2,
    marginBottom: 4,
    marginTop: 4,
    textTransform: "uppercase",
  },
  h3: {
    fontSize: 12,
    fontWeight: "bold",
    color: PAPER_CONFIG.COLOR_PRIMARY,
    marginBottom: 2,
  },
  h4: {
    fontSize: 11,
    fontWeight: "semibold",
    color: PAPER_CONFIG.COLOR_PRIMARY,
    marginBottom: 2,
  },
});

interface ResumePDFProps {
  data: ResumeData;
}

const ResumePDF: React.FC<ResumePDFProps> = ({ data }) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View
          style={{
            flexDirection: "column",
            gap: 4,
            borderBottom: "1px solid #E5E7EB",
            paddingBottom: 4,
            marginTop: 4,
          }}
        >
          <Text style={styles.h1}>{data.cv?.personalInfo.name || "N/A"}</Text>
          <Text
            style={{
              fontSize: 14,
              color: PAPER_CONFIG.COLOR_SECONDARY,
              fontWeight: "medium",
            }}
          >
            {data.cv?.personalInfo.title || "N/A"}
          </Text>
          {data.cv?.personalInfo.contacts &&
            data.cv.personalInfo.contacts.length > 0 && (
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
                {data.cv.personalInfo.contacts
                  .filter((contact) => contact.visible)
                  .map((contact) => (
                    <View key={contact.id} style={{ width: "30%" }}>
                      <Text
                        style={{
                          fontSize: 10,
                          color: PAPER_CONFIG.COLOR_SECONDARY,
                          lineHeight: 1.4,
                        }}
                      >
                        {contact.text}
                      </Text>
                    </View>
                  ))}
              </View>
            )}
        </View>

        {/* Summary */}
        <View style={{ flexDirection: "column", gap: 4, marginTop: 4 }}>
          <Text style={styles.h2}>Ringkasan Profesional</Text>
          <Text
            style={{
              textAlign: "justify",
            }}
          >
            {data.cv?.summary || "No summary available"}
          </Text>
        </View>

        {/* Experience */}
        <View style={{ flexDirection: "column", gap: 6, marginTop: 4 }}>
          <Text style={styles.h2}>Pengalaman Kerja</Text>
          {data.cv?.experience
            ?.filter((exp) => exp.isVisible)
            .sort((a, b) => b.id.localeCompare(a.id))
            .map((exp, index) => (
              <View key={exp.id} style={{ flexDirection: "column", gap: 4 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text style={styles.h3}>{exp.company}</Text>
                  <Text
                    style={{
                      color: PAPER_CONFIG.COLOR_SECONDARY,
                    }}
                  >
                    {exp.location}
                  </Text>
                </View>
                <View style={{ flexDirection: "column", gap: 4 }}>
                  {exp.positions
                    ?.filter((pos) => pos.isVisible)
                    .sort((a, b) => b.id.localeCompare(a.id))
                    .map((pos, posIndex) => (
                      <View
                        key={pos.id}
                        style={{ flexDirection: "column", gap: 2 }}
                      >
                        <View
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "flex-end",
                          }}
                        >
                          <Text style={styles.h4}>{pos.title}</Text>
                          <Text
                            style={{
                              color: PAPER_CONFIG.COLOR_SECONDARY,
                            }}
                          >
                            {new Date(pos.startDate).toLocaleDateString(
                              "id-ID",
                              {
                                month: "long",
                                year: "numeric",
                              }
                            )}{" "}
                            -{" "}
                            {pos.endDate
                              ? new Date(pos.endDate).toLocaleDateString(
                                  "id-ID",
                                  {
                                    month: "long",
                                    year: "numeric",
                                  }
                                )
                              : "Sekarang"}
                          </Text>
                        </View>
                        <View style={{ flexDirection: "column", gap: 2 }}>
                          {pos.responsibilities.map((resp, respIndex) => (
                            <Text key={respIndex}>- {resp}</Text>
                          ))}
                        </View>
                      </View>
                    ))}
                </View>
              </View>
            ))}
        </View>

        {/* Education */}
        <View style={{ flexDirection: "column", gap: 4, marginTop: 4 }}>
          <Text style={styles.h2}>Pendidikan</Text>
          {data.cv?.education
            ?.filter((edu) => edu.visible)
            .map((edu, index) => (
              <View key={edu.id} style={{ flexDirection: "column", gap: 2 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                  }}
                >
                  <View>
                    <Text style={styles.h3}>{edu.institution}</Text>
                    <Text
                      style={{
                        fontSize: 11,
                        color: PAPER_CONFIG.COLOR_SECONDARY,
                      }}
                    >
                      {edu.degree}
                    </Text>
                  </View>
                  <View>
                    <Text
                      style={{
                        fontSize: 10,
                        color: PAPER_CONFIG.COLOR_SECONDARY,
                      }}
                    >
                      {edu.duration}
                    </Text>
                    <Text
                      style={{
                        fontSize: 10,
                        color: PAPER_CONFIG.COLOR_SECONDARY,
                      }}
                    >
                      {edu.location}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
        </View>

        {/* Skills */}
        {data.cv?.skills && data.cv.skills.some((skill) => skill.visible) && (
          <View style={{ flexDirection: "column", gap: 4, marginTop: 4 }}>
            <Text style={styles.h2}>Keahlian</Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 4,
              }}
            >
              {data.cv.skills
                .filter((skill) => skill.visible)
                .map((skill, index) => (
                  <View
                    key={skill.id}
                    style={{
                      flexDirection: "column",
                      gap: 2,
                      width: "48%",
                    }}
                  >
                    <Text style={styles.h3}>{skill.category}</Text>
                    <Text
                      style={{
                        fontSize: 10,
                        color: PAPER_CONFIG.COLOR_PRIMARY,
                        lineHeight: 1.4,
                      }}
                    >
                      {skill.items.join(" • ")}
                    </Text>
                  </View>
                ))}
            </View>
          </View>
        )}

        {/* Projects */}
        {data.cv?.projects &&
          data.cv.projects.some((project) => project.visible) && (
            <View style={{ flexDirection: "column", gap: 4, marginTop: 4 }}>
              <Text style={styles.h2}>Projects</Text>
              {data.cv.projects
                .filter((project) => project.visible)
                .map((project, index) => (
                  <View
                    key={project.id}
                    style={{
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                      }}
                    >
                      <Text style={styles.h3}>{project.name}</Text>
                      <Text
                        style={{
                          fontSize: 9,
                          color: PAPER_CONFIG.COLOR_SECONDARY,
                        }}
                      >
                        {project.status}
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 10,
                        lineHeight: 1.4,
                        color: PAPER_CONFIG.COLOR_PRIMARY,
                      }}
                    >
                      {project.description}
                    </Text>
                    <Text
                      style={{
                        fontSize: 9,
                        color: PAPER_CONFIG.COLOR_SECONDARY,
                      }}
                    >
                      Tech: {project.technologies.join(", ")}
                    </Text>
                    <Text
                      style={{
                        fontSize: 9,
                        color: PAPER_CONFIG.COLOR_SECONDARY,
                      }}
                    >
                      Duration: {project.duration}
                    </Text>
                  </View>
                ))}
            </View>
          )}

        {/* Certifications */}
        {data.cv?.certifications &&
          data.cv.certifications.some((cert) => cert.visible) && (
            <View style={{ flexDirection: "column", gap: 4, marginTop: 4 }}>
              <Text style={styles.h2}>Sertifikasi</Text>
              {data.cv.certifications
                .filter((cert) => cert.visible)
                .map((cert, index) => (
                  <View
                    key={cert.id}
                    style={{
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                      }}
                    >
                      <Text style={styles.h3}>{cert.name}</Text>
                      <Text
                        style={{
                          fontSize: 9,
                          color: PAPER_CONFIG.COLOR_SECONDARY,
                        }}
                      >
                        {cert.issueDate}
                        {cert.expiryDate && ` - ${cert.expiryDate}`}
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 10,
                        color: PAPER_CONFIG.COLOR_SECONDARY,
                      }}
                    >
                      {cert.issuer}
                    </Text>
                    {cert.credentialId && (
                      <Text
                        style={{
                          fontSize: 9,
                          color: PAPER_CONFIG.COLOR_SECONDARY,
                        }}
                      >
                        ID: {cert.credentialId}
                      </Text>
                    )}
                  </View>
                ))}
            </View>
          )}
      </Page>
    </Document>
  );
};

export default ResumePDF;
