export default function BridgeExperience() {
  return (
    <section className="px-8 py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            The Bridge Experience
          </h2>
          <p className="text-xl text-gray-600">
            Three simple steps to visual understanding.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fade-in-up">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 transition-all duration-300 hover:scale-110 hover:bg-green-200">
              <svg className="w-8 h-8 text-green-600 transition-transform duration-300 hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 transition-colors duration-300 hover:text-green-600">
              Upload Audio
            </h3>
            <p className="text-gray-600 mb-6">
              Drop any MP3, WAV, or live recording into our secure translation engine.
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div className="bg-green-600 h-2 rounded-full w-0 animate-progress-fill"></div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fade-in-up animation-delay-200">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 transition-all duration-300 hover:scale-110 hover:bg-blue-200">
              <svg className="w-8 h-8 text-blue-600 transition-transform duration-300 hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 transition-colors duration-300 hover:text-blue-600">
              Neural Analysis
            </h3>
            <p className="text-gray-600 mb-6">
              Our AI interprets tone, context, and emotion to provide natural signing patterns.
            </p>
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse animation-delay-100"></div>
              <div className="w-3 h-3 bg-pink-500 rounded-full animate-pulse animation-delay-200"></div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fade-in-up animation-delay-400">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6 transition-all duration-300 hover:scale-110 hover:bg-purple-200">
              <svg className="w-8 h-8 text-purple-600 transition-transform duration-300 hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 transition-colors duration-300 hover:text-purple-600">
              Visual Output
            </h3>
            <p className="text-gray-600 mb-6">
              High-fidelity 3D avatars translate your audio in real-time with linguistic precision.
            </p>
            <button className="border-2 border-gray-300 text-gray-700 px-6 py-2 rounded-full hover:border-purple-400 hover:text-purple-600 transition-all duration-300 hover:scale-105">
              Explore Outputs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
