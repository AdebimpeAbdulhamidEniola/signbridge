import Image from 'next/image';

export default function Hero() {
  return (
    <section className="px-8 py-16 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Break the <br />
            <span className="text-green-600">Sound Barrier</span>
          </h1>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            Upload any audio and watch it come alive in sign language. Making communication accessible for everyone through the power of AI and visual rhythm.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="/translate" className="bg-green-600 text-white px-8 py-4 rounded-full hover:bg-green-700 transition-colors flex items-center justify-center gap-2 text-lg font-medium">
              Start Translating
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full hover:border-gray-400 transition-colors text-lg font-medium">
              Learn More
            </button>
          </div>
        </div>
        
        <div className="relative">
          <div className="bg-gray-100 rounded-2xl p-8 relative overflow-hidden">
            <Image
              src="/hero-illustration.png"
              alt="Diverse hands signing"
              width={400}
              height={400}
              className="rounded-xl object-cover w-full h-full"
            />
            <div className="absolute top-4 right-4 bg-white rounded-lg p-3 shadow-lg">
              <div className="text-sm font-medium text-gray-900">Built for Inclusivity</div>
            </div>
            <div className="text-center mt-6">
              <div className="text-lg font-medium text-gray-900">
                Supporting over 5 regional sign languages globally with human-centric accuracy.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
