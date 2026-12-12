import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PolicyHero } from '@/components/privacy-policy/policy-hero'
import { PolicySection } from '@/components/privacy-policy/policy-section'
import { policyIntro, policyLastUpdated, policySections } from '@/components/privacy-policy/policy-content'
import { GoBackButton } from '@/components/privacy-policy/go-back-button'

export const metadata = {
  title: 'Privacy Policy | Omkar Electricals',
  description: 'How Omkar Electricals collects, uses, protects, and discloses your personal information.',
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main>
        <PolicyHero />

        <section className="bg-white px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
              <div>
                <h2 className="text-xl font-semibold text-[#171727] md:text-2xl">Introduction</h2>
                <p className="mt-4 text-justify text-base leading-[1.6] text-slate-600">{policyIntro}</p>
              </div>
              <div className="corporate-card overflow-hidden">
                <img
                  src="/privacy-policy-intro.png"
                  alt="Hands reviewing a Privacy Policy document on a laptop beside a calculator and sticky notes"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-12">
              {policySections.map((section, index) => (
                <PolicySection key={section.title} section={section} number={index + 1} />
              ))}
            </div>

            <p className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <strong className="font-semibold text-[#171727]">Last Updated:</strong> {policyLastUpdated}
            </p>

            <div className="mt-10">
              <GoBackButton />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
