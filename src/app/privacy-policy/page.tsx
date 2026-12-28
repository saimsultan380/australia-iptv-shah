import { LegalPage } from "@/components/LegalPage";
import { legalMetadata } from "@/lib/seo";

const path = "/privacy-policy/";
export const metadata = legalMetadata(path);

export default function PrivacyPolicyPage() {
  return (
    <LegalPage path={path} title="Privacy Policy" intro="This policy covers personal information you provide when you contact Australia IPTV or request a trial, subscription or support.">
      <section>
        <h2>Information you provide</h2>
        <p>
          When you contact us, you may provide your name, email address and the contents of your
          enquiry. For orders or technical support, you may also provide an order reference and
          details about your device, player or connection. Please send only the information needed
          to help with your request.
        </p>
      </section>
      <section>
        <h2>How information is used</h2>
        <p>
          This information is used to respond to enquiries, arrange trials and subscriptions,
          resolve service and billing issues, and keep records where required. Information may be
          shared where necessary with providers involved in processing an order or handling a support
          request, or where disclosure is required by law.
        </p>
      </section>
      <section>
        <h2>Third-party services</h2>
        <p>
          If you choose a third-party IPTV player, payment service or messaging platform, that
          provider handles information you give it under its own privacy policy. Check its policy
          before submitting personal or payment information.
        </p>
      </section>
      <section>
        <h2>Access, corrections and privacy complaints</h2>
        <p>
          Email us to ask what personal information we hold about you, request a correction or
          complain about how your information was handled. Describe your request and include a way
          for us to reply. We may need to confirm your identity before giving access to account
          information.
        </p>
        <p>
          If your complaint remains unresolved, the{" "}
          <a href="https://www.oaic.gov.au/privacy/privacy-complaints">
            Office of the Australian Information Commissioner
          </a>{" "}explains who can make an external privacy complaint and how to do so.
        </p>
      </section>
    </LegalPage>
  );
}
