import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'B.Tech in Computer Science (AI & ML)',
      institution: 'SR Group of Institutions (AKTU, Lucknow)',
      location: 'Jhansi, India',
      period: '2022 – 2026',
      gpa: '7.0 CGPA'
    },
    {
      degree: '12th (Science)',
      institution: 'Sherwood College, Jhansi',
      location: 'Jhansi, India',
      period: '2020 – 2021',
      gpa: '74%'
    },
    {
      degree: '10th (Science)',
      institution: 'Sherwood College, Jhansi',
      location: 'Jhansi, India',
      period: '2018 – 2019',
      gpa: '92%'
    }
  ];

  return (
    <section id="education" className="py-20 px-4 bg-slate-950">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Education</h2>
          <div className="w-20 h-1 bg-blue-400 mx-auto mb-6"></div>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            My academic journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-1 gap-8 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-8"
            >
              <GraduationCap className="w-8 h-8 text-blue-400" />
              <h3 className="text-2xl font-bold text-white">Academic Degrees</h3>
            </motion.div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="bg-slate-800/50 backdrop-blur-sm border border-blue-400/20 rounded-xl p-6 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full blur-3xl group-hover:bg-blue-600/10 transition-colors"></div>
                  
                  <div className="relative">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
                      <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                      <span className="text-blue-400 text-sm font-medium px-3 py-1 bg-blue-400/10 rounded-full mt-2 sm:mt-0 self-start">
                        {edu.gpa}
                      </span>
                    </div>
                    
                    <p className="text-blue-300 font-medium mb-1">{edu.institution}</p>
                    <p className="text-white/60 text-sm mb-2">{edu.location}</p>
                    <p className="text-white/50 text-sm mb-3">{edu.period}</p>
                    <p className="text-white/70 text-sm leading-relaxed">{edu.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;