import Link from "next/link"
import { Eye, ArrowRight, Zap, Shield, BarChart3 } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-linear-to-br from-purple-500 to-cyan-500 rounded-lg">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">BlinkDetect</span>
          </div>
          <Link
            href="/detect"
            className="px-6 py-2 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Launch Demo
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-slate-800 border border-slate-700 rounded-full">
            <span className="text-sm font-medium text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-cyan-400">
              ✨ Advanced Computer Vision
            </span>
          </div>

          <h1 className="text-6xl sm:text-7xl font-bold mb-6 tracking-tight leading-tight">
            Real-Time{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-cyan-400">
              Eye Blink Detection
            </span>
          </h1>

          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Precision eye tracking powered by advanced neural networks. Monitor blink patterns in real-time with our
            cutting-edge detection system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/detect"
              className="group px-8 py-4 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start Detection <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl font-semibold transition-all duration-300">
              View Documentation
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mb-16">
            <div className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl backdrop-blur-sm">
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-cyan-400">
                99.2%
              </div>
              <p className="text-slate-400 text-sm mt-2">Accuracy Rate</p>
            </div>
            <div className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl backdrop-blur-sm">
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-cyan-400">
                &lt;50ms
              </div>
              <p className="text-slate-400 text-sm mt-2">Processing Latency</p>
            </div>
            <div className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl backdrop-blur-sm">
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-cyan-400">
                24/7
              </div>
              <p className="text-slate-400 text-sm mt-2">Real-Time Monitoring</p>
            </div>
          </div>
        </div>

        {/* Featured Section Preview */}
        <div className="max-w-4xl mx-auto mt-20">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-r from-purple-600/20 to-cyan-600/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Demo Features</h3>
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 bg-slate-900 rounded-lg border border-slate-700">
                  <Zap className="w-5 h-5 text-purple-400" />
                  <span className="text-sm font-medium">Real-Time Tracking</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-slate-900 rounded-lg border border-slate-700">
                  <BarChart3 className="w-5 h-5 text-cyan-400" />
                  <span className="text-sm font-medium">Live Analytics</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-slate-900 rounded-lg border border-slate-700">
                  <Shield className="w-5 h-5 text-pink-400" />
                  <span className="text-sm font-medium">Secure & Private</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-32 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-slate-500 text-sm">
          <p>Built with Next.js • Powered by Advanced ML • © 2025 BlinkDetect</p>
        </div>
      </footer>
    </div>
  )
}
