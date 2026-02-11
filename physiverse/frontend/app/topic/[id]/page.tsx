'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';

const topicData = {
  projectile: {
    name: 'Projectile Motion',
    lessons: [
      {
        id: 'max-height',
        title: 'Maximum Height',
        description: 'Learn how to calculate the maximum height of a projectile',
        formula: 'h_max = (v₀² sin²θ) / (2g)',
      },
      {
        id: 'range',
        title: 'Range',
        description: 'Calculate the horizontal distance traveled',
        formula: 'R = (v₀² sin(2θ)) / g',
      },
      {
        id: 'time-of-flight',
        title: 'Time of Flight',
        description: 'Find how long the projectile stays in air',
        formula: 't = (2 v₀ sinθ) / g',
      },
    ],
    problems: [
      {
        id: 1,
        question: 'A ball is thrown at 20 m/s at 45°. What is the maximum height?',
        answer: 10.2,
        unit: 'm',
      },
      {
        id: 2,
        question: 'Same ball, what is the range?',
        answer: 40.8,
        unit: 'm',
      },
    ],
  },
  // Add other topics similarly
};

export default function TopicPage() {
  const params = useParams();
  const topicId = params.id as string;
  const topic = topicData[topicId as keyof typeof topicData];

  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);

  if (!topic) {
    return <div>Topic not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            ← Back to Topics
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-4">{topic.name}</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Lessons Section */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Lessons</h2>
            <div className="space-y-4">
              {topic.lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="bg-white p-6 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedLesson(lesson.id)}
                >
                  <h3 className="text-xl font-semibold mb-2">{lesson.title}</h3>
                  <p className="text-gray-600 mb-3">{lesson.description}</p>
                  <div className="bg-gray-100 p-3 rounded font-mono text-sm">
                    {lesson.formula}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Problems Section */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Practice Problems</h2>
            <div className="space-y-4">
              {topic.problems.map((problem) => (
                <div key={problem.id} className="bg-white p-6 rounded-lg shadow-md">
                  <p className="text-gray-900 mb-4">{problem.question}</p>
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      placeholder="Your answer"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-gray-500">{problem.unit}</span>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                      Submit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Solver Section */}
        <div className="mt-12 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">AI Custom Solver</h2>
          <p className="text-gray-600 mb-4">
            Paste any physics problem and get an instant simulation!
          </p>
          <textarea
            placeholder="e.g., A 3kg block slides down a 20° incline with friction 0.3"
            className="w-full h-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          />
          <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700">
            Generate Simulation
          </button>

          {/* Simulation Canvas Placeholder */}
          <div className="mt-6 bg-gray-100 h-64 rounded-md flex items-center justify-center">
            <p className="text-gray-500">Simulation will appear here</p>
          </div>
        </div>
      </div>
    </div>
  );
}
