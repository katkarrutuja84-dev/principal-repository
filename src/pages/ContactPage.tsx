import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { OFFICIAL_INCUBATION_URL } from '../data/portfolioData';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div>
      {/* Page Banner */}
      <section className="border-b border-[#D4B062]/15 bg-[#050C1B] text-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4B062]">
            Contact
          </p>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-[clamp(2.4rem,4.5vw,3.75rem)] font-semibold leading-[1.08]">
            Open for strategic dialogue, advisory, and collaboration.
          </h1>
        </div>
      </section>

      {/* Form & Direct Details */}
      <section className="bg-[#FAF9F6] text-[#0B172E]">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left column: Context */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#937028]">
                Direct Inquiries
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#071226]">
                Begin a conversation.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#3B465C]">
                For speaking invitations, innovation mentorship, institutional
                collaborations, or executive correspondence, share your note
                using the inquiry form.
              </p>

              <div className="mt-10 space-y-6 border-t border-[#0B172E]/12 pt-8 text-sm">
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#647087]">
                    Location
                  </p>
                  <p className="mt-1 font-medium text-[#071226]">
                    Pune, Maharashtra, India
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#647087]">
                    Typical Inquiries
                  </p>
                  <p className="mt-1 text-[#3B465C]">
                    Leadership Forums · Advisory · Incubation Mentorship
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#647087]">
                    Web Creator Partner
                  </p>
                  <a
                    href={OFFICIAL_INCUBATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 border-b border-[#937028]/50 font-medium text-[#7A5B1A] transition-colors hover:border-[#071226] hover:text-[#071226]"
                  >
                    <span>DYPCOEI Incubation Centre</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right column: Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-sm border border-[#0B172E]/12 bg-white p-7 sm:p-10">
                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2
                      className="mx-auto h-10 w-10 text-[#937028]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 font-display text-3xl font-semibold text-[#071226]">
                      Thank you for reaching out.
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#424D63]">
                      Your message has been drafted and recorded for review.
                      Please note this demo portfolio submits locally in your
                      browser session.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-7 cursor-pointer rounded-sm border border-[#071226] px-6 py-2.5 text-sm font-medium text-[#071226] transition-colors hover:bg-[#071226] hover:text-[#FAF9F6]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold tracking-[0.08em] text-[#3B465C]"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="mt-2 w-full rounded-sm border border-[#0B172E]/20 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#071226] placeholder:text-[#7D879B] focus:border-[#937028] focus:outline-none focus:ring-2 focus:ring-[#937028]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold tracking-[0.08em] text-[#3B465C]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@organization.com"
                          className="mt-2 w-full rounded-sm border border-[#0B172E]/20 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#071226] placeholder:text-[#7D879B] focus:border-[#937028] focus:outline-none focus:ring-2 focus:ring-[#937028]/25"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold tracking-[0.08em] text-[#3B465C]"
                      >
                        Subject (Optional)
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Speaking, advisory, or collaboration"
                        className="mt-2 w-full rounded-sm border border-[#0B172E]/20 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#071226] placeholder:text-[#7D879B] focus:border-[#937028] focus:outline-none focus:ring-2 focus:ring-[#937028]/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold tracking-[0.08em] text-[#3B465C]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a brief overview of your inquiry..."
                        className="mt-2 w-full resize-y rounded-sm border border-[#0B172E]/20 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#071226] placeholder:text-[#7D879B] focus:border-[#937028] focus:outline-none focus:ring-2 focus:ring-[#937028]/25"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-sm font-medium text-[#991B1B]">
                        {error}
                      </p>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[#071226] px-7 py-3 text-sm font-semibold text-[#F5F2EB] transition-colors hover:bg-[#112445] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#937028] focus-visible:ring-offset-2"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
