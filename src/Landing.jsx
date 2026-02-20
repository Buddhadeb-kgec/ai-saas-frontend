export default function Landing({ onEnter }) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      {/* Navbar */}
      <div className="flex justify-between items-center p-6 bg-white shadow">
        <h1 className="text-xl font-bold">AI SaaS</h1>
        <button
          onClick={onEnter}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Get Started
        </button>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center justify-center text-center flex-1 px-6">
        <h1 className="text-4xl font-bold mb-4">
          AI Resume Analyzer 🚀
        </h1>

        <p className="text-gray-600 max-w-xl mb-6">
          Analyze your resume with AI. Get ATS score, strengths,
          weaknesses, and actionable improvements instantly.
        </p>

        <button
          onClick={onEnter}
          className="bg-green-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-green-700"
        >
          Start Now
        </button>
      </div>

      {/* Features */}
      <div className="bg-white py-10 px-6">
        <h2 className="text-2xl font-bold text-center mb-8">
          Features
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="p-4 shadow rounded-lg">
            <h3 className="font-semibold mb-2">📊 ATS Score</h3>
            <p className="text-sm text-gray-600">
              Get a score based on industry ATS systems.
            </p>
          </div>

          <div className="p-4 shadow rounded-lg">
            <h3 className="font-semibold mb-2">💡 Suggestions</h3>
            <p className="text-sm text-gray-600">
              Improve your resume with clear actionable tips.
            </p>
          </div>

          <div className="p-4 shadow rounded-lg">
            <h3 className="font-semibold mb-2">⚡ Fast Analysis</h3>
            <p className="text-sm text-gray-600">
              Upload and get results instantly using AI.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}