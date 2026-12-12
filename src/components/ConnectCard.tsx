import { profile } from "@/data/profile";

export function ConnectCard() {
  const githubLink =
    profile.socialLinks.find((s) => s.name === "GitHub")?.href ||
    "https://github.com/naufalfarr";
  const linkedinLink =
    profile.socialLinks.find((s) => s.name === "LinkedIn")?.href ||
    "https://www.linkedin.com/in/naufalfarr/";

  return (
    <div className="rounded-md bg-paper-2 border border-rule p-8 sm:p-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl text-ink mb-2">
            Get in touch
          </h2>
          <p className="text-sm sm:text-base text-ink-2 leading-[1.65]">
            Have a systems question, an IAM problem, or a project worth discussing?
            Send a note.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-md border border-signal bg-signal text-signal-ink text-sm font-medium hover:bg-signal-2 hover:border-signal-2 transition-colors whitespace-nowrap"
          >
            Send email
          </a>

          <a
            href={linkedinLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-md border border-rule-2 bg-transparent text-ink text-sm font-medium hover:border-ink hover:bg-paper-3 transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>

          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-md border border-rule-2 bg-transparent text-ink text-sm font-medium hover:border-ink hover:bg-paper-3 transition-colors whitespace-nowrap"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
