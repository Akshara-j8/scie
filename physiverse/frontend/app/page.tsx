import Link from 'next/link';

const topics = [
  {
    id: 'projectile',
    name: 'Projectile Motion',
    description: 'Learn about trajectories, range, and maximum height',
    progress: 75,
    difficulty: 'Medium',
    completed: false,
  },
  {
    id: 'laws-of-motion',
    name: 'Laws of Motion',
    description: 'Newton\'s laws and force analysis',
    progress: 50,
    difficulty: 'Easy',
    completed: false,
  },
  {
    id: 'work-energy',
    name: 'Work & Energy',
    description: 'Conservation of energy and power',
    progress: 25,
    difficulty: 'Medium',
    completed: false,
  },
  {
    id: 'circular-motion',
    name: 'Circular Motion',
    description: 'Centripetal force and angular velocity',
    progress: 0,
    difficulty: 'Hard',
    completed: false,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            What topic do you want to explore today?
          </h1>
          <p className="text-lg text-gray-600">
            Master physics through interactive simulations and practice problems
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topics.map((topic) => (
            <Link key={topic.id} href={`/topic/${topic.id}`}>
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {topic.name}
                  </h3>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    topic.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                    topic.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {topic.difficulty}
                  </span>
                </div>

                <p className="text-gray-600 mb-4">{topic.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex-1 mr-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${topic.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{topic.progress}% complete</p>
                  </div>

                  {topic.completed && (
                    <div className="text-green-500">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/dashboard">
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors">
              View Dashboard
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
