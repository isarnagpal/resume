export function Summary() {
  const highlights = [
    '7+ years of experience',
    'Hot-Hot redundancy system',
    'Led team of 10 engineers',
    'Improved OTD from 60% to 90%',
    '2.5x productivity increase through AI',
  ];

  return (
    <section id="summary" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-8 text-center">
          Professional Summary
        </h2>
        <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
            Accomplished Software Architect with over 7 years of experience in designing and implementing 
            high-availability distributed systems. Proven track record in leading engineering teams, 
            architecting scalable solutions, and driving significant improvements in delivery performance 
            and productivity through innovative approaches and AI-enabled engineering practices.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="flex items-start gap-3 p-4 bg-white dark:bg-slate-700 rounded-lg"
              >
                <svg className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-slate-700 dark:text-slate-300 font-medium">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
