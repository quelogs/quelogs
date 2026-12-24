import ScrollReveal from '@/components/partial/ScrollReveal'

const STEPS = [
  {
    title: 'Find the urgent problem',
    description: 'We start with what costs people time or opportunity today.',
  },
  {
    title: 'Build the smallest system',
    description: 'We make what the job needs and leave the rest out.',
  },
  {
    title: 'Improve with real use',
    description: 'We listen to users and fix what gets in their way.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="bg-brand-wash py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 id="how-it-works-title" className="text-3xl font-semibold tracking-[-0.04em] text-brand-ink sm:text-4xl">
            How Quelogs works
          </h2>
          <p className="mt-4 text-base leading-7 text-brand-body">
            First we find the pain point. Then we build only what helps—and improve it with real use.
          </p>
        </div>

        <ScrollReveal className="mt-10">
          <ol className="grid divide-y divide-brand-line border-y border-brand-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {STEPS.map(({ title, description }, index) => (
              <li key={title} className="group py-6 md:px-6 md:py-7 md:first:pl-0 md:last:pr-0">
                <span className="inline-block text-xs font-bold tracking-[0.12em] text-brand-accent motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-brand-ink">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-brand-body">{description}</p>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  )
}
