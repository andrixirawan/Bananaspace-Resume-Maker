"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { ResumeData } from "@/app/(resume)/constants/types";
import ButtonDownloadPDF from "./button-download-pdf";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface WrapperSidebarProps {
  data: ResumeData;
}

const WrapperSidebar: React.FC<WrapperSidebarProps> = ({ data }) => {
  return (
    <div className="w-full flex flex-col border-r border-gray-200 max-w-sm h-screen">
      <Accordion
        type="single"
        collapsible
        className="w-full"
        defaultValue="item-1"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger className="pl-4">Cover Letter</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            {data.coverLetter?.content ? (
              <div className="h-full overflow-y-auto px-4 space-y-6">
                {data.coverLetter?.content}
              </div>
            ) : (
              "No cover letter available"
            )}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger className="pl-4">CV</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            <div className="h-full overflow-y-auto px-4 space-y-6">
              {/* Informasi Pribadi */}
              <div className="">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-blue-600">
                    {data.cv?.personalInfo.name || "N/A"}
                  </h3>
                  <p className="text-gray-600 font-medium">
                    {data.cv?.personalInfo.title || "N/A"}
                  </p>
                </div>
              </div>

              {/* Ringkasan */}
              <div className="">
                <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
                  Ringkasan
                </h2>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {data.cv?.summary || "No summary available"}
                </p>
              </div>

              {/* Pengalaman */}
              <div className="">
                <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
                  Pengalaman
                </h2>
                <div className="space-y-4">
                  {data.cv?.experience
                    ?.filter((exp) => exp.isVisible)
                    .map((exp, index) => (
                      <div
                        key={exp.id}
                        className="border-l-2 border-blue-200 pl-3 mb-4"
                      >
                        <h3 className="font-semibold text-gray-900">
                          {exp.company}
                        </h3>
                        <p className="text-xs text-gray-500 mb-2">
                          {exp.location} • {exp.employmentType}
                        </p>
                        <div className="space-y-3">
                          {exp.positions
                            ?.filter((pos) => pos.isVisible)
                            .map((pos, posIndex) => (
                              <div
                                key={pos.id}
                                className="bg-gray-50 p-3 rounded-md border-l-2 border-blue-300"
                              >
                                <h4 className="text-sm text-blue-600 font-medium">
                                  {pos.title}
                                </h4>
                                <p className="text-xs text-gray-500 mb-2">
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
                                        { month: "long", year: "numeric" }
                                      )
                                    : "Sekarang"}
                                </p>
                                <ul className="space-y-1">
                                  {pos.responsibilities.map((resp, i) => (
                                    <li
                                      key={i}
                                      className="text-xs text-gray-600 flex items-start"
                                    >
                                      <span className="text-blue-400 mr-1">
                                        •
                                      </span>
                                      <span>{resp}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Pendidikan */}
              <div className="">
                <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
                  Pendidikan
                </h2>
                <div className="space-y-3">
                  {data.cv?.education
                    ?.filter((edu) => edu.visible)
                    .map((edu, index) => (
                      <div
                        key={edu.id}
                        className="border-l-2 border-green-200 pl-3"
                      >
                        <h3 className="font-semibold text-gray-900">
                          {edu.institution}
                        </h3>
                        <p className="text-sm text-green-600">{edu.degree}</p>
                        <p className="text-xs text-gray-500">
                          {edu.duration} • {edu.location}
                        </p>
                      </div>
                    ))}
                </div>
              </div>

              {/* Keahlian */}
              <div className="">
                <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
                  Keahlian
                </h2>
                <div className="space-y-4">
                  {data.cv?.skills
                    ?.filter((skill) => skill.visible)
                    .map((skill, index) => (
                      <div key={skill.id}>
                        <h3 className="font-medium text-gray-800 mb-2">
                          {skill.category}
                        </h3>
                        <ul className="space-y-1">
                          {skill.items.map((item, i) => (
                            <li
                              key={i}
                              className="text-sm text-gray-600 flex items-start"
                            >
                              <span className="text-blue-400 mr-2">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                </div>
              </div>

              {/* Projects */}
              <div className="">
                <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
                  Projects
                </h2>
                <div className="space-y-3">
                  {data.cv?.projects
                    ?.filter((project) => project.visible)
                    .map((project, index) => (
                      <div
                        key={project.id}
                        className="border-l-2 border-purple-200 pl-3"
                      >
                        <h3 className="font-semibold text-gray-900">
                          {project.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {project.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2 text-xs text-gray-500">
                          <span>{project.duration}</span>
                          <span>•</span>
                          <span className="capitalize">{project.status}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="">
                <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
                  Sertifikasi
                </h2>
                <div className="space-y-3">
                  {data.cv?.certifications
                    ?.filter((cert) => cert.visible)
                    .map((cert, index) => (
                      <div
                        key={cert.id}
                        className="border-l-2 border-green-200 pl-3"
                      >
                        <h3 className="font-semibold text-gray-900">
                          {cert.name}
                        </h3>
                        <p className="text-sm text-green-600">{cert.issuer}</p>
                        <p className="text-xs text-gray-500">
                          {cert.issueDate}{" "}
                          {cert.expiryDate && `- ${cert.expiryDate}`}
                        </p>
                        {cert.credentialId && (
                          <p className="text-xs text-gray-400">
                            ID: {cert.credentialId}
                          </p>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div className="h-full overflow-y-auto p-6 space-y-6">
        {/* Informasi Pribadi */}
        <div className="">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
            Informasi Pribadi
          </h2>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-blue-600">
              {data.cv?.personalInfo?.name || "N/A"}
            </h3>
            <p className="text-gray-600 font-medium">
              {data.cv?.personalInfo?.title || "N/A"}
            </p>
            <div className="space-y-1 text-sm text-gray-600">
              {data.cv?.personalInfo?.contacts &&
              data.cv.personalInfo.contacts.length > 0 ? (
                data.cv.personalInfo.contacts
                  .filter((contact) => contact.visible)
                  .map((contact) => (
                    <p key={contact.id} className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 capitalize">
                        {contact.type}:
                      </span>
                      <a
                        href={contact.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        {contact.text}
                      </a>
                    </p>
                  ))
              ) : (
                <p className="text-gray-400">
                  No contact information available
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Ringkasan */}
        <div className="">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
            Ringkasan
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            {data.cv?.summary || "No summary available"}
          </p>
        </div>

        {/* Pengalaman */}
        <div className="">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
            Pengalaman
          </h2>
          <div className="space-y-4">
            {data.cv?.experience && data.cv.experience.length > 0 ? (
              data.cv.experience
                .filter((exp) => exp.isVisible)
                .map((exp, index) => (
                  <div
                    key={exp.id}
                    className="border-l-2 border-blue-200 pl-3 mb-4"
                  >
                    <h3 className="font-semibold text-gray-900">
                      {exp.company || "N/A"}
                    </h3>
                    <p className="text-xs text-gray-500 mb-2">
                      {exp.location || "N/A"} • {exp.employmentType || "N/A"}
                    </p>
                    <div className="space-y-3">
                      {exp.positions && exp.positions.length > 0 ? (
                        exp.positions
                          .filter((pos) => pos.isVisible)
                          .map((pos, posIndex) => (
                            <div
                              key={pos.id}
                              className="bg-gray-50 p-3 rounded-md border-l-2 border-blue-300"
                            >
                              <h4 className="text-sm text-blue-600 font-medium">
                                {pos.title || "N/A"}
                              </h4>
                              <p className="text-xs text-gray-500 mb-2">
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
                              </p>
                              {pos.responsibilities &&
                              pos.responsibilities.length > 0 ? (
                                <ul className="space-y-1">
                                  {pos.responsibilities.map((resp, i) => (
                                    <li
                                      key={i}
                                      className="text-xs text-gray-600"
                                    >
                                      {resp}
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <p className="text-xs text-gray-400">
                                  No responsibilities listed
                                </p>
                              )}
                            </div>
                          ))
                      ) : (
                        <p className="text-xs text-gray-400">
                          No positions available
                        </p>
                      )}
                    </div>
                  </div>
                ))
            ) : (
              <p className="text-gray-400">No work experience available</p>
            )}
          </div>
        </div>

        {/* Pendidikan */}
        <div className="">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
            Pendidikan
          </h2>
          <div className="space-y-3">
            {data.cv?.education && data.cv.education.length > 0 ? (
              data.cv.education
                .filter((edu) => edu.visible)
                .map((edu, index) => (
                  <div
                    key={edu.id}
                    className="border-l-2 border-green-200 pl-3"
                  >
                    <h3 className="font-semibold text-gray-900">
                      {edu.institution || "N/A"}
                    </h3>
                    <p className="text-sm text-green-600">
                      {edu.degree || "N/A"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {edu.duration || "N/A"} • {edu.location || "N/A"}
                    </p>
                  </div>
                ))
            ) : (
              <p className="text-gray-400">
                No education information available
              </p>
            )}
          </div>
        </div>

        {/* Keahlian */}
        <div className="">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
            Keahlian
          </h2>
          <div className="space-y-4">
            {data.cv?.skills && data.cv.skills.length > 0 ? (
              data.cv.skills
                .filter((skill) => skill.visible)
                .map((skill, index) => (
                  <div key={skill.id}>
                    <h3 className="font-medium text-gray-800 mb-2">
                      {skill.category || "N/A"}
                    </h3>
                    {skill.items && skill.items.length > 0 ? (
                      <ul className="space-y-1">
                        {skill.items.map((item, i) => (
                          <li key={i} className="text-sm text-gray-600">
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-400">No skills listed</p>
                    )}
                  </div>
                ))
            ) : (
              <p className="text-gray-400">No skills information available</p>
            )}
          </div>
        </div>

        {/* Projects */}
        <div className="">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
            Projects
          </h2>
          <div className="space-y-3">
            {data.cv?.projects && data.cv.projects.length > 0 ? (
              data.cv.projects
                .filter((project) => project.visible)
                .map((project, index) => (
                  <div
                    key={project.id}
                    className="border-l-2 border-purple-200 pl-3"
                  >
                    <h3 className="font-semibold text-gray-900">
                      {project.name || "N/A"}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {project.description || "No description available"}
                    </p>
                    {project.technologies && project.technologies.length > 0 ? (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {project.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400 mb-2">
                        No technologies listed
                      </p>
                    )}
                    <div className="flex gap-2 text-xs text-gray-500">
                      <span>{project.duration || "N/A"}</span>
                      <span>•</span>
                      <span className="capitalize">
                        {project.status || "N/A"}
                      </span>
                    </div>
                  </div>
                ))
            ) : (
              <p className="text-gray-400">No projects available</p>
            )}
          </div>
        </div>

        {/* Certifications */}
        <div className="">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
            Sertifikasi
          </h2>
          <div className="space-y-3">
            {data.cv?.certifications && data.cv.certifications.length > 0 ? (
              data.cv.certifications
                .filter((cert) => cert.visible)
                .map((cert, index) => (
                  <div
                    key={cert.id}
                    className="border-l-2 border-green-200 pl-3"
                  >
                    <h3 className="font-semibold text-gray-900">
                      {cert.name || "N/A"}
                    </h3>
                    <p className="text-sm text-green-600">
                      {cert.issuer || "N/A"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {cert.issueDate || "N/A"}{" "}
                      {cert.expiryDate && `- ${cert.expiryDate}`}
                    </p>
                    {cert.credentialId && (
                      <p className="text-xs text-gray-400">
                        ID: {cert.credentialId}
                      </p>
                    )}
                  </div>
                ))
            ) : (
              <p className="text-gray-400">No certifications available</p>
            )}
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 mt-auto p-4 border-t border-gray-200 bg-white">
        <div className="flex gap-3">
          <ButtonDownloadPDF
            data={data}
            fileName="resume-ahmad-rizki.pdf"
            size="sm"
            className="flex-1"
          />
        </div>
      </div>
    </div>
  );
};

export default WrapperSidebar;
