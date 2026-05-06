export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#30363d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-xl tracking-tight">CodeType</span>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="bg-[#58a6ff] text-[#0d1117] font-semibold px-4 py-2 rounded-md text-sm hover:bg-[#79b8ff] transition-colors"
        >
          Get Started
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-xs text-[#58a6ff] mb-6 font-mono">
          TypeLit × GitHub
        </div>
        <h1 className="text-5xl font-extrabold text-white leading-tight mb-6">
          Type real code.<br />
          <span className="text-[#58a6ff]">Ship faster.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Practice typing by retyping actual source code from React, the Linux kernel, famous algorithms, and more. Track your WPM, accuracy, and climb the leaderboard.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-md text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start Typing — $5/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-3 rounded-md text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>

        {/* Fake terminal preview */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left max-w-3xl mx-auto font-mono text-sm">
          <div className="flex gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
          </div>
          <div className="space-y-1">
            <p><span className="text-[#8b949e]">// react/packages/react/src/React.js</span></p>
            <p><span className="text-[#ff7b72]">import</span> <span className="text-[#c9d1d9]">&#123;createElement&#125;</span> <span className="text-[#ff7b72]">from</span> <span className="text-[#a5d6ff]">'./ReactElement'</span><span className="text-[#c9d1d9]">;</span></p>
            <p><span className="text-[#ff7b72]">import</span> <span className="text-[#c9d1d9]">&#123;createRef&#125;</span> <span className="text-[#ff7b72]">from</span> <span className="text-[#a5d6ff]">'./ReactCreateRef'</span><span className="text-[#c9d1d9]">;</span></p>
            <p className="mt-2"><span className="text-[#8b949e]">WPM: </span><span className="text-[#58a6ff] font-bold">87</span><span className="text-[#8b949e]">  Accuracy: </span><span className="text-[#3fb950] font-bold">98.2%</span><span className="animate-pulse text-[#58a6ff]">|</span></p>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#30363d] bg-[#161b22] py-12">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            ["50+", "Code Repos"],
            ["10+", "Languages"],
            ["Real-time", "WPM Tracking"],
            ["Leaderboard", "Challenges"]
          ].map(([val, label]) => (
            <div key={label}>
              <p className="text-2xl font-bold text-[#58a6ff]">{val}</p>
              <p className="text-sm text-[#8b949e] mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="inline-block bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-3 py-1 rounded-full mb-4">MOST POPULAR</div>
          <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
          <div className="flex items-end justify-center gap-1 mb-6">
            <span className="text-5xl font-extrabold text-white">$5</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Access to 50+ real code repositories",
              "10+ programming languages",
              "Real-time WPM & accuracy tracking",
              "Difficulty levels: beginner to expert",
              "Global leaderboard & challenges",
              "Progress history & stats dashboard"
            ].map(f => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#3fb950] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-md hover:bg-[#79b8ff] transition-colors text-center"
          >
            Get Pro Access
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-12">FAQ</h2>
        <div className="space-y-6">
          {[
            [
              "What code repositories are available?",
              "We include snippets from React, Vue, Linux kernel, CPython, famous algorithm implementations, and more. New repos are added monthly based on community requests."
            ],
            [
              "How is this different from TypeLit or Monkeytype?",
              "CodeType is built specifically for developers. Instead of prose or random words, you type real, syntactically correct code — building muscle memory for the patterns you actually use at work."
            ],
            [
              "Can I cancel anytime?",
              "Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period."
            ]
          ].map(([q, a]) => (
            <div key={q as string} className="border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] py-8 text-center text-xs text-[#8b949e]">
        <p>© {new Date().getFullYear()} CodeType. Built for developers who type.</p>
      </footer>
    </main>
  );
}
