import { guideProfile } from "@/data/guide-profile";

const faqWhatsAppMessage =
  "Assalam-o-Alaikum Muhammad Subhan bhai, maine sawalat parhe hain — mera aik sawal hai.";

export function getFaqMentorWhatsAppHref() {
  return `https://wa.me/${guideProfile.whatsappE164}?text=${encodeURIComponent(faqWhatsAppMessage)}`;
}

export function LandingFaqThanksNote({
  variant = "top-ten",
}: {
  variant?: "top-ten" | "all";
}) {
  const whatsappHref = getFaqMentorWhatsAppHref();

  return (
    <div className="panel-surface mx-auto w-full max-w-2xl rounded-2xl border px-6 py-7 text-center sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-[var(--accent-bright)]">
        Shukriya
      </p>
      <p className="mt-3 text-base leading-relaxed text-white">
        {variant === "top-ten" ? (
          <>
            Aap ne sabr se in sawalat ko parha — waqai appreciate karta hoon. Aisi seriousness se
            hi behtar decisions lete hain.
          </>
        ) : (
          <>
            Aap ne tamam sawalat parh liye — shukriya ke aap ne itna waqt aur sabr dikhaya.
          </>
        )}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
        In ke ilawa agar koi sawal ho to{" "}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--accent-bright)] underline-offset-2 hover:underline"
        >
          WhatsApp par apne mentor {guideProfile.name}
        </a>{" "}
        se pooch lein.
      </p>
    </div>
  );
}