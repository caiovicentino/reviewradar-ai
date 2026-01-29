import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              🎯
            </div>
            <span className="font-bold text-xl">ReviewRadar AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/handler/sign-in" className="text-gray-400 hover:text-white transition">
              Sign In
            </Link>
            <Link href="/handler/sign-up" className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg transition">
              Get Started Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-block px-4 py-1 bg-indigo-500/20 text-indigo-400 rounded-full text-sm mb-6">
          ✨ AI-Powered Review Management
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Turn Every Review Into<br />a Growth Opportunity
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
          Monitor reviews across platforms, generate personalized AI responses in seconds, 
          and protect your reputation—all from one dashboard.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/handler/sign-up" className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition">
            Start Free Trial →
          </Link>
          <Link href="#features" className="border border-gray-700 hover:border-gray-500 px-8 py-3 rounded-lg text-lg transition">
            See Features
          </Link>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Everything You Need</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Multi-Platform Monitoring</h3>
            <p className="text-gray-400">Track reviews from Google, Yelp, Facebook, and more in one unified dashboard.</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <div className="text-3xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">AI Response Generator</h3>
            <p className="text-gray-400">Generate personalized, professional responses to reviews in seconds with AI.</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <div className="text-3xl mb-4">📈</div>
            <h3 className="text-xl font-semibold mb-2">Sentiment Analysis</h3>
            <p className="text-gray-400">Understand customer feelings with real-time sentiment tracking and insights.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500">
          <p>© 2026 ReviewRadar AI. Built by Caio Vicentino.</p>
        </div>
      </footer>
    </div>
  )
}
