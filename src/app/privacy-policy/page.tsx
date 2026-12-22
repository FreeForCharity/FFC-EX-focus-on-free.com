import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, siteUrl } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'
import SupportingOrgDisclosure from '@/components/policy/SupportingOrgDisclosure'
import ContactEmail from '@/components/policy/ContactEmail'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name}`,
  path: '/privacy-policy',
})

const p = 'text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]'
const li = 'text-[14px] text-[#666] leading-[24px] font-[500]'

export default function PrivacyPolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Privacy Policy</strong>
          </h1>
          <p className={p}>
            <em>Effective Date: 12-22-2026</em>
          </p>

          {/* Section 1 */}
          <ol className="list-decimal list-inside pb-[1em]">
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Introduction</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            At {siteConfig.name}, accessible from{' '}
            {/*
              siteUrl(), not siteConfig.url -- see ContactDetails: the origin
              alone drops the GitHub Pages base path and links off this site.
            */}
            <a href={siteUrl('/')} className="text-[#0062cc] underline">
              {siteUrl('/')}
            </a>
            , we collect as little as we can. This policy says what this website collects, what we
            use it for, and what you can ask us to do about it.
          </p>

          {/* Section 2 */}
          <ol className="list-decimal list-inside pb-[1em]" start={2}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Who We Are, and How This Site Is Provided</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            {siteConfig.name} is an information technology consulting business. It is responsible
            for this website and for the personal data described in this policy.
          </p>
          <ContactDetails />
          <div className="pt-[14px]">
            <SupportingOrgDisclosure analyticsEnabled={false} />
          </div>

          {/* Section 3 */}
          <ol className="list-decimal list-inside pb-[1em]" start={3}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Information We Collect</strong>
              </h2>
            </li>
          </ol>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Appointment form:</strong> The form asks for your name, email address, phone
              number and areas of interest. It does not send anything by itself. It opens your own
              email app with a message to us, and we receive those details only if you send that
              message.
            </li>
            <li className={li}>
              <strong>Email:</strong> If you write to us, we receive your address and whatever you
              put in the message.
            </li>
            <li className={li}>
              <strong>Cookies:</strong> This site sets one cookie, which remembers your answer to
              the cookie notice.
            </li>
            <li className={li}>
              <strong>Search:</strong> The site search runs in your browser. We do not receive what
              you search for.
            </li>
          </ul>
          <p className={p}>
            This website has no comments, user accounts, file uploads or online payments. It loads
            no analytics or advertising tags.
          </p>
          <p className={p}>
            See our{' '}
            <Link href="/cookie-policy" className="text-[#0062cc] underline">
              Cookie Policy
            </Link>{' '}
            for details of the cookie.
          </p>

          {/* Section 4 */}
          <ol className="list-decimal list-inside pb-[1em]" start={4}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Services From Other Companies</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            Some parts of this website come from other companies, and their own privacy policies
            apply to them:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Reviews:</strong> The reviews box on the home page is loaded from Synup. When
              that page opens, your browser connects to Synup, which receives your IP address and
              browser details and may set its own cookies.
            </li>
            <li className={li}>
              <strong>Business scan:</strong> The links to scan.focus-on-free.com open a separate
              scan tool. What you type there goes to that tool.
            </li>
          </ul>

          {/* Section 5 */}
          <ol className="list-decimal list-inside pb-[1em]" start={5}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How We Use Your Information</strong>
              </h2>
            </li>
          </ol>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>To answer you and to set up an appointment.</li>
            <li className={li}>To prepare for and carry out consulting work you ask us for.</li>
            <li className={li}>To meet our legal obligations.</li>
          </ul>
          <p className={p}>
            We do not use it for advertising, and we do not add you to a mailing list because you
            contacted us.
          </p>

          {/* Section 6 */}
          <ol className="list-decimal list-inside pb-[1em]" start={6}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Who We Share Your Data With</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            We do not sell, trade or rent your personal information. We share it only with:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Service providers:</strong> Companies that help us run the business, such as
              our email provider, and only for that purpose.
            </li>
            <li className={li}>
              <strong>Authorities:</strong> Where the law requires it.
            </li>
          </ul>

          {/* Section 7 */}
          <ol className="list-decimal list-inside pb-[1em]" start={7}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How Long We Keep It</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            We keep emails and appointment requests for as long as we need them to answer you, to do
            work you asked for, or to meet a legal duty. You can ask us to delete them sooner.
          </p>

          {/* Section 8 */}
          <ol className="list-decimal list-inside pb-[1em]" start={8}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Your Rights Over Your Data</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>Wherever you live, you can ask us to:</p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>Give you a copy of the personal information we hold about you.</li>
            <li className={li}>Correct it if it is wrong or incomplete.</li>
            <li className={li}>Delete it, unless the law requires us to keep it.</li>
            <li className={li}>Stop using it, or limit how we use it.</li>
          </ul>
          <p className={p}>
            Write to <ContactEmail className="text-[#0062cc] underline" />. We may ask you to
            confirm who you are before we act, and we will not treat you differently for asking.
          </p>
          <p className={p}>
            Some places, including California, the European Union and the United Kingdom, give you
            further legal rights, which we will respect where they apply to you. In the European
            Union and the United Kingdom you can also complain to your data protection authority.
          </p>
          <p className={p}>
            We do not sell personal information or share it for cross-context behavioral
            advertising, so there is no sale to opt out of.
          </p>

          {/* Section 9 */}
          <ol className="list-decimal list-inside pb-[1em]" start={9}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Security</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            This website is served over an encrypted connection. No method of sending or storing
            information is completely secure, so please do not send passwords or other sensitive
            details by email.
          </p>

          {/* Section 10 */}
          <ol className="list-decimal list-inside pb-[1em]" start={10}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Third-Party Links</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            This website links to sites we do not run. We are not responsible for their content or
            privacy practices, and we encourage you to read their policies.
          </p>

          {/* Section 11 */}
          <ol className="list-decimal list-inside pb-[1em]" start={11}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Children’s Privacy</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            This website is for businesses. It is not meant for children under 13, and we do not
            knowingly collect their personal information. If you believe a child has sent us
            information, please contact us and we will delete it.
          </p>

          {/* Section 12 */}
          <ol className="list-decimal list-inside pb-[1em]" start={12}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Changes to This Privacy Policy</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            If we change this policy, we will post the new version on this page with a new effective
            date.
          </p>

          {/* Section 13 */}
          <ol className="list-decimal list-inside pb-[1em]" start={13}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Contact Us</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>If you have any questions about this policy, please contact us:</p>
          <ContactDetails />
        </div>
      </div>
    </main>
  )
}
