"use client"

import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const CVTemplateDotNet: React.FC = () => {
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
      <div className="flex flex-col items-center mb-6">
        {/* Profile Image */}
        <div className="w-40 h-40 mb-4 print:w-32 print:h-32">
          <img 
            src="/Alperen.png" 
            alt="Alperen Türkseven" 
            className="w-full h-full rounded-full object-cover border-4 border-gray-300 shadow-lg"
          />
        </div>
        <h1 className="text-4xl font-bold text-black text-center">Alperen Türkseven</h1>
        <h2 className="text-xl font-semibold text-black text-center mt-2">
          Full Stack Developer | React, Next.js, .NET Core, C#
        </h2>
      </div>

      {/* Contact Info */}
      <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-sm text-black mb-6 text-center">
        <span><span className="font-bold">Phone:</span> +90 553 020 2873</span>
        <span>|</span>
        <span>
          <span className="font-bold">Mail: </span>
          turksevenalperen0@gmail.com
        </span>
        <span>|</span>
        <span><span className="font-bold">Location:</span> Eskisehir, Turkey</span>
        <span>|</span>
        <span>
          <span className="font-bold">LinkedIn:</span>
          <Link
            href="https://www.linkedin.com/in/alperen-t%C3%BCrkseven-58323a313/"
            className="ml-1 hover:underline"
            style={{ textDecoration: "none" }}
          >
            linkedin.com/in/alperen-turkseven-58323a313
          </Link>
        </span>
        <span>|</span>
        <span>
          <span className="font-bold">GitHub:</span>
          <Link
            href="https://github.com/turksevenalperen"
            className="ml-1 hover:underline"
            style={{ textDecoration: "none" }}
          >
            github.com/turksevenalperen
          </Link>
        </span>
      </div>

      {/* Professional Summary */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Professional Summary</h2>
        <p className="leading-relaxed text-black">
"I'm a Computer Engineering graduate working as a Full Stack Developer. I work with React, Next.js for frontend and .NET Core, C# for backend to build modern web applications, especially real-time platforms with SignalR integration. I have experience in both frontend (responsive UI, state management, testing) and backend (Web API design, authentication, databases) development. I've worked in remote and onsite teams, contributing to enterprise systems, social platforms, and matching applications, always focusing on writing clean, maintainable, and well-tested code using .NET best practices."
        </p>
      </section>

      {/* Technical Skills */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 print:grid-cols-3 gap-6">
          <div>
            <h3 className="font-bold mb-2">Frontend</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>JavaScript / TypeScript</li>
              <li>React.js, Next.js</li>
              <li>HTML5, CSS3</li>
              <li>Tailwind CSS, Bootstrap</li>
              <li>Redux, Zustand, Context API</li>
              <li>Jest, Vitest</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Backend & APIs</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>C#, .NET Core, ASP.NET</li>
              <li>Web API, MVC</li>
              <li>Entity Framework Core</li>
              <li>RESTful APIs, GraphQL</li>
              <li>SQL Server, PostgreSQL</li>
              <li>JWT, Identity Framework</li>
              <li>Swagger, Postman</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Additional Skills</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Git & CI/CD</li>
              <li>Authentication & Authorization</li>
              <li>SignalR & Real-Time Apps</li>
              <li>Performance Optimization</li>
              <li>Azure Cloud Services</li>
              <li>Docker, Kubernetes</li>
            </ul>
          </div>
        </div>
      </section>
      <br />
      <br />
      <br />

      {/* Work Experience */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Work Experience</h2>
        <div className="mb-6">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold">Full Stack Developer Intern</h3>
            <span>Nov 2024 - June 2025</span>
          </div>
          <div className="font-medium">IOTECH, Eskisehir</div>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Contributed to the development of a SCADA-integrated task and support system using modern full-stack technologies.</li>
            <li>Built real-time features such as chat, post sharing, and job listings using React, Next.js, .NET Core Web API, and SQL Server.</li>
            <li>Integrated SignalR-based communication to enable instant updates across the application.</li>
            <li>Worked on both frontend (responsive UI with Tailwind CSS) and backend (Web API design, authentication with Identity Framework, database schemas with Entity Framework Core) components</li>
            <li>Collaborated closely with cross-functional teams, improving communication and code-review skills in a professional Agile environment</li>
            <li>Gained strong hands-on experience in full-stack development life cycle including planning, development, testing, and deployment</li>
            <li>Deepened understanding of SCADA systems, real-time data handling, and integration in industrial contexts using .NET technologies</li>
          </ul>
        </div>
        <div className="mb-4">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold">Frontend Developer Intern</h3>
            <span>Jul 2022 - Aug 2022</span>
          </div>
          <div className="font-medium">LC Waikiki, Ankara</div>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Developed responsive and interactive web pages using React.js, JavaScript, and modern HTML/CSS techniques.</li>
            <li>Collaborated with UI/UX designers to implement clean and accessible user interfaces</li>
            <li>Focused on frontend best practices including component-based architecture, state management, and accessibility</li>
            <li>Improved understanding of frontend workflows and team-based development using Git and Agile practices</li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Key Projects</h2>
        <div className="mb-4">
          <h3 className="font-bold mb-2">MatchInSports</h3>
          <p className="mb-2">
            MatchInSports is a modern platform for sports enthusiasts to create their own teams and find suitable matches based on sport, location, and skill level. Built with React frontend and .NET Core Web API backend, the application uses Entity Framework Core with a SQL Server database.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>User Authentication: Secure login and registration with ASP.NET Identity Framework.</li>
            <br />
            <br />
            <li>Team Management: Create teams, manage members, and customize detailed team profiles using .NET Core Web API.</li>
            <li>Smart Matching: Find teams efficiently based on sport type, location, and skill level with Entity Framework queries.</li>
            <li>Real-time Chat: Instant messaging between users powered by SignalR.</li>
            <li>Modern and Responsive UI: User-friendly design built with React and TailwindCSS, works seamlessly on all devices.</li>
            <li>Media Upload: Team logos and media files handled through Azure Blob Storage integration.</li>
          </ul>
          <p className="mt-2 text-sm">
            <Link href="https://match-i-sports.vercel.app/" className="text-blue-600 hover:underline font-medium">
              Live Demo
            </Link>
            {" | "}
            <Link href="https://github.com/turksevenalperen/Match-iSports-DotNet" className="text-blue-600 hover:underline font-medium">
              GitHub
            </Link>
          </p>
        </div>
        <div className="mb-4">
          <h3 className="font-bold mb-2">DevApp – Social Network Platform</h3>
          <p className="mb-2">
            Developed a full-stack social media platform using React frontend and .NET Core Web API backend with Entity Framework Core and SQL Server. Integrated authentication with ASP.NET Identity, allowing users to create accounts and securely log in. The platform enables users to share job postings, apply for jobs, post updates, and interact with other users.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Implemented a unique feature called "Sorunsal", where users can initiate discussions on various topics and engage with others through comments using .NET Web API.</li>
            <li>Also integrated real-time messaging functionality using SignalR, enabling instant communication between users across the platform.</li>
          </ul>
          <p className="mt-2 text-sm">
            <Link href="https://dvapp.vercel.app/" className="text-blue-600 hover:underline font-medium">
              Live Demo
            </Link>
            {" | "}
            <Link href="https://github.com/turksevenalperen/Linkedin-clone-DotNet" className="text-blue-600 hover:underline font-medium">
              GitHub
            </Link>
          </p>
        </div>
      </section>

      {/* Languages */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Languages And Education</h2>
        <ul className="list-disc list-inside">
          <div className="mb-4">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-bold">Bachelor's in Computer Engineering</h3>
              <span>2021 - 2025</span>
            </div>
            <div>Bartın University, Bartın</div>
            <div>GPA: 3.07 / 4.00</div>
          </div>
          <li>English – Upper Intermediate (B2)</li>
        </ul>
      </section>
     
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

export default CVTemplateDotNet