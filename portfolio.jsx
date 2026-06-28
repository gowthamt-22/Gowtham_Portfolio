'use client';

import React, { useState } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code2, BarChart3, Database, Zap } from 'lucide-react';

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Customer Churn Analysis & Classification',
      description: 'Predictive modeling pipeline on telecom data. Achieved 84% classification accuracy using ensemble methods.',
      metrics: ['84% accuracy', '10K+ records', '3 churn drivers identified'],
      tech: ['Python', 'scikit-learn', 'SQL', 'Power BI'],
      github: 'https://github.com/gowthamt-22/Customer_churn_analysis',
      color: 'from-blue-600 to-blue-700',
    },
    {
      id: 2,
      title: 'User Behavior Analytics & Segmentation',
      description: 'Multi-dimensional customer segmentation across 5 regions. Identified critical underperforming cohorts.',
      metrics: ['5 regions', '35% drop-off identified', '25+ stakeholders'],
      tech: ['Python', 'SQL', 'Tableau', 'Looker Studio'],
      github: 'https://github.com/gowthamt-22/Customer_behavior_analysis',
      color: 'from-teal-600 to-teal-700',
    },
    {
      id: 3,
      title: 'Daikibo Industrials - Factory Analytics',
      description: 'IoT telemetry analysis across 4 factories. Built interactive dashboards for maintenance optimization.',
      metrics: ['160K+ records', '4 factories', '480+ min downtime resolved'],
      tech: ['Tableau', 'Excel', 'Data Analysis'],
      github: 'https://github.com/gowthamt-22/daikibo-data-analytics-simulation',
      color: 'from-violet-600 to-violet-700',
    },
  ];

  const skills = {
    'Database & SQL': ['MySQL', 'PostgreSQL', 'Query Optimization', 'CTEs', 'Window Functions', 'Data Modeling'],
    'Python & Analytics': ['Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Seaborn', 'Predictive Modeling'],
    'Business Intelligence': ['Power BI', 'Tableau', 'Looker Studio', 'Dashboard Design', 'KPI Development'],
    'Data Engineering': ['ETL Pipelines', 'Data Warehousing', 'Data Validation', 'Automation', 'Data Lineage'],
  };

  const stats = [
    { label: 'Churn Prediction Accuracy', value: '84%' },
    { label: 'Revenue Anomalies Detected', value: '₹2.3L' },
    { label: 'Manual Reporting Reduction', value: '60%' },
    { label: 'Data Quality Defect Reduction', value: '30%' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
            GT.
          </div>
          <div className="flex gap-6 items-center">
            <a href="#projects" className="text-sm text-slate-400 hover:text-white transition">Projects</a>
            <a href="#skills" className="text-sm text-slate-400 hover:text-white transition">Skills</a>
            <a href="#contact" className="text-sm text-slate-400 hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Data Analyst <span className="text-transparent bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text">&</span> Problem Solver
              </h1>
              <p className="text-lg text-slate-400">
                I turn data into actionable insights. Specialized in predictive modeling, ETL pipelines, and enterprise BI solutions.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              {stats.map((stat, i) => (
                <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:bg-slate-800 transition">
                  <div className="text-2xl font-bold text-blue-400">{stat.value}</div>
                  <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex gap-4 pt-8">
              <a href="mailto:gowthamthyagu22@gmail.com" className="group bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition">
                <Mail size={18} />
                Get in Touch
              </a>
              <a href="https://github.com/gowthamt-22" target="_blank" rel="noopener noreferrer" className="group bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 border border-slate-700 transition">
                <Github size={18} />
                GitHub
              </a>
            </div>

            {/* Contact Info */}
            <div className="flex gap-6 pt-8 text-sm text-slate-400">
              <a href="https://linkedin.com/in/gowtham-t-8515b3290" target="_blank" className="hover:text-white transition flex items-center gap-2">
                <Linkedin size={16} />
                LinkedIn
              </a>
              <span>Salem, India</span>
              <span>CGPA: 8.02</span>
            </div>
          </div>

          {/* Photo */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl opacity-20 blur-3xl"></div>
            <div className="relative bg-slate-800 rounded-2xl p-1 border border-slate-700">
              <img 
                src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCADIAMgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD3+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/2Q=="
                alt="Gowtham Thyagarajan"
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Featured Projects</h2>
            <p className="text-slate-400">End-to-end data solutions delivering measurable impact</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="group bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden hover:border-slate-600 transition">
                <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition">{project.title}</h3>
                  <p className="text-sm text-slate-400">{project.description}</p>

                  {/* Metrics */}
                  <div className="space-y-2">
                    {project.metrics.map((metric, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        {metric}
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium pt-2 transition">
                    View Project
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12">Professional Experience</h2>
        
        <div className="bg-gradient-to-r from-blue-600/10 to-teal-600/10 border border-slate-700 rounded-xl p-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-white">Data Analyst Intern</h3>
              <p className="text-blue-400">Infosys Springboard</p>
            </div>
            <span className="text-sm text-slate-400">Nov 2025 – Jan 2026</span>
          </div>
          
          <ul className="space-y-3 text-slate-300">
            <li className="flex gap-3">
              <span className="text-blue-400 font-bold">•</span>
              <span>Built enterprise ETL pipelines handling 3+ data sources; reduced data prep effort by 40% via Python & SQL</span>
            </li>
            <li className="flex gap-3">
              <span className="text-teal-400 font-bold">•</span>
              <span>Implemented statistical anomaly detection framework reducing quality defects by 30% across databases</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-400 font-bold">•</span>
              <span>Optimized SQL queries improving data extraction by 35%; delivered insights to 30+ stakeholders</span>
            </li>
            <li className="flex gap-3">
              <span className="text-teal-400 font-bold">•</span>
              <span>Mentored 5+ junior analysts on BI tools & SQL best practices; maintained full Git version control</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12">Technical Skills</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  {category === 'Database & SQL' && <Database size={20} className="text-blue-400" />}
                  {category === 'Python & Analytics' && <BarChart3 size={20} className="text-teal-400" />}
                  {category === 'Business Intelligence' && <Zap size={20} className="text-violet-400" />}
                  {category === 'Data Engineering' && <Code2 size={20} className="text-pink-400" />}
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill} className="bg-slate-800 border border-slate-700 text-slate-300 px-3 py-2 rounded-lg text-sm hover:bg-slate-700 transition">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h4 className="font-bold text-white mb-3">Certifications</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>✓ DataCamp Data Analyst Career Track</li>
                <li>✓ Infosys Springboard Virtual Internship</li>
                <li>✓ NPTEL Elite Certificate - HCI (IIT Madras)</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h4 className="font-bold text-white mb-3">Education</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <p className="font-medium text-white">B.E. Computer Science</p>
                <p>Velalar College of Engineering & Technology</p>
                <p>Graduating 2027 • CGPA: 8.02</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Collaborate?</h2>
          <p className="text-blue-100 text-lg mb-8">Let's discuss how data can drive your next big decision.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:gowthamthyagu22@gmail.com" className="bg-white hover:bg-blue-50 text-blue-600 px-8 py-3 rounded-lg font-bold transition">
              Send Email
            </a>
            <a href="https://linkedin.com/in/gowtham-t-8515b3290" target="_blank" className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-bold transition border border-blue-500">
              Connect on LinkedIn
            </a>
          </div>

          <div className="mt-8 text-blue-100 text-sm">
            <p>+91 7010149674 • gowthamthyagu22@gmail.com</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-4 text-center text-slate-500 text-sm">
        <p>© 2026 Gowtham Thyagarajan. Built with modern web technologies.</p>
      </footer>
    </div>
  );
}
