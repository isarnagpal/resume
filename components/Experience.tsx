export function Experience() {
  const experiences = [
    {
      title: 'Software Architect',
      company: 'Rugged Monitoring',
      period: 'Sep 2024 - Present',
      description: 'Leading architectural decisions and system design for enterprise monitoring solutions.',
      current: true,
    },
    {
      title: 'Scrum Master/Team Lead',
      company: 'Rugged Monitoring',
      period: 'Mar 2023 - Sep 2024',
      description: 'Led a team of 10 engineers, improved OTD from 60% to 90%, and implemented agile best practices.',
      current: false,
    },
    {
      title: 'Senior Software Developer',
      company: 'Rugged Monitoring',
      period: 'Apr 2022 - Mar 2023',
      description: 'Designed and implemented high-availability systems with hot-hot redundancy architecture.',
      current: false,
    },
    {
      title: 'Software Developer',
      company: 'Rugged Monitoring',
      period: 'Jan 2021 - Mar 2022',
      description: 'Developed scalable microservices and contributed to distributed system design.',
      current: false,
    },
    {
      title: 'Graduate Engineer Trainee',
      company: 'Qualitrol',
      period: 'Jun 2019 - Dec 2020',
      description: 'Gained foundational experience in software development and engineering practices.',
      current: false,
    },
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
          Professional Experience
        </h2>
        <div className="relative">
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-indigo-200 dark:bg-indigo-900"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="md:w-1/2"></div>
                
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-indigo-600 dark:bg-indigo-400 border-4 border-white dark:border-slate-900 z-10"></div>
                
                <div className="md:w-1/2 ml-8 md:ml-0">
                  <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {exp.title}
                      </h3>
                      {exp.current && (
                        <span className="px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-indigo-600 dark:text-indigo-400 font-semibold mb-2">
                      {exp.company}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {exp.period}
                    </p>
                    <p className="text-slate-700 dark:text-slate-300">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
