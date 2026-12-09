const Services = () => {
  const services = [
    {
      title: 'Web Development',
      icon: '🌐',
      description: 'Build responsive, accessible websites and web applications with clean, maintainable code.',
    },
    {
      title: 'CI/CD Automations',
      icon: '⚙️',
      description: 'Automate builds, testing, and deployments to ship reliable updates quickly and consistently.',
    },
    {
      title: 'Technical Support',
      icon: '🛠️',
      description: 'Diagnose issues, maintain systems, and keep websites and applications running smoothly.',
    },
    {
      title: 'Code Review',
      icon: '🔍',
      description: 'Improve code quality, identify risks, and apply practical recommendations to strengthen projects.',
    },
  ]

  const stats = [
    { value: '15+', label: 'Minor projects on Web and Automation' },
    { value: '30+', label: 'Students mentored' },
    { value: '10+', label: 'Automation projects deployed' },
  ]

  return (
    <section id='services' className='relative overflow-hidden bg-[#100d18] px-4 py-20 sm:px-6 lg:px-8'>
      <div className='mx-auto flex max-w-7xl flex-col gap-12'>
        <div className='max-w-3xl'>
          <div className='inline-flex rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-violet-300'>
            Services
          </div>
          <h2 className='mt-6 font-serif text-3xl text-slate-100 sm:text-4xl'>
            I help turn ideas into reliable digital experiences.
          </h2>
          <p className='mt-4 text-lg leading-8 text-slate-400'>
            I’m your web design partner and CI/CD helper, supporting deployment, maintenance, and smooth product growth with practical solutions.
          </p>
        </div>

        <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
          {services.map((service) => (
            <div
              key={service.title}
              className='group rounded-2xl border border-violet-400/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10'
            >
              <div className='flex items-center justify-between'>
                <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-2xl text-violet-300'>
                  {service.icon}
                </div>
                <span className='text-xl text-slate-500 transition group-hover:text-violet-400'>→</span>
              </div>
              <h3 className='mt-5 text-lg font-semibold text-slate-100'>{service.title}</h3>
              <p className='mt-2 text-sm leading-7 text-slate-400'>
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className='grid gap-4 md:grid-cols-3'>
          {stats.map((stat) => (
            <div key={stat.label} className='rounded-2xl border border-violet-400/10 bg-[#171322] p-6'>
              <p className='text-3xl font-semibold text-violet-400'>{stat.value}</p>
              <p className='mt-2 text-sm leading-7 text-slate-400'>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services