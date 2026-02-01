"use client"

import { Download } from "lucide-react"

import { Button } from "@/components/ui/button"



const AlperenCV = () => {

  const handlePrint = () => {

    window.print()

  }



  return (

    <>

      <style>{`

        @media print {

          @page {

            size: A4;

            margin: 1.5cm;

            margin-top: 0;

            margin-bottom: 0;

          }

         

          body {

            print-color-adjust: exact;

            -webkit-print-color-adjust: exact;

            margin: 0 !important;

            padding: 0 !important;

          }

         

          .no-print {

            display: none !important;

          }

         

          .cv-container {

            max-width: 100% !important;

            padding: 0 !important;

            margin: 0 !important;

          }

         

          html::before,

          html::after,

          body::before,

          body::after {

            content: '' !important;

            display: none !important;

            opacity: 0 !important;

            visibility: hidden !important;

          }

         

          @page :first {

            margin-top: 0;

          }

         

          @page :last {

            margin-bottom: 0;

          }

         

          * {

            -webkit-print-color-adjust: exact !important;

            color-adjust: exact !important;

          }

        }

       

        @media screen {

          body {

            background: #f5f5f5;

          }

        }

      `}</style>

     

      <div className="min-h-screen bg-gray-100 py-8">

        <div className="cv-container max-w-4xl mx-auto bg-white shadow-lg">

          {/* Yazdır Butonu */}

          <div className="no-print p-6 border-b">

            <Button onClick={handlePrint} className="bg-black text-white hover:bg-gray-800">

              <Download className="mr-2 h-4 w-4" /> Download PDF / Print

            </Button>

          </div>



          {/* CV İçeriği */}

          <div className="p-12">

            {/* Üst Bilgi */}

            <header className="text-center pb-6 mb-8">

              {/* Profil Fotoğrafı */}

              <div className="mb-6">

                <img

                  src="/Alperen.png"

                  alt="Alperen Türkseven"

                  className="w-32 h-32 rounded-full mx-auto object-cover border border-gray-300"

                />

              </div>

             

              <h1 className="text-4xl font-bold mb-1">ALPEREN TÜRKSEVEN</h1>

              <p className="text-lg mb-2">Full Stack Developer | .NET Core, C#, React, Next.js</p>

              <div className="text-sm space-y-1">

                <p>+90 553 020 2873 | turksevenalperen0@gmail.com</p>

                <p>Eskişehir, Turkey</p>

                <p>

                  <a href="https://github.com/turksevenalperen" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">github.com/turksevenalperen</a>

                  {" | "}

                  <a href="https://www.linkedin.com/in/alperen-t%C3%BCrkseven-58323a313/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">linkedin.com/in/alperen-türkseven</a>

                </p>

              </div>

            </header>



            {/* Özet Bilgi */}

            <section className="mb-8">

              <h2 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">PROFESSIONAL SUMMARY</h2>

              <p className="text-sm leading-relaxed">

                A Computer Engineering graduate specializing in Full Stack Development. I develop modern web projects using React, Next.js, .NET Core, and C# technologies. Experienced in developing real-time applications with SignalR integration, responsive user interfaces, and ASP.NET Core-based RESTful APIs. I have worked on SCADA-integrated systems, social platforms, and matching algorithms. Focused on writing clean, maintainable, and testable code by adhering to SOLID principles and Clean Architecture.

              </p>

            </section>



            {/* Teknik Yetenekler */}

            <section className="mb-8">

              <h2 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">TECHNICAL SKILLS</h2>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                <div>

                  <h3 className="font-bold mb-2">Frontend</h3>

                  <p className="text-sm mb-2">JavaScript / TypeScript, React.js, Next.js, HTML5, CSS3, Tailwind CSS, Bootstrap, Redux, Jest, Vitest</p>

                 

                  <h3 className="font-bold mb-2 mt-4">Backend & APIs</h3>

                  <p className="text-sm">C# / .NET Core / .NET 8, ASP.NET Core Web API, Entity Framework Core, RESTful APIs, Swagger/OpenAPI, SQL Server, PostgreSQL, MongoDB, xUnit / NUnit Test </p>

                </div>

                <div>

                  <h3 className="font-bold mb-2">Authentication & Real-time</h3>

                  <p className="text-sm mb-2">JWT, OAuth 2.0, Identity Framework, SignalR, Dependency Injection, LINQ</p>

                 

                  <h3 className="font-bold mb-2 mt-4">Tools & DevOps</h3>

                  <p className="text-sm">Git, CI/CD, Azure, Postman, Azure DevOps, Visual Studio, VS Code, Docker</p>

                </div>

              </div>

            </section>



            {/* Eğitim & Diller */}

            <section className="mb-8">

              <h2 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">EDUCATION & LANGUAGES</h2>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                <div>

                  <h3 className="font-bold mb-1">Computer Engineering (Bachelor's Degree)</h3>

                  <p className="text-sm">Bartın University, Bartın</p>

                  <p className="text-sm">2021 - 2025 | GPA: 3.07/4.00</p>

                </div>

                <div>

                  <h3 className="font-bold mb-1">Languages</h3>

                  <p className="text-sm">English – Upper Intermediate (B2)</p>

                  <p className="text-sm mt-2">Turkish – Native</p>

                </div>

              </div>

            </section>

            <br />

           



            {/* İş Deneyimi */}

            <section className="mb-8">

              <h2 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">WORK EXPERIENCE</h2>

             

              <div className="mb-6">

                <div className="flex justify-between items-start mb-2">

                  <div>

                    <h3 className="font-bold">Full Stack Developer Intern</h3>

                    <p className="font-bold text-sm">IOTECH, Eskişehir</p>

                  </div>

                  <span className="text-sm">November 2024 - June 2025</span>

                </div>

                <ul className="text-sm space-y-1 ml-4">

                  <li>• Developed SCADA-integrated task and support system using React, Next.js, ASP.NET Core Web API, and SQL Server</li>

                  <li>• Built real-time features (chat, posts, job postings) using SignalR for bidirectional instant communication</li>

                  <li>• Implemented secure authentication processes with ASP.NET Core Identity and JWT, designed database schemas with Entity Framework Core</li>

                  <li>• Developed responsive interfaces with Tailwind CSS and RESTful APIs for seamless frontend-backend integration</li>

                  <li>• Participated in code reviews and sprint planning in an Agile work environment</li>

                </ul>

              </div>



              <div className="mb-6">

                <div className="flex justify-between items-start mb-2">

                  <div>

                    <h3 className="font-bold">Frontend Developer Intern</h3>

                    <p className="font-bold text-sm">LC Waikiki, Istanbul</p>

                  </div>

                  <span className="text-sm">July 2022 - August 2022</span>

                </div>

                <ul className="text-sm space-y-1 ml-4">

                  <li>• Developed user-friendly web pages using React.js, JavaScript, and modern HTML/CSS techniques</li>

                  <li>• Collaborated with UI/UX designers to create accessible and component-based interfaces</li>

                </ul>

              </div>

            </section>



            {/* Öne Çıkan Projeler */}

            <section className="mb-8">

              <h2 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">FEATURED PROJECTS</h2>

             

              <div className="mb-4">

                <h3 className="font-bold mb-1">MatchInSports - Team Matching Platform</h3>

                <p className="text-sm mb-1">Team creation and opponent finding platform. Features: ASP.NET Core Identity + JWT authentication, intelligent matching algorithm with C#, instant messaging with SignalR, responsive user interface, Azure Blob Storage integration, Entity Framework Core and SQL Server.</p>

                <p className="text-sm">

                  🔗 <a href="https://github.com/turksevenalperen/MatchInSports" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">GitHub</a>

                  {" | "}

                  <a href="https://match-in-sports.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Demo</a>

                </p>

              </div>



              <div className="mb-4">

                <h3 className="font-bold mb-1">DevApp - Social Network Platform</h3>

                <p className="text-sm mb-1">Social platform with job postings and discussion forum for developers. Features: ASP.NET Core Identity + JWT, CRUD operations, discussion forums, real-time messaging with SignalR, Entity Framework Core usage with Repository Pattern.</p>

                <p className="text-sm">

                  🔗 <a href="https://github.com/turksevenalperen/Linkedin-clone" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">GitHub</a>

                  {" | "}

                  <a href="https://dvapp.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Demo</a>

                </p>

              </div>

            </section>



            {/* Ek Bilgiler ve Sertifikalar */}

            <section className="mb-8">

              <h2 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">ADDITIONAL SKILLS & KNOWLEDGE</h2>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>

                <p className="text-sm">• Clean Architecture & DDD</p>

                <p className="text-sm">• Repository & Unit of Work Patterns</p>

                <p className="text-sm">• SOLID Principles</p>

                <p className="text-sm">• RESTful API Design</p>

                <p className="text-sm">• Microservices Architecture (Basic)</p>

               

              </div>

            </section>

          </div>

        </div>

      </div>

    </>

  )

}



export default AlperenCV