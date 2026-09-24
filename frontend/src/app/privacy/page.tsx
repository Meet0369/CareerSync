import Link from "next/link";
import { ShieldCheck, FileText, ArrowLeft } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen pt-12 pb-20 px-4 sm:px-6 max-w-4xl mx-auto space-y-10">
      {/* Back Navigation */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Home
      </Link>

      {/* Header */}
      <div className="animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Legal Document</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Privacy{" "}
          <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
            Policy
          </span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          Last Updated: September 2026
        </p>
      </div>

      {/* Content Sections */}
      <div className="glass-card rounded-3xl p-8 sm:p-10 shadow-xl space-y-8">
        {[
          {
            title: "1. Information We Collect",
            content: [
              "When you create an account on CareerSync, we collect personal information including your full name, email address, and education level. This information is necessary to provide you with personalized career guidance and assessment services.",
              "We also collect data you provide during the Career Assessment process, including your skills, interests, work style preferences, and academic background. This information is used exclusively to generate your personalized career compatibility scores and learning roadmaps.",
              "Usage data such as pages visited, features used, and session duration may be collected automatically to improve the platform experience. We do not collect sensitive financial information, government identification numbers, or biometric data.",
            ],
          },
          {
            title: "2. How We Use Your Information",
            content: [
              "Your information is used to generate personalized career match scores, skill gap analyses, and structured learning roadmaps tailored to your profile and goals.",
              "We may use your email address to send important account notifications, assessment results, and platform updates. You may opt out of non-essential communications at any time.",
              "Aggregate, anonymized data may be used for internal analytics to improve our career taxonomy, matching algorithms, and platform usability. Individual profiles are never shared or sold.",
            ],
          },
          {
            title: "3. Data Storage and Security",
            content: [
              "All personal data is stored in encrypted databases with industry-standard security protocols. Access to user data is restricted to authorized personnel only.",
              "We implement TLS encryption for all data transmission between your browser and our servers. Passwords are hashed using bcrypt and are never stored in plaintext.",
              "Regular security audits and vulnerability assessments are conducted to ensure the integrity and confidentiality of your information.",
            ],
          },
          {
            title: "4. Data Sharing and Third Parties",
            content: [
              "CareerSync does not sell, rent, or trade your personal information to third parties for marketing purposes.",
              "We may share anonymized, aggregate statistics with educational institutions or career research organizations to advance career guidance methodology. No individually identifiable data is included in such reports.",
              "In the event of a legal requirement, we may disclose information as required by applicable law, regulation, or legal process.",
            ],
          },
          {
            title: "5. Your Rights and Controls",
            content: [
              "You have the right to access, update, or delete your personal information at any time through your account settings. You can request a full export of your data by contacting our support team.",
              "You may delete your CareerSync account at any time, which will permanently remove all associated personal data from our active databases within 30 days.",
              "If you have questions or concerns about your data privacy, you can reach our data protection team through the Feedback page.",
            ],
          },
          {
            title: "6. Cookies and Tracking",
            content: [
              "CareerSync uses essential cookies to maintain your session and authentication state. These cookies are strictly necessary for the platform to function.",
              "We do not use third-party advertising cookies or cross-site tracking technologies. Your browsing activity on CareerSync is not shared with advertising networks.",
            ],
          },
        ].map((section, idx) => (
          <div key={idx} className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-500" />
              {section.title}
            </h2>
            {section.content.map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        ))}
      </div>

      {/* Contact */}
      <div className="glass-card rounded-2xl p-6 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Questions about your privacy?
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Our data protection team is available to address any concerns.
          </p>
        </div>
        <Link
          href="/feedback"
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
