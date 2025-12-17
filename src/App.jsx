import React, { useState } from 'react';
import { ExternalLink, Mail, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Portfolio() {
  const [profileImage, setProfileImage] = useState(() => {
    return localStorage.getItem('profileImage') || null;
  });
  const [cvFile, setCvFile] = useState(() => {
    return localStorage.getItem('cvFile') || null;
  });

  const scrollToSection = (section) => {
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.size <= 5000000) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result;
        setProfileImage(imageData);
        localStorage.setItem('profileImage', imageData);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Image size should be less than 5MB');
    }
  };

  const handleCVUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type === 'application/pdf') {
        if (file.size <= 10000000) {
          const reader = new FileReader();
          reader.onloadend = () => {
            const cvData = reader.result;
            setCvFile(cvData);
            localStorage.setItem('cvFile', cvData);
            alert('CV uploaded successfully! ✅');
          };
          reader.readAsDataURL(file);
        } else {
          alert('PDF file size should be less than 10MB');
        }
      } else {
        alert('Please upload only PDF files');
      }
    }
  };

  const handleDownloadCV = () => {
    if (cvFile) {
      const link = document.createElement('a');
      link.href = cvFile;
      link.download = 'My_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert('No CV found. Please upload your CV first!');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold italic"></div>
            <div className="flex gap-8">
              {['Home', 'Projects', 'Experience', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-sm hover:text-orange-500 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="text-center max-w-4xl">
          {/* Avatar with Upload */}
          <div className="mb-8 inline-block">
            <input
              type="file"
              id="imageUpload"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <label 
              htmlFor="imageUpload" 
              className="cursor-pointer block group"
            >
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 p-1 hover:scale-105 transition-transform">
                <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center overflow-hidden relative">
                  {profileImage ? (
                    <>
                      <img 
                        src={profileImage} 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-sm">Change Photo</span>
                      </div>
                    </>
                  ) : (
                    <div className="text-6xl">👨‍💻</div>
                  )}
                </div>
              </div>
            </label>
            <p className="text-xs text-gray-500 mt-2">Click to upload profile image</p>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            I do code and<br />
            make content <span className="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">about it!</span>
          </h1>

          {/* Description */}
          <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
            I am a seasoned full-stack software engineer with over 8 years of professional experience, specializing in backend development. My expertise lies in crafting robust and scalable SaaS-based architectures on the Amazon AWS platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center mb-16">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-all"
            >
              Get In Touch
            </button>
            
            {/* CV Upload & Download */}
            <input
              type="file"
              id="cvUpload"
              accept=".pdf,application/pdf"
              onChange={handleCVUpload}
              className="hidden"
            />
            
            {!cvFile ? (
              <label 
                htmlFor="cvUpload"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition-all cursor-pointer inline-block"
              >
                Upload CV
              </label>
            ) : (
              <div className="flex gap-2">
                <button 
                  onClick={handleDownloadCV}
                  className="bg-transparent border-2 border-green-500 text-green-500 px-8 py-3 rounded-full font-semibold hover:bg-green-500 hover:text-black transition-all"
                >
                  Download CV ✓
                </button>
                <label 
                  htmlFor="cvUpload"
                  className="bg-transparent border-2 border-orange-500 text-orange-500 px-4 py-3 rounded-full font-semibold hover:bg-orange-500 hover:text-black transition-all cursor-pointer inline-block text-sm"
                >
                  Change
                </label>
              </div>
            )}
          </div>

          {/* Tech Stack */}
          <div className="mt-16">
            <p className="text-gray-500 text-sm uppercase tracking-wider mb-6">Experience With</p>
            <div className="flex justify-center gap-8">
              {['JS',  'Html', 'CSS', '⚛️'].map((tech, i) => (
                <div key={i} className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-xl font-bold hover:bg-gray-700 transition-colors">
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-5xl font-bold text-center mb-12">
            <span className="text-orange-500">PROJECTS</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* HTML Tutorial Card */}
            <div className="relative group overflow-hidden rounded-2xl bg-gradient-to-br from-orange-900/40 to-red-900/40 p-8 hover:scale-105 transition-transform duration-300">
              <div className="absolute inset-0 bg-black/50"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-4">🔥</div>
                <h3 className="text-3xl font-bold mb-4">POWER OF <span className="text-orange-500">HTML</span></h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm uppercase">Click here to visit</p>
                    <p className="font-semibold">HTML TUTORIAL</p>
                  </div>
                  <ExternalLink className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* CSS Tutorial Card */}
            <div className="relative group overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900/40 to-cyan-900/40 p-8 hover:scale-105 transition-transform duration-300">
              <div className="absolute inset-0 bg-black/50"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-4">✨</div>
                <h3 className="text-3xl font-bold mb-4">UNLOCK <span className="text-blue-400">CSS MAGIC</span></h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm uppercase">Click here to visit</p>
                    <p className="font-semibold">CSS TUTORIAL</p>
                  </div>
                  <ExternalLink className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-5xl font-bold text-center mb-16">
            <span className="text-blue-400">EXPERIENCE</span>
          </h2>

          <div className="space-y-12">
            {/* Google */}
            <div className="border-l-4 border-orange-500 pl-8 py-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-2xl">G</div>
                  <div>
                    <h3 className="text-xl font-bold">Lead Software Engineer at Google</h3>
                  </div>
                </div>
                <span className="text-gray-400 text-sm">Nov 2019 - Present</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                As a Senior Software Engineer at Google, I played a pivotal role in developing innovative solutions for Google's core search algorithms. Collaborating with a dynamic team of engineers, I contributed to the enhancement of search accuracy and efficiency, optimizing user experience for millions of users worldwide.
              </p>
            </div>

            {/* Apple */}
            <div className="border-l-4 border-gray-500 pl-8 py-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-2xl"></div>
                  <div>
                    <h3 className="text-xl font-bold">Junior Software Engineer at Apple</h3>
                  </div>
                </div>
                <span className="text-gray-400 text-sm">Jan 2018 - Dec 2017</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                During my tenure at Apple, I held the role of Software Architect, where I played a key role in shaping the architecture of mission-critical software projects. Responsible for designing scalable and efficient systems, I provided technical leadership to a cross-functional team.
              </p>
            </div>

            {/* Meta */}
            <div className="border-l-4 border-blue-500 pl-8 py-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-2xl">∞</div>
                  <div>
                    <h3 className="text-xl font-bold">Software Engineer at Meta</h3>
                  </div>
                </div>
                <span className="text-gray-400 text-sm">Jan 2017 - Oct 2018</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                At Meta, I served as a Software Engineer, focusing on the design and implementation of backend systems for the social media giant's dynamic platform. Working on projects that involved large-scale data processing and user engagement features, I leveraged my expertise to ensure seamless functionality and scalability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-8">Contact</h2>
          
          <p className="text-gray-400 leading-relaxed mb-8">
            Seasoned Full Stack Software Engineer with over 8 years of hands-on experience in designing and implementing robust, scalable, and innovative web solutions. Adept at leveraging a comprehensive skill set encompassing front-end and back-end technologies.
          </p>

          <div className="flex items-center gap-2 mb-8">
            <Mail className="w-5 h-5" />
            <a href="mailto:abmcodehub@gmail.com" className="text-gray-300 hover:text-white">
              abmcodehub@gmail.com
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-6">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 px-6 text-center text-gray-500 text-sm">
        <p>© 2024 Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}