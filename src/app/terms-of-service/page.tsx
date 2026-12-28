import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { legalMetadata } from "@/lib/seo";

const path = "/terms-of-service/";
export const metadata = legalMetadata(path);

export default function TermsOfServicePage() {
  return (
    <LegalPage path={path} title="Terms of Service" intro="These terms describe how Australia IPTV subscriptions and trials work.">
      <section>
        <h2>Subscriptions and trials</h2>
        <p>
          Review the price, subscription period, included connections and activation details before
          paying. Any renewal arrangement should be disclosed when you agree to your order. A free
          trial gives you a chance to check compatibility and streaming quality before choosing a
          paid plan.
        </p>
      </section>
      <section>
        <h2>Access and compatible devices</h2>
        <p>
          Streaming requires a compatible device, a suitable IPTV player and an internet connection.
          Picture quality and playback can vary with the content, your device and your connection.
          Keep your sign-in details secure and contact support if you suspect unauthorised access to your account.
        </p>
      </section>
      <section>
        <h2>Acceptable use</h2>
        <p>
          Use the service lawfully and within the connection limits of your plan. Do not share
          credentials outside the limits of your plan, interfere with the service or redistribute
          streams. Reselling requires separate agreement under the reseller programme.
        </p>
      </section>
      <section>
        <h2>Service issues and consumer rights</h2>
        <p>
          Contact support if your service is unavailable or materially different from what you
          purchased. Nothing in these terms excludes, restricts or modifies any right or remedy
          that cannot lawfully be excluded under the Australian Consumer Law. See our{" "}
          <Link href="/refund-policy/">Refund Policy</Link> for how to request a remedy.
        </p>
      </section>
    </LegalPage>
  );
}
