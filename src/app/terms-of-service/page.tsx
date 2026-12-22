import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Service',
  description: `Terms of Service for ${siteConfig.name}`,
  path: '/terms-of-service',
})

export default function TermsOfService() {
  return (
    <main id="main-content" className="pt-[130px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          {/* Effective Date */}
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <em>Effective Date: 12-22-2026</em>
          </p>

          {/* Main Title */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            {siteConfig.name} Terms of Service
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">&nbsp;</p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">&nbsp;</p>

          {/* Empty spacing removed — use margin if needed */}

          {/* Introduction */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            Introduction
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            These Terms of Service (“Terms”) cover your use of this website, provided by{' '}
            {siteConfig.name} (“we,” “us,” or “our”). {siteConfig.name} is an information technology
            consulting business. By using this website, you agree to these Terms. If you do not
            agree to them, please do not use the website.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            This website is provided through the free website program run by{' '}
            <a
              href={siteConfig.supportedBy.url}
              className="text-[#0062cc] underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig.supportedBy.name}
            </a>
            . {siteConfig.supportedBy.name} supplies the hosting and infrastructure;{' '}
            {siteConfig.name} remains responsible for this site&apos;s content and for these Terms.{' '}
            {siteConfig.supportedBy.name}&apos;s own terms govern its separate services and are not
            incorporated into these Terms. How this arrangement affects your personal data is set
            out in our Privacy Policy.
          </p>

          {/* Consulting work */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            Consulting Work
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            This website describes the consulting we offer. It is not an offer or a contract for any
            particular work. Using the website or asking for an appointment does not make you a
            client. The scope, price and payment terms of any work are set out in a separate written
            agreement between you and {siteConfig.name}, and that agreement governs the work.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            The information on this website is general. It is not advice about your own systems or
            business, and results differ from one business to another.
          </p>

          {/* Use of the website */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            Use of the Website
          </h1>

          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            Prohibited Activities
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            You agree not to use this website for any unlawful purpose or in any way that could
            harm, disable, overburden, or impair the website. Prohibited activities include, but are
            not limited to:
          </p>
          <ul className="list-inside ml-[1.5em] space-y-[4px]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Engaging in any activity that violates any applicable law or regulation.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Transmitting any harmful or malicious code, viruses, or malware.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Interfering with or disrupting the integrity or performance of this website.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Collecting or storing personal data about other users without their consent.
            </li>
          </ul>

          {/* Intellectual Property */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            Intellectual Property
          </h1>

          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">Ownership</h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            All content, trademarks, logos, and other intellectual property included in this website
            are the property of {siteConfig.name} or its licensors. You agree not to use, reproduce,
            distribute, or create derivative works based on our intellectual property without our
            express written consent.
          </p>

          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            What You Send Us
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            What you send us stays yours. We use it to answer you and to prepare for work you ask us
            about.
          </p>

          {/* Privacy */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">Privacy</h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Your privacy is important to us. Please review our Privacy Policy, which describes how
            we collect, use, and disclose information about you.
          </p>

          {/* Third-Party Links */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            Third-Party Links
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            This website contains links to third-party websites or services that are not owned or
            controlled by {siteConfig.name}, such as our review page and business scan tool. We are
            not responsible for the content, privacy policies, or practices of any third-party
            websites or services. You acknowledge and agree that {siteConfig.name} shall not be
            liable for any damages or loss caused by or in connection with your use of any
            third-party websites or services.
          </p>

          {/* Disclaimer of Warranties */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            Disclaimer of Warranties
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            This website is provided on an “as is” and “as available” basis. To the extent the law
            allows, {siteConfig.name} makes no warranties, express or implied, about the website,
            including implied warranties of merchantability, fitness for a particular purpose, and
            non-infringement. Any warranty for consulting work is in the written agreement for that
            work.
          </p>

          {/* Limitation of Liability */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            Limitation of Liability
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            To the fullest extent permitted by law, {siteConfig.name} shall not be liable for any
            indirect, incidental, special, consequential, or punitive damages, or any loss of
            profits or revenues, whether incurred directly or indirectly, or any loss of data, use,
            goodwill, or other intangible losses, resulting from:
          </p>
          <ul className="list-inside ml-[1.5em] space-y-[4px]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Your use of or inability to use this website.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Any unauthorized access to or use of our servers and/or any personal information
              stored therein.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Any interruption or cessation of transmission to or from this website.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Any bugs, viruses, trojan horses, or the like that may be transmitted to or through
              this website by any third party.
            </li>
          </ul>

          {/* Indemnification */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            Indemnification
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            You agree to indemnify, defend, and hold harmless {siteConfig.name}, its officers,
            directors, employees, and agents, from and against any and all claims, liabilities,
            damages, losses, and expenses, including reasonable attorneys’ fees, arising out of or
            in any way connected with your access to or use of this website, or your violation of
            these Terms.
          </p>

          {/* Governing Law */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            Governing Law
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            These Terms shall be governed by and construed in accordance with the laws of the United
            States and the State of Arizona, without regard to its conflict of law principles.
          </p>

          {/* Changes to Terms */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            Changes to Terms
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We reserve the right to modify these Terms at any time. If we make changes, we will
            provide notice by updating the date at the top of these Terms and posting the modified
            Terms on our website. Your continued use of this website after the effective date of the
            modified Terms will constitute your acceptance of the changes.
          </p>

          {/* Termination */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            Termination
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We may terminate or suspend your access to this website, without prior notice or
            liability, for any reason, including, without limitation, if you breach these Terms.
            Upon termination, your right to use this website will immediately cease.
          </p>

          {/* Contact Us */}
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">Contact Us</h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            If you have any questions about these Terms, please contact us at:
          </p>
          <ContactDetails />
        </div>
      </div>
    </main>
  )
}
