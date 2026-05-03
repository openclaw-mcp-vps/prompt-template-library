export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#21262d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-lg tracking-tight">PromptVault</span>
        <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] text-sm font-semibold px-4 py-2 rounded-md hover:bg-[#79b8ff] transition-colors">Get Started</a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <span className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">For AI-first teams</span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
          Version-controlled prompt templates<br className="hidden sm:block" /> for your entire team
        </h1>
        <p className="text-[#8b949e] text-lg max-w-2xl mx-auto mb-10">
          Stop losing your best prompts in Slack threads and Notion docs. PromptVault gives your team Git-like versioning, instant sharing, and usage analytics for every AI prompt you write.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-md hover:bg-[#79b8ff] transition-colors text-base">Start for $15/mo</a>
          <a href="#faq" className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-3 rounded-md hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors text-base">Learn more</a>
        </div>

        {/* Feature pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {["Git-like versioning", "Team collaboration", "Template sharing", "Usage analytics", "API access", "Rollback anytime"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#21262d] text-[#8b949e] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple, flat pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-bold text-xl">Team Plan</span>
            <span className="bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-2 py-1 rounded">POPULAR</span>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-extrabold text-white">$15</span>
            <span className="text-[#8b949e] ml-1">/month</span>
          </div>
          <ul className="space-y-3 mb-8">
            {[
              "Unlimited prompt templates",
              "Full version history",
              "Up to 10 team members",
              "Usage analytics dashboard",
              "REST API access",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-[#c9d1d9] text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a href={checkoutUrl} className="block w-full text-center bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-md hover:bg-[#79b8ff] transition-colors">Get started now</a>
          <p className="text-[#8b949e] text-xs text-center mt-3">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently asked questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-6">
            <h3 className="text-white font-semibold mb-2">How does versioning work?</h3>
            <p className="text-[#8b949e] text-sm">Every time you save a prompt, PromptVault creates a new version with a diff view. You can compare versions side-by-side and roll back to any previous version with one click — just like Git for your prompts.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-6">
            <h3 className="text-white font-semibold mb-2">Can I share templates with my team?</h3>
            <p className="text-[#8b949e] text-sm">Yes. You can share individual templates or entire collections with teammates. Set permissions per template — view only, comment, or full edit access. Templates can also be published to your team library for everyone to discover.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-6">
            <h3 className="text-white font-semibold mb-2">What LLMs and tools does it integrate with?</h3>
            <p className="text-[#8b949e] text-sm">PromptVault is model-agnostic. Use our REST API to fetch and inject templates into any LLM workflow — OpenAI, Anthropic, Mistral, or your own fine-tuned models. We also offer a browser extension for quick access.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] px-6 py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} PromptVault. Built for AI-first teams.</p>
      </footer>
    </main>
  );
}
