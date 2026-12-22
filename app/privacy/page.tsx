import Navbar from "@/components/layout/navbar";
import Footer from "@/components/sections/footer";

import Container from "@/components/ui/container";
import Section from "@/components/ui/section";

import Heading from "@/components/typography/heading";
import Text from "@/components/typography/text";

export default function PrivacyPage() {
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
              Privacy Policy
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
                1. Introduction
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Relocate+ ("we", "our", or "us") is committed to protecting
                your privacy. This Privacy Policy explains how we collect,
                use and protect your information when you use the
                Relocate+ mobile application and our website.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                2. Information We Collect
              </h2>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                Account Information
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                When you create an account, we collect your email address. If you sign in with Apple or Google, we also receive the name and email address that service shares with us. We use this to sign you in and to let you access your data on other devices.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                Relocation Profile
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                During onboarding we ask for your name (optional), the country you live in, your destination, your passport country, your move date, who is moving with you, your work situation, your housing plans, what you have already arranged, and your main concern and priority. We use this to build your personalized relocation roadmap and to improve the app.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                Documents and Photos
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                If you use the document vault, we store the files and photos you upload, such as passport scans, visas and contracts, together with their name and status. Uploading is optional.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                Family Members and Pets
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                If you add family members, we store their name, relationship to you, age group, passport country and which of their documents are ready. If you add pets, we store their name, type, breed and requirements. Please only add other people if they are happy for you to do so.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                Budget, Appointments and Progress
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                We store the amounts you enter in the moving budget, the appointments you add, your completed tasks, your document status, your readiness score and your notification history in the app.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                AI Assistant
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                To answer your questions, the AI assistant uses the messages and photos you send it and information from your account: your name, your relocation profile, your roadmap and deadlines, the names and status of your documents, upcoming appointments, the family members and pets you added, and your budget totals. The files in your document vault are not sent to the AI. Your chats are saved on your phone, not on our servers. We do keep a count of the questions you ask, to apply the usage limits.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                Purchases
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                We receive information about your subscriptions and one-time purchases, such as the product, price, dates and status, and any creator code you used. Payments are processed entirely by Apple or Google. We never receive or store your payment card details.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                App Usage Data
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                We record how the app is used: the screens you open, important buttons you tap, your onboarding answers (not your name), purchase steps, your app version and device type, and an approximate location (country or region) based on your IP address. This is linked to an account ID or a random app ID. We use it to see what works and what to improve.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                Feedback and Support
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                We store the feedback you send in the app, the reason you give if you cancel, and any emails you send us.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                Roadmap Emails
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                If you choose &quot;Email me my roadmap&quot; without creating an account, we store your email address, and your name, route, move date, first tasks, readiness score and time zone if available. We send you 5 emails over about 2 weeks and then one a month. These emails also tell you about Relocate+ Pro. They stop when you unsubscribe, with the link in every email, or when you create an account with the same email address.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                What Stays on Your Phone
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                When you add deadlines to your phone calendar, we do not collect anything from that calendar. If you lock your document vault with Face ID or a fingerprint, your phone does the check and we never receive that data.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                3. How We Use Your Information
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                We use your information to:
              </p>

              <ul className="mt-6 list-disc space-y-3 pl-6 text-slate-600">
                <li>Create and maintain your account.</li>
                <li>Generate your personalized relocation roadmap.</li>
                <li>Store your documents and track your relocation progress.</li>
                <li>Provide AI-powered relocation guidance.</li>
                <li>Manage subscriptions, one-time purchases and premium access.</li>
                <li>Understand how the app is used and improve it.</li>
                <li>Send account-related emails and the roadmap emails you ask for.</li>
                <li>Answer your questions and feedback.</li>
              </ul>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                Our Legal Grounds
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                If European privacy law (GDPR) applies to you, we rely on these grounds:
              </p>

              <ul className="mt-6 list-disc space-y-3 pl-6 text-slate-600">
                <li>Contract: to provide your account, roadmap, documents, AI assistant and purchases.</li>
                <li>Legitimate interest: to understand how the app is used, improve it, keep it secure and handle feedback. You can object to this at any time.</li>
                <li>Consent: for the roadmap emails you ask for and for Google Ads cookies on our website. You can withdraw it at any time.</li>
                <li>Legal obligation: to keep records we are required to keep, for example for tax.</li>
              </ul>

              <p className="mt-6 leading-8 text-slate-600">
                We do not sell your personal information and we do not show ads in the app.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                4. Third-Party Services
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                These companies process data for us so that Relocate+ can work. Some of them process data outside the European Union, including in the United States.
              </p>

              <div className="mt-8 space-y-8">

                <div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    Supabase
                  </h3>

                  <p className="mt-3 leading-8 text-slate-600">
                    Database, file storage and sign-in. Your account, relocation profile, uploaded documents and everything else you save in the app are stored with Supabase.
                  </p>

                </div>

                <div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    RevenueCat
                  </h3>

                  <p className="mt-3 leading-8 text-slate-600">
                    Manages purchases. It receives your account ID, your purchase information, basic device information and the country linked to your IP address, so we can check whether you have access to Relocate+ Pro.
                  </p>

                </div>

                <div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    PostHog
                  </h3>

                  <p className="mt-3 leading-8 text-slate-600">
                    Product analytics in the app. It receives the app usage data described above. We use its servers in the European Union.
                  </p>

                </div>

                <div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    Anthropic
                  </h3>

                  <p className="mt-3 leading-8 text-slate-600">
                    Provides the AI assistant through Claude. It receives the messages, photos and account information described above, only when you use the assistant. Anthropic generally deletes this data within 30 days, unless it must keep it longer by law or to enforce its usage policy.
                  </p>

                </div>

                <div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    Resend
                  </h3>

                  <p className="mt-3 leading-8 text-slate-600">
                    Sends the roadmap emails. It receives your email address and the content of the email.
                  </p>

                </div>

                <div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    Apple and Google
                  </h3>

                  <p className="mt-3 leading-8 text-slate-600">
                    Process your payments and, if you choose it, sign you in with your Apple or Google account.
                  </p>

                </div>

                <div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    Vercel Web Analytics (website only)
                  </h3>

                  <p className="mt-3 leading-8 text-slate-600">
                    Our website (relocate-plus.com) uses Vercel Web
                    Analytics to count page views. It doesn&apos;t use
                    cookies and collects only anonymous, aggregated data
                    such as the page visited, the referring site, country,
                    browser and device type. It can&apos;t identify you
                    personally.
                  </p>

                </div>

                <div id="cookies">

                  <h3 className="text-xl font-semibold text-slate-900">
                    Google Ads (website only)
                  </h3>

                  <p className="mt-3 leading-8 text-slate-600">
                    We advertise on Google Search. Our website uses the
                    Google Ads tag to see whether someone who clicked one of
                    our ads went on to tap a download button for the App
                    Store or Google Play. Google Ads cookies are only set
                    after you click &quot;Accept&quot; in the cookie banner.
                    If you don&apos;t accept, the tag sends Google only
                    limited signals without cookies, such as that a page was
                    visited or a download button was tapped, and these are
                    not linked to you. You can change your choice at any time
                    with &quot;Cookie settings&quot; at the bottom of every
                    page. Google processes this data under its own privacy
                    policy at policies.google.com/privacy.
                  </p>

                </div>

              </div>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                Links You Share
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                If you share your progress from the app, we create a web page with your name, your route and your progress. Anyone who has the link can see it.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                5. Data Storage and Security
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Your information is stored securely using Supabase.
                Appropriate technical and organizational safeguards are
                implemented to protect your personal information against
                unauthorized access, alteration, disclosure or
                destruction.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                6. Data Retention
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                We retain your account data while your account remains
                active. You can delete your account in the app at any time, under
                Profile. The steps are on our{" "}
                <a href="/delete-account" className="font-semibold text-brand underline">
                  account deletion page
                </a>
                .
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                To have other data removed, such as usage data, purchase
                records or the email address you left for roadmap emails,
                email us at info@relocate-plus.com. We will delete it unless
                we are legally required to keep it. Apple and Google keep
                their own records of your purchases.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                7. Your Rights
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Depending on your location, you may have the right to:
              </p>

              <ul className="mt-6 list-disc space-y-3 pl-6 text-slate-600">

                <li>Access your personal information.</li>
                <li>Correct inaccurate information.</li>
                <li>Request deletion of your data.</li>
                <li>Object to processing.</li>
                <li>Request restriction of processing.</li>
                <li>Request data portability.</li>

              </ul>

              <p className="mt-6 leading-8 text-slate-600">
                If you are located within the European Union, your
                personal information is processed in accordance with the
                General Data Protection Regulation (GDPR).
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                To use any of these rights, email info@relocate-plus.com. You
                can also file a complaint with the data protection authority
                in your country.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                8. Children's Privacy
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Relocate+ is not intended for children under the age of
                13, and children may not create an account. Parents and
                guardians can add their children as family members to plan a
                move. They decide which details to add and can remove them in
                the app at any time.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                9. Changes to this Privacy Policy
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                We may update this Privacy Policy from time to time.
                Continued use of Relocate+ after changes have been
                published constitutes acceptance of the updated policy.
              </p>

            </section>

            <section>

              <h2 className="text-2xl font-bold text-slate-900">
                10. Contact Us
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                If you have questions regarding this Privacy Policy or
                how your information is handled, please contact us at:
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