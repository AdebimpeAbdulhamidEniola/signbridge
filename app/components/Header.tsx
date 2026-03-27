"use client";

import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();

  return (
    <header className="flex items-center justify-between px-8 py-6 bg-white">
      <div className="flex items-center space-x-3">
        <Image
          src="/logo.png"
          alt="SignBridge Logo"
          width={40}
          height={40}
          className="rounded-lg"
        />
        <div className="text-2xl font-bold text-gray-900">
          SignBridge
        </div>
      </div>
      
      <nav className="flex items-center space-x-8">
        <a href="/how-it-works" className="text-gray-700 hover:text-gray-900 transition-colors">
          How It Works
        </a>
        <button 
          onClick={() => router.push('/translate')}
          className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors flex items-center gap-2"
        >
          Translate
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
        <div className="flex items-center space-x-2 text-gray-600">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm">Info</span>
        </div>
      </nav>
    </header>
  );
}
