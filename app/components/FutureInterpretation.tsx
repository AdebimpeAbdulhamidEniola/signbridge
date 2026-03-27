export default function FutureInterpretation() {
  return (
    <section className="px-8 py-20 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            The Future of Interpretation
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Multi-Speaker Detection
                </h3>
                <p className="text-gray-600">
                  Seamlessly switch between multiple speakers in a single audio file with distinct avatars.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Persistent Archives
                </h3>
                <p className="text-gray-600">
                  Save and share your translations across devices with cloud-synced accessibility.
                </p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gray-100 rounded-2xl p-8 relative">
              <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                LIVE TRANSLATION
              </div>
              <div className="space-y-4">
                <div className="w-24 h-24 mx-auto">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="45" fill="#e5e7eb" />
                    <path d="M30 40 Q50 25 70 40 Q50 55 30 40" fill="#10b981" opacity="0.8">
                      <animate attributeName="d" 
                        values="M30 40 Q50 25 70 40 Q50 55 30 40;
                                M30 45 Q50 30 70 45 Q50 60 30 45;
                                M30 40 Q50 25 70 40 Q50 55 30 40"
                        dur="2s" 
                        repeatCount="indefinite" />
                    </path>
                    <circle cx="50" cy="50" r="8" fill="#10b981">
                      <animate attributeName="r" 
                        values="8;10;8" 
                        dur="2s" 
                        repeatCount="indefinite" />
                    </circle>
                    <path d="M35 60 L40 65 L50 55" stroke="#10b981" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <animate attributeName="opacity" 
                        values="0;1;1;0" 
                        dur="2s" 
                        repeatCount="indefinite" />
                    </path>
                  </svg>
                </div>
                <div className="text-center">
                  <div className="text-lg font-medium text-gray-900">
                    Real-time interpretation in progress
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
