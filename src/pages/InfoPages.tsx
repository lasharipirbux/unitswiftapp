import React, { useState, useRef, useEffect } from 'react';
import { Mail, Copy, Check } from 'lucide-react';
import { CONVERTERS } from '../data/converters';

interface InfoPageProps {
  navigate: (to: string) => void;
}

const InfoBreadcrumb: React.FC<{ label: string; href: string; navigate: (to: string) => void }> = ({
  label,
  href,
  navigate,
}) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#1F2A44] dark:text-slate-300"
    >
      <a
        href="/"
        onClick={(e) => handleLink(e, '/')}
        className="text-[#2D3E63] dark:text-slate-300 hover:text-[#1F2A44] dark:hover:text-[#F2C94C] hover:underline underline-offset-4 transition-colors"
      >
        Home
      </a>
      <span aria-hidden="true" className="text-[#1F2A44]/50 dark:text-slate-400">
        &gt;
      </span>
      <a
        href={href}
        aria-current="page"
        onClick={(e) => handleLink(e, href)}
        className="font-semibold text-[#1F2A44] dark:text-white hover:underline underline-offset-4 transition-colors"
      >
        {label}
      </a>
    </nav>
  );
};

export const AboutPage: React.FC<InfoPageProps> = ({ navigate }) => {
  return (
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <InfoBreadcrumb label="About" href="/about" navigate={navigate} />

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2A44] dark:text-white">
          About UnitSwift
        </h1>
      </header>

      <div className="rounded-2xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/15 dark:border-white/15 overflow-hidden">
        <div className="h-2 bg-[#F2C94C] measuring-tape-ticks" aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-4 text-base text-[#1F2A44]/85 dark:text-slate-200 leading-relaxed">
          <p>
            UnitSwift is a free, fast online measurement platform offering {CONVERTERS.length} dedicated converters across weight, length, temperature, volume, speed, area, digital data, pressure, time, and regional South Asian units, plus a Bulk CSV &amp; PDF batch converter. Built by Naseeb, every calculator runs directly in your browser with zero sign-up, zero popups, and zero tracking of personal inputs.
          </p>
          <p>
            International metric, imperial, and US customary conversion factors on UnitSwift are verified against NIST (National Institute of Standards and Technology) and BIPM/SI definitions—for example, 1 international inch equals exactly 2.54 cm, 1 foot equals 0.3048 meters, and 1 pound equals 0.45359237 kilograms.
          </p>
          <p>
            Pakistani land and commodity calculators follow established revenue and trade standards: 1 standard revenue marla equals 272.25 square feet (20 marla per kanal = 5,445 sq ft), 1 square gaz equals 9 square feet, 1 tola equals 11.6638 grams (12 masha / 96 ratti), and 1 metric maund equals 40 kilograms (40 metric seer). Because private housing societies occasionally use 225 or 250 sq ft marla conventions, every regional converter notes local variations clearly.
          </p>
        </div>
      </div>
    </div>
  );
};

const CONTACT_EMAIL = 'unitswift.help@gmail.com';

export const ContactPage: React.FC<InfoPageProps> = ({ navigate }) => {
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = CONTACT_EMAIL;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      } catch {
        // Ignore fallback copy errors
      }
    }

    setEmailCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setEmailCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  };

  return (
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <InfoBreadcrumb label="Contact" href="/contact" navigate={navigate} />

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2A44] dark:text-white">
          Contact
        </h1>
      </header>

      <div className="rounded-2xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/15 dark:border-white/15 overflow-hidden">
        <div className="h-2 bg-[#F2C94C] measuring-tape-ticks" aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-4 text-base text-[#1F2A44]/85 dark:text-slate-200 leading-relaxed">
          <p>
            Found a wrong conversion factor, spotted a typo in a formula or reference table, or want a new unit calculator added to UnitSwift? Write to us directly and include the page URL along with the unit pair or regional standard you would like checked.
          </p>
          <p>
            We regularly review user suggestions for Pakistani housing-society plot sizes, gold bullion weights, engineering pressure or energy units, and Bulk CSV export improvements, and typically respond to feedback within 2–3 business days.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 font-bold text-[#1F2A44] dark:text-[#F2C94C] underline decoration-[#F2C94C] decoration-2 underline-offset-4 hover:opacity-85 transition-opacity"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#F6F8FA] dark:bg-[#0F1626] text-[#1F2A44] dark:text-white border border-[#1F2A44]/15 dark:border-white/15 hover:border-[#1F2A44] dark:hover:border-[#F2C94C] transition-colors cursor-pointer"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-[#F2C94C]" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC<InfoPageProps> = ({ navigate }) => {
  return (
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <InfoBreadcrumb label="Privacy Policy" href="/privacy-policy" navigate={navigate} />

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2A44] dark:text-white">
          Privacy Policy
        </h1>
      </header>

      <div className="rounded-2xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/15 dark:border-white/15 overflow-hidden">
        <div className="h-2 bg-[#F2C94C] measuring-tape-ticks" aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-4 text-base text-[#1F2A44]/85 dark:text-slate-200 leading-relaxed">
          <p>
            UnitSwift respects your privacy and does not collect, store, sell, or share personal information. You can use all {CONVERTERS.length} unit converters, category hubs, and the Bulk CSV &amp; PDF tool freely without creating an account, logging in, or submitting personal details.
          </p>
          <p>
            Every calculation and CSV file conversion runs 100% locally inside your browser on your own device. The numbers, spreadsheets, and text files you paste or load are never transmitted to or stored on UnitSwift servers. Only your optional light/dark theme preference is saved locally in browser storage (`localStorage`) so the interface remembers your display choice.
          </p>
          <p>
            Our hosting infrastructure may process standard, anonymized network logs (such as request timestamps and aggregate page-view counts) strictly for uptime, security, and caching performance. If third-party analytics or advertising services are introduced in the future, this policy will be updated to explain any cookies or measurement technologies used.
          </p>
        </div>
      </div>
    </div>
  );
};

export const TermsPage: React.FC<InfoPageProps> = ({ navigate }) => {
  return (
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <InfoBreadcrumb label="Terms of Service" href="/terms" navigate={navigate} />

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2A44] dark:text-white">
          Terms of Service
        </h1>
      </header>

      <div className="rounded-2xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/15 dark:border-white/15 overflow-hidden">
        <div className="h-2 bg-[#F2C94C] measuring-tape-ticks" aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-4 text-base text-[#1F2A44]/85 dark:text-slate-200 leading-relaxed">
          <p>
            By accessing or using UnitSwift (https://unitswift.org), you agree to use our {CONVERTERS.length} browser-based unit conversion calculators, reference tables, and Bulk CSV export tools solely for lawful personal, educational, real estate, commercial estimation, and general reference purposes at no cost.
          </p>
          <p>
            While every conversion formula is checked against international SI/NIST standards and South Asian revenue or bullion conventions, all calculators and outputs are provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis without warranties of uninterrupted availability. You remain responsible for verifying critical engineering tolerances, medical dosages, legal land deeds, and financial transactions against certified instruments or official authorities.
          </p>
          <p>
            Automated scraping that degrades server stability or republishing UnitSwift&rsquo;s guides as your own standalone site is not permitted. If you notice a calculation issue or have feedback about these terms, reach out via the{' '}
            <a
              href="/contact"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate('/contact');
              }}
              className="font-semibold text-[#1F2A44] dark:text-[#F2C94C] underline decoration-[#F2C94C] decoration-2 underline-offset-4 hover:opacity-80 transition-opacity"
            >
              Contact page
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export const DisclaimerPage: React.FC<InfoPageProps> = ({ navigate }) => {
  return (
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <InfoBreadcrumb label="Disclaimer" href="/disclaimer" navigate={navigate} />

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2A44] dark:text-white">
          Disclaimer
        </h1>
      </header>

      <div className="rounded-2xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/15 dark:border-white/15 overflow-hidden">
        <div className="h-2 bg-[#F2C94C] measuring-tape-ticks" aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-4 text-base text-[#1F2A44]/85 dark:text-slate-200 leading-relaxed">
          <p>
            All {CONVERTERS.length} calculators, conversion tables, worked examples, and formulas on UnitSwift are published strictly for general informational, educational, and everyday reference purposes. Nothing on this website constitutes legal, real estate, medical, engineering, or financial advice.
          </p>
          <p>
            Regional South Asian land and weight units can vary by jurisdiction, housing authority, or historical trade custom. In Pakistan, UnitSwift applies the standard 272.25 sq ft revenue marla (5,445 sq ft per kanal), 9 sq ft square gaz, 11.6638 g tola, and 40 kg metric maund/1 kg metric seer—whereas certain private housing societies use a 225 sq ft or 250 sq ft marla and older historical records use a 0.9331 kg seer or 37.3242 kg maund. Always cross-check legal property deeds (fard/registry), architectural blueprints, precious metal invoices, and dosage measurements against official documentation.
          </p>
          <p>
            UnitSwift makes no express or implied warranties regarding completeness, absolute rounding precision for specialized scientific work, or suitability for any specific transaction, and assumes no liability for losses or disputes arising from reliance on calculator outputs.
          </p>
        </div>
      </div>
    </div>
  );
};
