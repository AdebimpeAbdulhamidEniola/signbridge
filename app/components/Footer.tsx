export default function Footer() {
  return (
    <footer className="px-8 py-12 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
        <div className="text-2xl font-bold mb-4 md:mb-0">
          SignBridge
        </div>
        
        <nav className="flex space-x-8 mb-4 md:mb-0">
          <a href="#" className="hover:text-gray-300 transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-gray-300 transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-gray-300 transition-colors">
            Accessibility
          </a>
          <a href="#" className="hover:text-gray-300 transition-colors">
            Contact
          </a>
        </nav>
        
        <div className="text-gray-400 text-sm">
          © 2026 SignBridge. The Human Connection.
        </div>
      </div>
    </footer>
  );
}
