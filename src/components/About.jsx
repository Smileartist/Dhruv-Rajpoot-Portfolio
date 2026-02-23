import React from 'react';
import { motion } from 'framer-motion';
import { Database, TrendingUp, Award, Code, Star } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-slate-900/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-400 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              className="rounded-2xl shadow-2xl border border-blue-400/20"
              alt="Dhruv Singh Rajpoot - Web Developer"
              src="\images\about.jpg"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-white/80 text-lg leading-relaxed">
              I am <span className="font-medium text-white">Dhruv Singh Rajpoot</span>. I want to grow as a web developer by building real products, solving practical problems, and contributing to fast-moving startup environments where I can take ownership, learn quickly, and turn ideas into working applications.
            </p>

            <p className="text-white/80 text-lg leading-relaxed">
              With expertise in <span className="text-blue-400">frontend technologies like React.js and Tailwind CSS, and backend skills in Node.js and Express.js</span>, I craft responsive and efficient web applications. My projects often involve <span className="text-blue-400">PostgreSQL and Supabase</span> for robust data management.
            </p>

            <p className="text-white/80 text-lg leading-relaxed">
              I am passionate about problem-solving and continuously learning new technologies to build innovative solutions. My goal is to create impactful and user-friendly web experiences.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[ /* Placeholder stats for web development */
            { Icon: Code, value: '3+', label: 'Projects Completed' },
            { Icon: Award, value: '8+', label: 'Technologies Mastered' },
            { Icon: TrendingUp, value: 'Active', label: 'Contribution' },
            { Icon: Star, value: '1+', label: 'Years Experience' }
          ].map(({ Icon, value, label }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}             transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-blue-400/20 rounded-xl p-6 text-center"
            >
              <Icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-2">{value}</div>
              <div className="text-white/60 text-sm">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;