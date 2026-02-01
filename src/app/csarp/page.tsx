"use client"

import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const CVTemplate2: React.FC = () => {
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

      {/* Name Centered */}
      <div className="flex flex-col items-center mb-6">
        <h1 className="text-4xl font-bold text-black text-center">Mehmet Can Özdemir</h1>
        <h2 className="text-xl font-semibold text-black text-center mt-2">
          Full Stack Developer | React.js, .NET Core, SQL Server
        </h2>
      </div>

      {/* Contact Info */}
      <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-sm text-black mb-6 text-center">
        <span><span className="font-bold">Phone:</span> +90 532 123 4567</span>
        <span>|</span>
        <span>
          <span className="font-bold">Mail: </span>
          mehmetcan.ozdemir@gmail.com
        </span>
        <span>|</span>
        <span><span className="font-bold">Location:</span> Istanbul, Turkey</span>
        <span>|</span>
        <span>
          <span className="font-bold">LinkedIn:</span>
          <Link
            href="https://www.linkedin.com/in/mehmetcan-ozdemir/"
            className="ml-1 hover:underline"
            style={{ textDecoration: "none" }}
          >
            linkedin.com/in/mehmetcan-ozdemir
          </Link>
        </span>
        <span>|</span>
        <span>
          <span className="font-bold">GitHub:</span>
          <Link
            href="https://github.com/mehmetcanozdemir"
            className="ml-1 hover:underline"
            style={{ textDecoration: "none" }}
          >
            github.com/mehmetcanozdemir
          </Link>
        </span>
      </div>

      {/* Professional Summary */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Professional Summary</h2>
        <p className="leading-relaxed text-black">
          Experienced Full Stack Developer with 3+ years of expertise in building scalable web applications using React.js and .NET Core. Proficient in modern frontend technologies including TypeScript, Redux, and responsive design principles. Strong backend development skills with C#, ASP.NET Core Web API, Entity Framework, and SQL Server. Experienced in microservices architecture, RESTful APIs, and cloud deployment with Azure. Passionate about clean code, performance optimization, and delivering high-quality software solutions in agile environments.
        </p>
      </section>

      {/* Education */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Education</h2>
        <div className="mb-4">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold">Bachelor's in Computer Engineering</h3>
            <span>2019 - 2023</span>
          </div>
          <div>Boğaziçi University, Istanbul</div>
          <div>GPA: 3.65 / 4.00</div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 print:grid-cols-3 gap-6">
          <div>
            <h3 className="font-bold mb-2">Frontend</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>React.js, Next.js</li>
              <li>TypeScript, JavaScript</li>
              <li>Redux, Context API</li>
              <li>HTML5, CSS3, SASS</li>
              <li>Material-UI, Tailwind CSS</li>
              <li>Responsive Design</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Backend & Database</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>C#, .NET Core, ASP.NET</li>
              <li>Web API, MVC</li>
              <li>Entity Framework Core</li>
              <li>SQL Server, PostgreSQL</li>
              <li>LINQ, Stored Procedures</li>
              <li>RESTful APIs</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Tools & Technologies</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Azure Cloud Services</li>
              <li>Docker, Kubernetes</li>
              <li>Git, Azure DevOps</li>
              <li>Visual Studio, VS Code</li>
              <li>Postman, Swagger</li>
              <li>Unit Testing (xUnit, Jest)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Work Experience */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Work Experience</h2>
        <div className="mb-6">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold">Senior Full Stack Developer</h3>
            <span>Mar 2023 - Present</span>
          </div>
          <div className="font-medium">TechSolutions Inc., Istanbul</div>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Developed and maintained large-scale e-commerce applications using React.js and .NET Core Web API serving 100,000+ users.</li>
            <li>Built responsive and interactive user interfaces with React, TypeScript, and Material-UI, improving user engagement by 35%.</li>
            <li>Designed and implemented RESTful APIs using ASP.NET Core and Entity Framework Core with SQL Server database.</li>
            <li>Implemented microservices architecture and deployed applications to Azure Cloud using Docker containers.</li>
            <li>Collaborated with cross-functional teams in Agile/Scrum methodology and conducted code reviews to maintain code quality.</li>
            <li>Optimized application performance and implemented caching strategies, reducing page load times by 40%.</li>
            <li>Mentored junior developers and established best practices for React and .NET development workflows.</li>
          </ul>
        </div>
        <div className="mb-6">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold">Full Stack Developer</h3>
            <span>Jun 2022 - Mar 2023</span>
          </div>
          <div className="font-medium">DigitalWorks, Ankara</div>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Developed web applications using React.js frontend and .NET Core backend for various client projects.</li>
            <li>Created responsive UI components and implemented state management using Redux and Context API.</li>
            <li>Built secure Web APIs with authentication and authorization using JWT tokens and Identity Framework.</li>
            <li>Designed relational database schemas and optimized SQL queries for better performance.</li>
            <li>Integrated third-party services and APIs, including payment gateways and notification systems.</li>
            <li>Participated in requirements analysis and technical design meetings with stakeholders.</li>
          </ul>
        </div>
        <div className="mb-4">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold">Software Developer Intern</h3>
            <span>Jul 2021 - May 2022</span>
          </div>
          <div className="font-medium">Innovate Tech Solutions, Istanbul</div>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Gained hands-on experience in full-stack development using React.js and .NET Core technologies.</li>
            <li>Assisted in developing internal tools and admin panels for business process automation.</li>
            <li>Learned modern development practices including version control with Git and unit testing.</li>
            <li>Worked with senior developers to understand enterprise application architecture and design patterns.</li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Key Projects</h2>
        <div className="mb-4">
          <h3 className="font-bold mb-2">E-Commerce Platform</h3>
          <p className="mb-2">
            Developed a comprehensive e-commerce solution using React.js, TypeScript, .NET Core Web API, and SQL Server. The platform includes user authentication, product catalog, shopping cart, payment integration, and admin dashboard.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Implemented responsive design with Material-UI and optimized for mobile and desktop experiences.</li>
            <li>Built secure RESTful APIs with JWT authentication and role-based authorization.</li>
            <li>Integrated Stripe payment gateway and implemented real-time notifications using SignalR.</li>
            <li>Deployed to Azure Cloud with automated CI/CD pipeline using Azure DevOps.</li>
          </ul>
        </div>
        <div className="mb-4">
          <h3 className="font-bold mb-2">Task Management System</h3>
          <p className="mb-2">
            Created a collaborative task management application with React frontend and .NET Core backend. Features include project management, team collaboration, real-time updates, and reporting dashboards.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Developed interactive dashboards with charts using Chart.js and implemented drag-and-drop functionality.</li>
            <li>Built microservices architecture with separate APIs for user management, projects, and notifications.</li>
            <li>Implemented real-time features using SignalR for instant updates and team communication.</li>
          </ul>
        </div>
        <div className="mb-4">
          <h3 className="font-bold mb-2">Financial Analytics Dashboard</h3>
          <p className="mb-2">
            Developed a real-time financial analytics dashboard using React.js, TypeScript, .NET Core, and SQL Server. The application provides comprehensive financial reporting and data visualization for business intelligence.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Created dynamic charts and graphs using D3.js and implemented advanced filtering and search capabilities.</li>
            <li>Optimized database queries and implemented caching mechanisms for handling large datasets.</li>
          </ul>
        </div>
      </section>

      {/* Certificates */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Certificates</h2>
        <ul className="list-disc list-inside">
          <li>Microsoft Certified: Azure Developer Associate</li>
          <li>React - The Complete Guide (Udemy)</li>
          <li>ASP.NET Core Web API Development (Pluralsight)</li>
          <li>Advanced C# Programming - Microsoft</li>
          <li>SQL Server Database Administration - Microsoft</li>
          <li>Agile Software Development - Scrum Alliance</li>
        </ul>
      </section>

      {/* Languages */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">Languages</h2>
        <ul className="list-disc list-inside">
          <li>English – Advanced (C1)</li>
          <li>German – Intermediate (B1)</li>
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

export default CVTemplate2
