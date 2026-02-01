"use client"

import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

const CoverLetter: React.FC = () => {
  const handleDownload = () => {
    window.print()
  }

  return (
    <div className="max-w-[800px] mx-auto p-8 bg-white text-black">
      {/* Print and Download buttons */}
      <div className="flex justify-end gap-2 mb-6 print:hidden">
        <Button variant="outline" onClick={() => window.print()}>
          Print / Save as PDF
        </Button>
        <Button onClick={handleDownload}>
          <Download className="mr-2 h-4 w-4" /> Download as PDF
        </Button>
      </div>

      {/* Profile Section */}
      <div className="flex flex-col items-center mb-8">
        {/* Profile Image */}
        <div className="w-32 h-32 mb-4 print:w-24 print:h-24">
          <img 
            src="/Alperen.png" 
            alt="Alperen Türkseven" 
            className="w-full h-full rounded-full object-cover border-4 border-gray-300 shadow-lg"
          />
        </div>
        <h1 className="text-3xl font-bold text-black text-center mb-2">Alperen Türkseven</h1>
        <p className="text-gray-600 text-center">Backend Developer</p>
      </div>

      {/* Cover Letter Content */}
      <div className="mb-8">
        <div className="mb-6">
          <p className="text-gray-600 mb-2">{new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</p>
        </div>

        <div className="mb-6">
          <p className="font-semibold">Dear Atolye15 Team,</p>
        </div>

        <div className="space-y-4 leading-relaxed text-black">
          <p>
            I am excited to apply for the Backend Developer position at Atolye15. I have worked on various projects where I built scalable and reliable backend solutions using modern technologies. Throughout these projects, I focused not only on writing clean and sustainable code but also on creating value for the end user.
          </p>
          
          <p>
            What motivates me most is collaborating with talented teammates, contributing to meaningful products, and continuously improving myself as a developer. I believe Atolye15's dynamic and international environment is the perfect place to achieve this, and I am eager to be part of your team.
          </p>
        </div>

        <div className="mt-8">
          <p>Sincerely,</p>
          <p className="font-semibold mt-4">Alperen Türkseven</p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="border-t border-gray-200 pt-6">
        <div className="text-sm text-gray-600 space-y-1">
          <p><span className="font-medium">Email:</span> turksevenalperen0@gmail.com</p>
          <p><span className="font-medium">Phone:</span> +90 553 020 2873</p>
          <p><span className="font-medium">Location:</span> Eskisehir, Turkey</p>
          <p><span className="font-medium">LinkedIn:</span> linkedin.com/in/alperen-turkseven-58323a313</p>
          <p><span className="font-medium">GitHub:</span> github.com/turksevenalperen</p>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          @page {
            margin: 0;
          }
          html,
          body {
            margin: 0;
            padding: 1cm;
            background: white !important;
            color: black !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          nav,
          footer,
          .print\\:hidden {
            display: none !important;
          }
          * {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  )
}

export default CoverLetter