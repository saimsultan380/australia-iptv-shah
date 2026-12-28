import { LegalPage } from "@/components/LegalPage";
import { legalMetadata } from "@/lib/seo";

const path = "/refund-policy/";
export const metadata = legalMetadata(path);

export default function RefundPolicyPage() {
  return (
    <LegalPage path={path} title="Refund Policy" intro="Contact us if a subscription did not activate, you were charged incorrectly, or you are experiencing a service problem.">
      <section>
        <h2>How to request help</h2>
        <p>
          Email support with your order reference, purchase date, account email address and a brief
          description of the issue. If a payment appears more than once, include the transaction
          references if available. Do not send passwords or full card details.
        </p>
      </section>
      <section>
        <h2>Problems with the service</h2>
        <p>
          If a problem can be fixed and is minor under the Australian Consumer Law, the supplier
          generally has the opportunity to fix it within a reasonable time. If there is a major
          problem, you may be entitled to cancel the service and receive a refund for the affected
          portion, or keep the service and seek compensation for its reduced value.
        </p>
        <p>
          Your statutory rights apply regardless of this policy. See the{" "}
          <a href="https://www.accc.gov.au/consumers/problem-with-a-product-or-service-you-bought/repair-replace-refund-cancel">
            ACCC guide to refunds and other remedies
          </a>{" "}for details.
        </p>
      </section>
      <section>
        <h2>Change of mind</h2>
        <p>
          Australian consumer guarantees generally do not require a refund when a customer simply
          changes their mind. Any separate change-of-mind offer stated when you purchase still
          applies according to its terms.
        </p>
      </section>
    </LegalPage>
  );
}
