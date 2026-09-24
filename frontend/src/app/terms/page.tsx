import Link from "next/link";
import { Scale, FileText, ArrowLeft } from "lucide-react";

export default function TermsPage() {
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
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-xs font-bold mb-4">
          <Scale className="w-3.5 h-3.5" />
          <span>Legal Document</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Terms of{" "}
          <span className="bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Service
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
            title: "1. Acceptance of Terms",
            content: [
              "By accessing or using the CareerSync platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the platform.",
              "CareerSync reserves the right to update these terms at any time. Continued use of the platform after changes are posted constitutes acceptance of the revised terms. We will notify registered users of significant changes via email.",
            ],
          },
          {
            title: "2. Account Registration",
            content: [
              "To access personalized features, you must create an account by providing accurate and complete information including your name, email address, and education level.",
              "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized access.",
              "You must be at least 16 years of age to create an account. By registering, you confirm that you meet this requirement.",
            ],
          },
          {
            title: "3. Platform Services",
            content: [
              "CareerSync provides personalized career assessment, skill gap analysis, learning roadmaps, and career navigation tools designed for students and professionals.",
              "Career compatibility scores and recommendations are based on mathematical models using your self-reported data. These scores represent indicative compatibility assessments and should not be considered as guarantees of career outcomes.",
              "The Career Navigator provides structured guidance based on your profile data. All advice should be considered as supplementary guidance and not a substitute for professional career counseling when needed.",
            ],
          },
          {
            title: "4. User Responsibilities",
            content: [
              "You agree to provide accurate and truthful information in your profile, assessments, and interactions with the platform. Deliberately providing false information may result in inaccurate recommendations.",
              "You agree not to use the platform for any unlawful purpose, to attempt to gain unauthorized access to other accounts, or to interfere with the proper functioning of the platform.",
              "You are responsible for reviewing and verifying any career guidance, learning resources, or recommendations provided by the platform before acting upon them.",
            ],
          },
          {
            title: "5. Intellectual Property",
            content: [
              "All content, designs, logos, trademarks, career taxonomies, matching algorithms, and software on the CareerSync platform are the intellectual property of CareerSync Inc. and are protected by applicable intellectual property laws.",
              "You may not copy, modify, distribute, sell, or lease any part of the platform or its content without prior written authorization from CareerSync.",
              "User-generated content (such as profile information and assessment responses) remains your property. By using the platform, you grant CareerSync a limited license to use this data solely for providing and improving our services.",
            ],
          },
          {
            title: "6. Limitation of Liability",
            content: [
              "CareerSync provides its services on an \"as is\" basis. We do not guarantee specific career outcomes, employment results, or academic achievements based on our recommendations.",
              "To the maximum extent permitted by law, CareerSync shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform.",
              "Our total liability for any claim related to the services shall not exceed the amount you paid to CareerSync in the twelve months preceding the claim, or one hundred dollars, whichever is greater.",
            ],
          },
          {
            title: "7. Account Termination",
            content: [
              "You may terminate your account at any time through your account settings. Upon termination, your personal data will be deleted in accordance with our Privacy Policy.",
              "CareerSync reserves the right to suspend or terminate accounts that violate these terms, engage in fraudulent activity, or misuse platform services.",
            ],
          },
          {
            title: "8. Governing Law",
            content: [
              "These Terms of Service shall be governed by and construed in accordance with the laws of the applicable jurisdiction. Any disputes arising from these terms shall be resolved through good-faith negotiation before pursuing legal action.",
            ],
          },
        ].map((section, idx) => (
          <div key={idx} className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-violet-500" />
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
            Questions about these terms?
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Reach out to our legal and compliance team for clarification.
          </p>
        </div>
        <Link
          href="/feedback"
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
