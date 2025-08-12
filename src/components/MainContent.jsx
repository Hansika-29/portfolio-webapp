import React, { useState } from 'react';
import { Briefcase, Wrench, Trophy, MessageSquare, Users, ChevronRight } from 'lucide-react';

const MainContent = () => {
  // State to manage which tab is currently active.
  const [activeTab, setActiveTab] = useState('about');

  const topSkills = [
    { name: 'Figma', years: 5, color: '#3B82F6', percentage: 30 },
    { name: 'User Testing', years: 5, color: '#8B5CF6', percentage: 20 },
    { name: 'Web Design', years: 3, color: '#F472B6', percentage: 20 },
    { name: 'Miro', years: 5, color: '#10B981', percentage: 10 },
    { name: 'SaaS', years: 4, color: '#EAB308', percentage: 20 },
  ];
  
  const totalSkills = topSkills.length;
  const pieChartGradient = `conic-gradient(
    #3B82F6 0% 29%,
    white 29% 30%,
    #8B5CF6 30% 49%,
    white 49% 50%,
    #F472B6 50% 69%,
    white 69% 70%,
    #10B981 70% 79%,
    white 79% 80%,
    #EAB308 80% 99%,
    white 99% 100%
  )`;

  // A reusable component for the skills section
  const renderSkillsSection = () => (
    <div id="skills-section">
      <h3 className="text-xl font-bold text-gray-900 mb-2">Top skills</h3>
      <p className="text-sm text-gray-500 mb-4">Verified by</p>

      <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-8 lg:space-y-0 lg:space-x-12">
        {/* Skill Ring Chart */}
        <div className="relative w-40 h-40 flex-shrink-0 flex items-center justify-center rounded-full shadow-lg bg-white">
          <div
            className="w-full h-full rounded-full"
            style={{
              background: pieChartGradient,
            }}
          ></div>
          <div className="absolute inset-x-4 inset-y-4 bg-white rounded-full flex flex-col items-center justify-center">
            <span className="text-3xl font-extrabold text-gray-900">{totalSkills}</span>
            <span className="text-xs text-gray-500 uppercase font-semibold tracking-wide">SKILLS</span>
          </div>
        </div>

        {/* Skills List with percentage */}
        <div className="flex-grow space-y-4 pt-4">
          {topSkills.map((skill, index) => (
            <div key={index} className="flex items-center text-sm justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: skill.color }}></span>
                <span className="font-medium text-gray-700">{skill.name} — {skill.years} years</span>
              </div>
              <div className="flex items-center space-x-2 flex-grow">
                <span className="flex-grow border-b border-dotted border-gray-300 w-8"></span>
                <span className="font-semibold text-gray-700 w-12 text-right">{skill.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Function to render content based on the active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <>
            <div id="about-tab" className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">About</h3>
              <p className="text-gray-700 leading-relaxed">
                I'm Alex Johnson, a Senior UI/UX Designer with a passion for crafting seamless digital experiences. With expertise in FinTech, SaaS, and Healthcare, I specialize in designing intuitive web and mobile applications that drive engagement and efficiency.
              </p>
              <p className="mt-4 text-gray-700 leading-relaxed">
                My skill set includes UX strategy, design systems, and front-end technologies like React and Vue.js, ensuring both aesthetic and functional excellence. Based in Barcelona (GMT+2), I work closely with global teams to build scalable, user-friendly products.
              </p>
              <p className="mt-4 text-gray-700 leading-relaxed">
                Let's collaborate to bring your vision to life!
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-200">
              {renderSkillsSection()}
            </div>
          </>
        );
      case 'skills':
        return (
          <div id="skills-tab" className="mt-8">
            {renderSkillsSection()}
          </div>
        );
      case 'experience':
        return (
          <div id="experience-tab" className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Experience</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Briefcase size={20} className="text-gray-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Senior UI/UX Designer</h4>
                  <p className="text-sm text-gray-600">Greenhouse · 2021 - Present</p>
                  <p className="mt-2 text-gray-700">Led the design of a new B2B SaaS platform, improving user onboarding by 40% and increasing user engagement by 25% through iterative design and user testing.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Briefcase size={20} className="text-gray-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">UI/UX Designer</h4>
                  <p className="text-sm text-gray-600">Financify · 2018 - 2021</p>
                  <p className="mt-2 text-gray-700">Collaborated with product teams to design and prototype new features for a mobile banking application, contributing to a 30% increase in app downloads.</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'tools':
        return (
          <div id="tools-tab" className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Tools</h3>
            <p className="text-gray-700">
              I am proficient in a wide range of design and development tools, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><span className="font-semibold">Design:</span> Figma, Sketch, Miro, Adobe XD</li>
              <li><span className="font-semibold">Prototyping:</span> Figma, ProtoPie, InVision</li>
              <li><span className="font-semibold">Analytics:</span> Google Analytics, Hotjar, Amplitude</li>
              <li><span className="font-semibold">Front-end:</span> HTML, CSS, JavaScript, React, Vue.js</li>
            </ul>
          </div>
        );
      case 'career-highlights':
        return (
          <div id="career-highlights-tab" className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Career Highlights</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Successfully launched a B2B SaaS platform, which was featured in Forbes as a top new startup.</li>
              <li>Led a team of 3 designers to overhaul the user experience of a major FinTech application, resulting in a 25% increase in user satisfaction.</li>
              <li>Awarded "Designer of the Year" at Greenhouse for outstanding contributions to product innovation and team mentorship.</li>
              <li>Implemented a new design system that reduced design-to-development handoff time by 30%.</li>
            </ul>
          </div>
        );
      case 'testimonials':
        return (
          <div id="testimonials-tab" className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Testimonials</h3>
            <div className="bg-gray-100 p-6 rounded-xl border-l-4 border-green-600">
              <p className="italic text-gray-800">"Alex is a brilliant designer with a keen eye for detail. Their ability to translate complex user needs into beautiful and intuitive designs is unmatched. It was a pleasure to work with them."</p>
              <p className="mt-4 text-right text-gray-600 font-semibold">— Jane Doe, Product Manager</p>
            </div>
            <div className="bg-gray-100 p-6 rounded-xl border-l-4 border-green-600">
              <p className="italic text-gray-800">"I've never worked with a designer who is so collaborative and understands both the user and the technical constraints. Alex's designs were not only stunning but also a joy to implement."</p>
              <p className="mt-4 text-right text-gray-600 font-semibold">— John Smith, Senior Engineer</p>
            </div>
          </div>
        );
      case 'similar-talent':
        return (
          <div id="similar-talent-tab" className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Similar Talent</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-gray-200 rounded-full">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="Sarah Chen"
                  className="w-full h-full object-cover rounded-full"
                  onError={e => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=400&h=400&q=80";
                  }}
                />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Sarah Chen</h4>
                  <p className="text-sm text-gray-600">UX Lead, E-commerce</p>
                </div>
              </li>
              <li className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-gray-200 rounded-full">
                  <img
                    src="https://media.istockphoto.com/id/492529287/photo/portrait-of-happy-laughing-man.jpg?s=612x612&w=0&k=20&c=0xQcd69Bf-mWoJYgjxBSPg7FHS57nOfYpZaZlYDVKRE="
                    alt="David Miller"
                    className="w-full h-full object-cover rounded-full"
                    onError={e => {
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=400&h=400&q=80";
                    }}
                  />
                  
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900">David Miller</h4>
                  <p className="text-sm text-gray-600">Product Designer, FinTech</p>
                </div>
              </li>
            </ul>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="lg:w-2/3 xl:w-3/4">
      <div className="bg-white rounded-xl shadow-lg p-6">
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-1 text-sm text-gray-500 mb-4">
          <span>Greenhouse</span>
          <ChevronRight size={16} />
          <span className="font-semibold text-gray-900">Alex Johnson</span>
        </div>
        
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 text-sm text-gray-600 mb-6 border-b border-gray-200">
          <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('about'); }} className={`py-2 px-4 ${activeTab === 'about' ? 'font-bold text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'}`}>About</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('skills'); }} className={`py-2 px-4 ${activeTab === 'skills' ? 'font-bold text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'}`}>Skills</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('experience'); }} className={`py-2 px-4 ${activeTab === 'experience' ? 'font-bold text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'}`}>Experience</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('tools'); }} className={`py-2 px-4 ${activeTab === 'tools' ? 'font-bold text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'}`}>Tools</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('career-highlights'); }} className={`py-2 px-4 ${activeTab === 'career-highlights' ? 'font-bold text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'}`}>Career Highlights</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('testimonials'); }} className={`py-2 px-4 ${activeTab === 'testimonials' ? 'font-bold text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'}`}>Testimonials</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('similar-talent'); }} className={`py-2 px-4 ${activeTab === 'similar-talent' ? 'font-bold text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'}`}>Similar Talent</a>
        </div>

        {/* Tab Content */}
        {renderContent()}
      </div>
    </div>
  );
};

export default MainContent;
