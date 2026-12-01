import { Mail } from 'lucide-react';

const CONTACT_EMAIL = 'neontype001@gmail.com';

const CATEGORIES = [
  {
    title: 'General Inquiries',
    description: 'Questions about NEONTYPE or how the platform works.',
  },
  {
    title: 'Report a Bug',
    description: 'Experiencing an issue while playing? Let us know what happened so we can investigate.',
  },
  {
    title: 'Feature Suggestions',
    description: 'Have an idea for a new game mode or improvement? We would love to hear it.',
  },
  {
    title: 'Privacy & Other Concerns',
    description: 'For questions regarding privacy, personal information, or website policies.',
  },
];

export function ContactDetails() {
  return (
    <div className="space-y-10 text-base leading-[1.7] text-primary-100/85 sm:text-lg">
      <section>
        <h2 className="mb-4 font-display text-2xl leading-[1.2] text-white sm:text-3xl">We'd Love to Hear From You!</h2>
        <p>
          Have a question, found a bug, or have an idea that could make NEONTYPE better? We are always interested in
          feedback and suggestions from our users.
        </p>
        <p className="mt-4">
          Whether it's a technical issue, a feature request, or simply a suggestion, feel free to reach out.
        </p>
      </section>

      <section>
        <h2 className="mb-6 font-display text-2xl leading-[1.2] text-white sm:text-3xl">How Can We Help?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {CATEGORIES.map((c) => (
            <div
              key={c.title}
              className="rounded-xl border border-primary-500/20 bg-space-900/60 p-5 transition duration-300 hover:border-cyan-300/40"
            >
              <h3 className="mb-2 font-display text-lg leading-[1.2] text-white">{c.title}</h3>
              <p className="text-sm leading-[1.6] text-primary-200/75">{c.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-2xl leading-[1.2] text-white sm:text-3xl">Get in Touch</h2>
        <p className="mb-6 text-primary-200/80">Official Email</p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex max-w-full items-center gap-3 break-all rounded-lg border border-cyan-300/50 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-300 hover:text-space-900 sm:text-base"
        >
          <Mail size={18} className="shrink-0" />
          {CONTACT_EMAIL}
        </a>
        <p className="mt-6">We aim to review messages and respond as soon as reasonably possible.</p>
        <p className="mt-4">Thank you for helping us make NEONTYPE better!</p>
        <p className="mt-6 text-primary-200/70">The NEONTYPE Developer</p>
      </section>
    </div>
  );
}
