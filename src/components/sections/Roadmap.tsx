'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Circle } from 'lucide-react'

/**
 * Learning Roadmap Section
 * Interactive timeline of learning path
 */
export function Roadmap() {
  const roadmapItems = [
    {
      phase: 'Phase 1',
      title: 'Fundamentals (Weeks 1-4)',
      description: 'Learn programming basics, syntax, and logic',
      topics: ['Variables & Data Types', 'Control Flow', 'Functions', 'Arrays & Strings'],
      completed: true,
    },
    {
      phase: 'Phase 2',
      title: 'Core Concepts (Weeks 5-8)',
      description: 'Master OOP, file handling, and debugging',
      topics: ['Object-Oriented Programming', 'File I/O', 'Error Handling', 'Debugging'],
      completed: true,
    },
    {
      phase: 'Phase 3',
      title: 'Advanced Topics (Weeks 9-12)',
      description: 'Data Structures and Algorithm fundamentals',
      topics: ['Linked Lists', 'Trees & Graphs', 'Sorting & Searching', 'Dynamic Programming'],
      completed: false,
    },
    {
      phase: 'Phase 4',
      title: 'Projects & Portfolio (Weeks 13-16)',
      description: 'Build real-world projects and showcase your skills',
      topics: ['Web Application', 'API Development', 'Database Design', 'Deployment'],
      completed: false,
    },
  ]

  return (
    <section className="section-padding bg-gradient-to-b from-white via-primary-50/20 to-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Your Learning <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Structured roadmap designed to take you from beginner to expert.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {roadmapItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              <div className="flex gap-4 md:gap-8">
                {/* Timeline line and icon */}
                <div className="flex flex-col items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                      item.completed
                        ? 'bg-gradient-to-br from-emerald-500 to-green-500'
                        : 'bg-gradient-to-br from-gray-300 to-gray-400'
                    }`}
                  >
                    {item.completed ? (
                      <CheckCircle2 size={24} className="text-white" />
                    ) : (
                      <Circle size={24} className="text-white" />
                    )}
                  </motion.div>
                  {index < roadmapItems.length - 1 && (
                    <div className={`w-1 h-20 mt-2 ${
                      item.completed
                        ? 'bg-gradient-to-b from-emerald-500 to-gray-300'
                        : 'bg-gray-300'
                    }`} />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
                  <div className="card bg-gradient-to-br from-white to-primary-50/40">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className={`text-sm font-bold mb-1 ${
                          item.completed ? 'text-emerald-600' : 'text-primary-600'
                        }`}>
                          {item.phase}
                        </p>
                        <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>
                      </div>
                      {item.completed && (
                        <span className="badge-primary bg-emerald-500">Completed</span>
                      )}
                    </div>

                    <p className="text-gray-600 mb-4">{item.description}</p>

                    {/* Topics */}
                    <div className="flex flex-wrap gap-2">
                      {item.topics.map((topic) => (
                        <span
                          key={topic}
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            item.completed
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-primary-100 text-primary-700'
                          }`}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
