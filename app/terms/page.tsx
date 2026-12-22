import Navbar from "@/components/layout/navbar";
import Footer from "@/components/sections/footer";

import Container from "@/components/ui/container";
import Section from "@/components/ui/section";

import Heading from "@/components/typography/heading";
import Text from "@/components/typography/text";

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <Section className="relative overflow-hidden bg-page pt-40">

        <div className="absolute left-1/2 top-[-350px] h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[180px]" />

        <Container>

          <div className="mx-auto max-w-4xl text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand">
              LEGAL
            </p>

            <Heading className="mt-6">
              Terms of Service
            </Heading>

            <Text className="mt-8 text-lg">
              Last updated: December 2026
            </Text>

          </div>

        </Container>

      </Section>

      <Section className="bg-surface">

        <Container>

          <article className="mx-auto max-w-4xl space-y-12">

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                1. Acceptance of Terms
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                By downloading and using Relocate+, you agree to these Terms
                of Service. If you do not agree, please do not use the app.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                2. Description of Service
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Relocate+ provides personalized relocation planning tools,
                including roadmaps, document checklists, AI assistance and
                deadline tracking.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                The app is provided for informational purposes only and does
                not constitute legal, financial or immigration advice.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                3. User Accounts
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                You are responsible for keeping your account credentials
                confidential and for all activity that occurs under your
                account.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                4. Plans and Billing
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Relocate+ Pro is available as an auto-renewing subscription (monthly or every 3 months) or as a one-time Move Pass. Purchases are made through the Apple App Store or Google Play and are charged to your store account when you confirm the purchase.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. You can manage or cancel a subscription at any time in your Apple ID settings (or at appleid.apple.com), or in Google Play under Payments &amp; subscriptions.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                If you have a 6-month or annual subscription, it stays valid and keeps renewing on the same terms until you cancel it.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                The Move Pass is a one-time purchase, not a subscription, and it does not renew. It unlocks Relocate+ Pro for one move (one origin country and one destination country) for 12 months from the date of purchase. Within 14 days of purchase you can change that move once at no cost. After that the pass stays on that move, and planning a different move requires a new Move Pass. Subscribers can change their move at any time.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                5. Free Trial
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                A 7-day free trial is available on subscription plans to new subscribers only. Some creator or offer codes may give a longer trial. If you do not cancel before the trial ends, your subscription begins automatically and payment is charged. The Move Pass has no free trial.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                6. Refunds and Cancellations
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                All purchases are processed by Apple or Google. Refund requests must be submitted through their refund process: for Apple at reportaproblem.apple.com, for Google Play through your Google Play order history.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Cancelling a subscription prevents future renewals but does not provide a refund for the current billing period. If a Move Pass is refunded, the access it gave ends.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                7. Accuracy of Information
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Relocation information provided in Relocate+ is intended for
                general guidance only.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Immigration laws, visa requirements and regulations change
                frequently. Always verify important information with official
                government sources or a qualified immigration specialist.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                8. Limitation of Liability
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Relocate+ and its developers are not liable for decisions made
                based on information provided in the app. Use of the app is at
                your own risk.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                9. Intellectual Property
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                All content, branding, design and software related to
                Relocate+ are protected by intellectual property laws and may
                not be copied, reproduced or distributed without prior written
                permission.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                10. Changes to These Terms
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                We may update these Terms of Service at any time. Continued
                use of Relocate+ after changes have been published constitutes
                acceptance of the updated Terms.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                11. Governing Law
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                These Terms of Service are governed by the laws of the
                Netherlands.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                12. Contact
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                If you have questions regarding these Terms of Service,
                please contact:
              </p>

              <p className="mt-4 text-lg font-semibold text-brand">
                info@relocate-plus.com
              </p>

            </section>

          </article>

        </Container>

      </Section>

      <Footer />
    </>
  );
}