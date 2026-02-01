"use client"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

const AlperenPythonCV = () => {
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
            /* Browser header/footer yazılarını saydam yap */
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
          
          /* Browser header/footer elementlerini saydam yap */
          html::before,
          html::after,
          body::before,
          body::after {
            content: '' !important;
            display: none !important;
            opacity: 0 !important;
            visibility: hidden !important;
          }
          
          /* Sayfa üst ve alt yazılarını gizle */
          @page :first {
            margin-top: 0;
          }
          
          @page :last {
            margin-bottom: 0;
          }
          
          /* Tüm otomatik eklenen yazıları saydam yap */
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
          {/* Print Button */}
          <div className="no-print p-6 border-b">
            <Button onClick={handlePrint} className="bg-black text-white hover:bg-gray-800">
              <Download className="mr-2 h-4 w-4" /> PDF İndir / Yazdır
            </Button>
          </div>

          {/* CV Content */}
          <div className="p-12">
            {/* Header */}
            <header className="text-center pb-6 mb-8">
              {/* Profile Photo */}
              <div className="mb-10">
                <img 
                  src="/Alperen.png" 
                  alt="Alperen Türkseven" 
                  className="w-32 h-32 rounded-full mx-auto object-cover border border-gray-300"
                />
              </div>
              
              <h1 className="text-4xl font-bold mb-1">ALPEREN TÜRKSEVEN</h1>
              <p className="text-lg mb-2">Full Stack Developer | React, Python, Django, Flask</p>
              <div className="text-sm space-y-1">
                <p>+90 553 020 2873 | turksevenalperen0@gmail.com</p>
                <p>Eskişehir, Turkey</p>
                <p>
                  <a href="https://github.com/turksevenalperen" target="_blank" rel="noopener noreferrer" className="text-blue-800 hover:underline">
                    github.com/turksevenalperen
                  </a>
                  {" | "}
                  <a href="https://www.linkedin.com/in/alperen-t%C3%BCrkseven-58323a313/" target="_blank" rel="noopener noreferrer" className="text-blue-800 hover:underline">
                    linkedin.com/in/alperen-türkseven
                  </a>
                </p>
              </div>
            </header>

            {/* Professional Summary */}
            <section className="mb-10">
              <h2 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">PROFESSIONAL SUMMARY</h2>
              <p className="text-sm leading-relaxed">
                Computer Engineering graduate specializing in Full Stack Development with React and Python. Experienced in building scalable web applications using Django, Flask, and modern frontend frameworks. Strong expertise in RESTful API design, data processing, authentication systems, and responsive UI development. Proven track record in SCADA-integrated systems, social platforms, and data-driven applications with a focus on clean, maintainable, and well-tested code.
              </p>
            </section>

            {/* Technical Skills */}
            <section className="mb-8">
              <h2 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">TECHNICAL SKILLS</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                  <h3 className="font-bold mb-2">Frontend</h3>
                  <p className="text-sm mb-2">JavaScript/TypeScript, React.js, Next.js, HTML5, CSS3, Tailwind CSS, Bootstrap, Redux, Zustand, Jest</p>
                  
                  <h3 className="font-bold mb-2 mt-4">Backend & APIs</h3>
                  <p className="text-sm">Python, Django, Django REST Framework, Flask, FastAPI, SQLAlchemy, Django ORM, RESTful APIs, JWT, OAuth 2.0</p>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Databases & Data</h3>
                  <p className="text-sm mb-2">PostgreSQL, MySQL, SQLite, pandas, NumPy, Redis</p>
                  
                  <h3 className="font-bold mb-2 mt-4">DevOps & Tools</h3>
                  <p className="text-sm">Git, CI/CD, Docker, Kubernetes, AWS, Heroku, Celery, Linux/Unix, Pytest</p>
                </div>
              </div>
            </section>

            {/* Education & Languages */}
            <section className="mb-8">
              <h2 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">EDUCATION & LANGUAGES</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                  <h3 className="font-bold mb-1">Bachelor's in Computer Engineering</h3>
                  <p className="text-sm">Bartın University, Bartın</p>
                  <p className="text-sm">2021 - 2025 | GPA: 3.07/4.00</p>
                </div>
                <div>
                  <h3 className="font-bold mb-1">Languages</h3>
                  <p className="text-sm">English – Upper Intermediate (B2)</p>
                </div>
              </div>
            </section>
            <br />
            <br />
            <br />
            <br />

            {/* Work Experience */}
            <section className="mb-8">
              <h2 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">WORK EXPERIENCE</h2>
              
              <div className="mb-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold">Full Stack Developer Intern</h3>
                    <p className=" font-bold text-sm">IOTECH, Eskişehir</p>
                  </div>
                  <span className="text-sm">Nov 2024 - June 2025</span>
                </div>
                <ul className="text-sm space-y-1 ml-4">
                  <li>- Built SCADA-integrated task system using React, Django, PostgreSQL for real-time industrial data</li>
                  <li>- Developed scalable REST APIs with Django REST Framework for task management and data sync</li>
                  <li>- Optimized Django ORM database models ensuring data integrity and query performance</li>
                  <li>- Implemented real-time features with Django Channels for WebSocket communication</li>
                  <li>- Created secure authentication using Django Auth with JWT tokens and role-based access</li>
                  <li>- Collaborated in Agile environment with code reviews and sprint planning</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold">Python Developer Intern</h3>
                    <p className="font-bold text-sm">LC Waikiki, Istanbul</p>
                  </div>
                  <span className="text-sm">Jul 2022 - Aug 2022</span>
                </div>
                <ul className="text-sm space-y-1 ml-4">
                  <li>- Developed backend services and RESTful APIs using Python and Flask framework for e-commerce operations</li>
                  <li>- Implemented data processing pipelines with pandas and NumPy for inventory analysis and reporting</li>
                  <li>- Worked on database operations with SQLAlchemy ORM and PostgreSQL for efficient data management</li>
                  <li>- Applied Python best practices including PEP 8 standards, type hints, and comprehensive unit testing with Pytest</li>
                </ul>
              </div>
            </section>

            {/* Key Projects */}
            <section>
              <h2 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">KEY PROJECTS</h2>
              
              <div className="mb-6">
                <h3 className="font-bold mb-2">MatchInSports - Sports Team Matching Platform</h3>
                <p className="text-sm mb-1 font-semibold">React.js, Django, Django REST Framework, PostgreSQL, Redis</p>
                <p className="text-sm mb-3 leading-relaxed">
                  Modern platform for sports enthusiasts to create teams and find matches based on sport type, location, and skill level. Built with React frontend and Django backend architecture.
                </p>
               
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  <p className="text-xs">• Django Authentication: Secure JWT tokens</p>
                  <p className="text-xs">• Smart Matching: Python algorithms + Redis</p>
                  <p className="text-xs">• REST API: Django REST Framework</p>
                  <p className="text-xs">• Real-time: Django Channels WebSocket</p>
                  <p className="text-xs">• Frontend: React.js + TailwindCSS</p>
                  <p className="text-xs">• Database: PostgreSQL + Django ORM</p>
                </div>
                 <div className="mb-3">
                  <a href="https://github.com/turksevenalperen/Match-iSports-Django" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-800 hover:underline mr-4">
                    GitHub
                  </a>
                  <a href="https://match-i-sports-django.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-800 hover:underline">
                    Demo
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-2">DevApp - Social Network Platform</h3>
                <p className="text-sm mb-1 font-semibold">React.js, TypeScript, Django/Flask, PostgreSQL, Celery</p>
                <p className="text-sm mb-2 leading-relaxed">
                  Social platform for developers with job postings, forums, and messaging.
                </p>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
                  <p className="text-xs">• Django REST API + JWT auth</p>
                  <p className="text-xs">• Job posting + Celery tasks</p>
                  <p className="text-xs">• Discussion forums</p>
                  <p className="text-xs">• WebSocket messaging</p>
                  <p className="text-xs">• React.js frontend</p>
                  <p className="text-xs">• Redis task queue</p>
                </div>
                <div className="mb-3">
                  <a href="https://github.com/turksevenalperen/DevApp-Django" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-800 hover:underline mr-4">
                    GitHub
                  </a>
                  <a href="https://devapp-django.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-800 hover:underline">
                    Demo
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}

export default AlperenPythonCV