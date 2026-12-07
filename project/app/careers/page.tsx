import Link from 'next/link'
import { Check } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FeatureCard } from '@/components/careers/feature-card'
import { JobCard } from '@/components/careers/job-card'
import { ChecklistCard } from '@/components/careers/checklist-card'
import { TimelineStep } from '@/components/careers/timeline-step'

export const metadata = {
  title: 'Careers | Omkar Electricals',
  description: 'Explore careers, apprenticeships and internships at Omkar Electricals, a government-licensed electrical contractor serving Maharashtra since 2001.',
}

const jobListings = [
  {
    title: 'Senior Electrician',
    department: 'Technical',
    location: 'Kolhapur, Maharashtra',
    experience: '5+ years',
    type: 'Full-Time' as const,
    description: 'Lead electrical installations and maintenance projects with expertise in residential and commercial systems.',
  },
  {
    title: 'Apprentice Electrician',
    department: 'Training',
    location: 'Multiple Locations',
    experience: 'Fresher',
    type: 'Internship' as const,
    description: 'Learn electrical trade under expert supervision while gaining hands-on experience.',
  },
]

const benefitCategories = {
  professional: [
    'Competitive salary packages',
    'Health and life insurance',
    'Professional development programs',
    'Certification reimbursement',
  ],
  workLife: [
    'Flexible working hours',
    'Work-life balance initiatives',
    'Paid time off (PTO)',
    'Holiday bonuses',
  ],
  growth: [
    'Career advancement opportunities',
    'Mentorship programs',
    'Skills training workshops',
    'Leadership development',
  ],
  culture: [
    'Inclusive work environment',
    'Team building activities',
    'Recognition programs',
    'Community involvement opportunities',
  ],
}

const applicantCategories = [
  {
    title: 'Fresh Graduates',
    description: 'Start your career with structured training and mentorship programs.',
  },
  {
    title: 'Experienced Professionals',
    description: 'Bring your expertise to challenging projects and lead teams.',
  },
  {
    title: 'Career Changers',
    description: 'Transition into the electrical industry with our support programs.',
  },
  {
    title: 'Apprentices',
    description: 'Learn the trade through hands-on experience and expert guidance.',
  },
  {
    title: 'Technical Specialists',
    description: 'Specialize in areas like renewable energy, automation, or IoT systems.',
  },
  {
    title: 'Management Professionals',
    description: 'Lead teams and projects with strategic vision and expertise.',
  },
  {
    title: 'Safety Professionals',
    description: 'Ensure workplace safety and compliance standards are met.',
  },
  {
    title: 'Administrative Staff',
    description: 'Support operations and client relationships from the office.',
  },
]

const timelineSteps = [
  {
    number: 1,
    title: 'Application Submission through WhatsApp',
    description: 'Submit your application with your resume and cover letter through our WhatsApp.',
  },
  {
    number: 2,
    title: 'Interview',
    description: 'Our senior professionals reviews your application and conducts an initial face-to-face interview.',
  },
  {
    number: 3,
    title: 'Technical Assessment',
    description: 'Qualified candidates participate in technical assessment or skills evaluation.',
  },
  {
    number: 4,
    title: 'Final Interview & Offer',
    description: 'Meet with senior management and owner for final discussion and receive offer letter.',
  },
]

const apprenticeshipPoints = [
  'Comprehensive training curriculum',
  'Hands-on project experience',
  'Mentorship from senior electricians',
  'Certification upon completion',
  'Competitive stipend during training',
]

const employmentTypes = [
  {
    title: 'Permanent Positions',
    description: 'Full-time roles with benefits and growth opportunities.',
  },
  {
    title: 'Contract Positions',
    description: 'Flexible work arrangements for project-based assignments.',
  },
  {
    title: 'Internship Programs',
    description: 'Gain experience and develop professional skills with mentorship.',
  },
]

export default function CareersPage() {
  return (
    <>
      <Header />
      <main>
        <section
          className="service-detail-hero"
          style={{ backgroundImage: 'linear-gradient(90deg, rgb(18 19 35 / 78%), rgb(18 19 35 / 36%)), url("/contractor-working.jpeg")' }}
        >
          <div className="mx-auto flex min-h-[310px] max-w-7xl flex-col items-start justify-center px-5 py-14 text-white md:px-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-white/80">Careers · Omkar Electricals</p>
            <h1 className="max-w-4xl text-3xl font-medium leading-tight md:text-[44px]">Build Your Career With Us</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-white/90 md:text-lg">
              Join Omkar Electricals Co. and become part of a team that&apos;s revolutionizing the electrical industry with innovation, safety, and excellence.
            </p>
            <Link href="#positions" className="corporate-button corporate-button-green mt-6 inline-flex !text-base !font-normal !normal-case">
              Explore Positions
            </Link>
          </div>
        </section>

        <section className="bg-white px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green text-2xl !font-semibold md:text-3xl">Why Join Omkar Electricals?</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <FeatureCard
                iconUrl="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2817%29-33ymOF5D95zDS0nmEGZr6DaecoBSJw.png"
                title="Growth Opportunities"
                description="Advance your career with continuous learning and development programs tailored to your goals."
              />
              <FeatureCard
                iconUrl="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2818%29-1eyxgQ34kZz6R9d32U3zL2xWbW1dee.png"
                title="Team Culture"
                description="Work with experienced professionals in a supportive and inclusive environment."
              />
              <FeatureCard
                iconUrl="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bee432169c33d337aed781e831396087-removebg-preview-IvbP4sdF6jHbXLEQ7jL9edVFu4cTgX.png"
                title="Excellence"
                description="Be part of a company committed to quality, innovation, and customer satisfaction."
              />
            </div>
          </div>
        </section>

        <section className="bg-[#f8f8f8] px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green text-2xl !font-semibold md:text-3xl">Opportunities For Everyone</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {applicantCategories.map((category) => (
                <article key={category.title} className="corporate-card p-6">
                  <h3
                    className="section-title-green text-lg !font-semibold leading-6"
                    style={{ color: 'lab(7.78673 1.82345 -15.0537)' }}
                  >
                    {category.title}
                  </h3>
                  <p className="mt-3 text-base leading-6 text-slate-600">{category.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="positions" className="scroll-mt-6 bg-white px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green text-2xl !font-semibold md:text-3xl">Open Positions</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {jobListings.map((job) => (
                <JobCard key={job.title} {...job} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f8f8f8] px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green text-2xl !font-semibold md:text-3xl">What We Offer</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <ChecklistCard title="Professional Benefits" items={benefitCategories.professional} />
              <ChecklistCard title="Work-Life Balance" items={benefitCategories.workLife} />
              <ChecklistCard title="Growth & Development" items={benefitCategories.growth} />
              <ChecklistCard title="Company Culture" items={benefitCategories.culture} />
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green text-2xl !font-semibold md:text-3xl">Application Process</h2>
            <div className="mt-10 max-w-3xl">
              {timelineSteps.map((step, index) => (
                <TimelineStep
                  key={step.number}
                  number={step.number}
                  title={step.title}
                  description={step.description}
                  isLast={index === timelineSteps.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f8f8f8] px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-14">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2839%29-QTG6rGrBroLRHygpGgwuRSC4uNiVud.png"
              alt="Apprenticeship Program"
              className="h-auto w-full max-w-lg justify-self-center object-contain"
            />
            <div>
              <h2 className="section-title-green text-2xl !font-semibold md:text-3xl">Apprenticeship Program</h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                Our structured apprenticeship program is designed to teach you the electrical trade from the ground up. Learn from industry experts while earning and gaining practical experience along with professional experience letter with Govt. stamp.
              </p>
              <ul className="mt-6 space-y-3">
                {apprenticeshipPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base leading-6 text-slate-700">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#76aa3d]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link href="#positions" className="corporate-button corporate-button-green mt-8 inline-flex !text-base !font-medium !normal-case">
                Apply for Apprenticeship
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-14">
            <div className="order-2 md:order-1">
              <h2 className="section-title-green text-2xl !font-semibold md:text-3xl">Employment Opportunities</h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                Whether you&apos;re looking for permanent or temporary positions, we have opportunities across various departments and skill levels. Our team is committed to finding the right fit for your career goals.
              </p>
              <div className="mt-8 space-y-4">
                {employmentTypes.map((type) => (
                  <article key={type.title} className="corporate-card p-6">
                    <h3 className="section-title-green text-lg !font-semibold leading-6">{type.title}</h3>
                    <p className="mt-2 text-base leading-6 text-slate-600">{type.description}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2838%29-yQBbysAdtr0Q5Abej3gkKNZRpTBIEE.png"
                alt="Illustration of employment opportunities"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </section>

        <section className="bg-[#333741] px-5 py-14 text-white md:px-10 md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">Ready to Start Your Journey?</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 md:text-base">
                Submit your application today and join a team of dedicated professionals building the future of electrical solutions.
              </p>
            </div>
            <Link href="#positions" className="corporate-button corporate-button-green w-fit !text-base !font-medium !normal-case">
              Browse Open Positions
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
