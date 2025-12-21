import React, { useState } from 'react';
import { BookOpen, GraduationCap, School, Briefcase, CheckCircle2, ArrowRight } from 'lucide-react';

const AboutCourses = () => {
  const [activeTab, setActiveTab] = useState('after10th');

  // --- CONTENT DATA ---
  const courseData = {
    after10th: {
      title: "Pathways After 10th Class",
      description: "The first major turning point in your career. Choose your stream wisely.",
      streams: [
        {
          title: "Intermediate",
          duration: "2 Years",
          icon: <School className="w-6 h-6 text-blue-400" />,
          subCourses: [
            "Science: MPC (Maths, Physics, Chem)",
            "Science: BiPC (Bio, Physics, Chem)",
            "Commerce: CEC (Civics, Eco, Commerce)",
            "Arts: MEC (Maths, Eco, Commerce)",
            "Arts: HEC (History, Eco, Civics)"
          ]
        },
        {
          title: "Polytechnic",
          duration: "3 Years",
          icon: <Briefcase className="w-6 h-6 text-purple-400" />,
          subCourses: [
            "Mechanical Engineering",
            "Computer Science (CSE)",
            "Civil Engineering",
            "Electrical & Electronics (EEE)",
            "Information Technology (IT)"
          ]
        },
        {
          title: "ITI (Industrial Training)",
          duration: "2 Years",
          icon: <Briefcase className="w-6 h-6 text-orange-400" />,
          subCourses: [
            "Fitter",
            "Computer Operator",
            "Civil (Draughtsman)",
            "Electrician"
          ]
        }
      ],
      purpose: [
        {
          title: "Intermediate",
          text: "Intermediate helps students build strong foundations in Science, Commerce, or Arts to prepare for higher studies and competitive exams."
        },
        {
          title: "Polytechnic",
          text: "Polytechnic provides hands-on technical knowledge to begin engineering-related jobs early or take lateral entry into B.Tech."
        },
        {
          title: "ITI",
          text: "ITI focuses on practical job-oriented trades that allow students to quickly enter technical or government job sectors."
        }
      ]
    },

    afterInter: {
      title: "Pathways After Intermediate",
      description: "Specializing in your chosen field for professional growth.",
      streams: [
        {
          title: "Engineering (MPC)",
          duration: "4 Years",
          icon: <Briefcase className="w-6 h-6 text-blue-400" />,
          subCourses: [
            "CSE (Computer Science)",
            "ECE (Electronics & Comm)",
            "EEE (Electrical)",
            "Civil Engineering",
            "Mechanical Engineering"
          ]
        },
        {
          title: "Medical (BiPC)",
          duration: "4.5 - 5.5 Years",
          icon: <Briefcase className="w-6 h-6 text-red-400" />,
          subCourses: [
            "MBBS (Allopathic)",
            "BDS (Dental)",
            "BAMS (Ayurveda)",
            "B.Pharma (Pharmacy)",
            "B.Sc Nursing"
          ]
        },
        {
          title: "Degree",
          duration: "3 Years",
          icon: <GraduationCap className="w-6 h-6 text-yellow-400" />,
          subCourses: [
            "B.Sc",
            "B.Com",
            "B.A",
            "BBA",
            "BCA"
          ]
        }
      ],
      purpose: [
        {
          title: "Engineering",
          text: "Engineering applies science and math to build technology, machines, structures, and solve real-world problems."
        },
        {
          title: "Medical",
          text: "Medical fields prepare students for careers in healthcare, patient treatment, surgery, pharmacy, and diagnostics."
        },
        {
          title: "Degree",
          text: "Degree courses give broad academic knowledge and prepare students for government jobs, higher studies, or corporate roles."
        }
      ]
    },

    afterGrad: {
      title: "Pathways After Graduation",
      description: "Masters, specialized skills, and job-oriented certifications.",
      streams: [
        {
          title: "Post Graduation",
          duration: "2 Years",
          icon: <GraduationCap className="w-6 h-6 text-indigo-400" />,
          subCourses: ["M.Tech", "MBA", "MCA", "M.Sc", "M.A"]
        },
        {
          title: "Civil Services & Govt Jobs",
          duration: "Preparation",
          icon: <Briefcase className="w-6 h-6 text-teal-400" />,
          subCourses: ["UPSC", "State PSCs", "Banking", "Railways", "SSC"]
        }
      ],
      purpose: [
        {
          title: "Post Graduation",
          text: "Post Graduation helps students gain deep specialization and qualify for high-level corporate, research, or teaching positions."
        },
        {
          title: "Government Jobs",
          text: "Govt exams provide stable careers with good salary, job security, and opportunities to serve society."
        }
      ]
    }
  };

  return (
    <div className="min-h-screen w-screen bg-slate-950 text-white font-sans selection:bg-blue-500 selection:text-white">
      
      {/* Hero Section */}
      <div className="relative py-20 px-6 text-center bg-gradient-to-b from-blue-900/20 to-transparent border-b border-white/5">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
          Explore Your <span className="text-blue-400">Possibilities</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          A comprehensive guide to educational streams and career opportunities available at every stage of your journey.
        </p>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-5xl mx-auto flex justify-center items-center gap-2 p-4 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('after10th')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === 'after10th' ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400'}`}
          >
            After 10th Class
          </button>
          <button 
            onClick={() => setActiveTab('afterInter')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === 'afterInter' ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400'}`}
          >
            After Intermediate
          </button>
          <button 
            onClick={() => setActiveTab('afterGrad')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === 'afterGrad' ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400'}`}
          >
            After Graduation
          </button>
        </div>
      </div>

      {/* Streams Cards */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-2">{courseData[activeTab].title}</h2>
        <p className="text-gray-400 mb-10">{courseData[activeTab].description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courseData[activeTab].streams.map((stream, index) => (
            <div key={index} className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10">
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-white/5 rounded-xl">{stream.icon}</div>
                <span className="text-xs px-3 py-1 bg-white/5 rounded-full">{stream.duration}</span>
              </div>

              <h3 className="text-xl font-bold mb-4">{stream.title}</h3>

              <ul className="space-y-3">
                {stream.subCourses.map((course, idx) => (
                  <li key={idx} className="flex gap-3 text-gray-300 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    {course}
                  </li>
                ))}
              </ul>

              <div className="mt-6 text-blue-400 text-sm font-semibold flex items-center opacity-0 group-hover:opacity-100">
                Learn more <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
          ))}
        </div>

        {/* PURPOSE SECTION */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-6 text-blue-300">Purpose of Each Course</h2>

          <div className="space-y-8">
            {courseData[activeTab].purpose.map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutCourses;
