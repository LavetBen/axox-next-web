import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy for Velo',
  description:
    'Privacy Policy for the Velo mobile application developed by Axox Technologies (axoxtech.co.zw).',
};

export default function VeloPrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen font-cerebri text-charcoal selection:bg-electric-blue/15">
      {/* Header Section */}
      <section className="pt-32 pb-12 sm:pt-36 sm:pb-16 bg-[#101828] text-white border-b border-white/10">
        <div className="section-container max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white mb-4 leading-[1.15]">
            Privacy Policy for Velo
          </h1>
          <p className="text-sm sm:text-base text-white/70 font-light">
            Effective Date: December 17, 2026
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="section-container max-w-4xl mx-auto">
          <div className="space-y-10 text-[15px] sm:text-base text-gray-700 font-light leading-relaxed">
            <p className="text-base sm:text-lg text-charcoal font-light leading-relaxed border-b border-gray-100 pb-8">
              Thank you for using Velo (&ldquo;the App&rdquo;), developed by{' '}
              <Link
                href="/"
                className="text-electric-blue hover:underline font-normal"
              >
                Axox Technologies (axoxtech.co.zw)
              </Link>{' '}
              (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). This
              Privacy Policy explains how we handle your information when you
              use our mobile application.
            </p>

            {/* 1. Information You Provide */}
            <div>
              <h2 className="text-xl sm:text-2xl font-medium text-charcoal tracking-tight mb-4">
                1. Information You Provide
              </h2>
              <p className="mb-4">
                When you use Velo, you may enter the following information to
                manage your vehicles and compliance reminders:
              </p>
              <ul className="space-y-3 pl-5 list-disc marker:text-electric-blue">
                <li>
                  <span className="font-medium text-charcoal">
                    Profile Information:
                  </span>{' '}
                  Your name, and optionally your email address and phone number.
                </li>
                <li>
                  <span className="font-medium text-charcoal">
                    Vehicle Information:
                  </span>{' '}
                  Vehicle make, model, year, registration number, chassis/VIN
                  number, odometer mileage, fuel type, and transmission.
                </li>
                <li>
                  <span className="font-medium text-charcoal">
                    Reminders &amp; Schedules:
                  </span>{' '}
                  Compliance, insurance, finance, and maintenance due dates,
                  mileage thresholds, estimated costs, and notes.
                </li>
                <li>
                  <span className="font-medium text-charcoal">Documents:</span>{' '}
                  Document titles, reference numbers, issue dates, and expiry
                  dates.
                </li>
              </ul>
            </div>

            {/* 2. How Your Data Is Stored */}
            <div>
              <h2 className="text-xl sm:text-2xl font-medium text-charcoal tracking-tight mb-4">
                2. How Your Data Is Stored
              </h2>
              <p className="mb-4">
                All personal, vehicle, reminder, notification, and document data
                you enter in Velo is stored locally on your device using an
                on-device SQLite database (<code className="text-charcoal bg-[#F8F8F9] px-1.5 py-0.5 rounded-sm border border-gray-200 text-sm">carz.db</code>).
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-electric-blue">
                <li>
                  We do not collect, transmit, or store your personal or vehicle
                  data on external servers.
                </li>
                <li>
                  We do not sell, rent, or share your personal information with
                  third parties.
                </li>
              </ul>
            </div>

            {/* 3. Permissions We Use */}
            <div>
              <h2 className="text-xl sm:text-2xl font-medium text-charcoal tracking-tight mb-4">
                3. Permissions We Use
              </h2>
              <ul className="space-y-3 pl-5 list-disc marker:text-electric-blue">
                <li>
                  <span className="font-medium text-charcoal">
                    Notifications:
                  </span>{' '}
                  With your permission, Velo uses your device&apos;s local
                  notification system to alert you about upcoming or overdue
                  vehicle compliance, insurance, finance, and servicing
                  reminders. You can disable notifications at any time in your
                  device settings.
                </li>
              </ul>
            </div>

            {/* 4. Third-Party Services */}
            <div>
              <h2 className="text-xl sm:text-2xl font-medium text-charcoal tracking-tight mb-4">
                4. Third-Party Services
              </h2>
              <ul className="space-y-3 pl-5 list-disc marker:text-electric-blue">
                <li>
                  <span className="font-medium text-charcoal">
                    Brand Logos (Motomarks):
                  </span>{' '}
                  When your device is connected to the internet, Velo may
                  request vehicle brand badge images from Motomarks (
                  <a
                    href="https://motomarks.io"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-electric-blue hover:underline"
                  >
                    motomarks.io
                  </a>
                  ) based solely on the vehicle make (e.g., Toyota, Honda). No
                  personal or vehicle registration data is sent in these
                  requests.
                </li>
                <li>
                  <span className="font-medium text-charcoal">
                    No Advertising or Analytics:
                  </span>{' '}
                  Velo does not display third-party advertisements and does not
                  use third-party advertising trackers.
                </li>
              </ul>
            </div>

            {/* 5. Data Retention & Deletion */}
            <div>
              <h2 className="text-xl sm:text-2xl font-medium text-charcoal tracking-tight mb-4">
                5. Data Retention &amp; Deletion
              </h2>
              <p className="mb-4">
                Because your data is stored locally on your device:
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-electric-blue">
                <li>
                  You can edit or delete any vehicle, reminder, or document at
                  any time inside the App.
                </li>
                <li>
                  You can permanently erase all stored data at any time using{' '}
                  <span className="font-medium text-charcoal">
                    Profile &gt; Reset Data
                  </span>
                  , or by uninstalling the App.
                </li>
              </ul>
            </div>

            {/* 6. Children's Privacy */}
            <div>
              <h2 className="text-xl sm:text-2xl font-medium text-charcoal tracking-tight mb-4">
                6. Children&apos;s Privacy
              </h2>
              <p>
                Velo is intended for vehicle owners and drivers and is not
                directed at children under the age of 13. We do not knowingly
                collect personal information from children.
              </p>
            </div>

            {/* 7. Changes to This Privacy Policy */}
            <div>
              <h2 className="text-xl sm:text-2xl font-medium text-charcoal tracking-tight mb-4">
                7. Changes to This Privacy Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. Any changes
                will be posted on this page with an updated effective date.
              </p>
            </div>

            {/* 8. Contact Us */}
            <div className="p-6 sm:p-8 rounded-xl bg-[#F8F8F9] border border-gray-200">
              <h2 className="text-xl sm:text-2xl font-medium text-charcoal tracking-tight mb-3">
                8. Contact Us
              </h2>
              <p className="mb-4">
                If you have any questions or concerns about this Privacy Policy,
                please contact us at:
              </p>
              <div className="space-y-1.5 text-sm sm:text-base">
                <p>
                  <span className="font-medium text-charcoal">Email:</span>{' '}
                  <a
                    href="mailto:lavetmbewe475@gmail.com"
                    className="text-electric-blue hover:underline"
                  >
                    lavetmbewe475@gmail.com
                  </a>
                </p>
                <p>
                  <span className="font-medium text-charcoal">Developer:</span>{' '}
                  <a
                    href="https://axoxtech.co.zw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-electric-blue hover:underline"
                  >
                    axoxtech.co.zw
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
