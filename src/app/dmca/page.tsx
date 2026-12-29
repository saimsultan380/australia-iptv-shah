import { LegalPage } from "@/components/LegalPage";
import { getWhatsAppUrl, SUPPORT_PHONE } from "@/lib/legal";
import { legalMetadata } from "@/lib/seo";

const path = "/dmca/";
export const metadata = legalMetadata(path);

export default function DmcaPolicyPage() {
  return (
    <LegalPage
      path={path}
      title="DMCA Policy"
      intro="Australia IPTV respects intellectual property rights and responds promptly to valid copyright notifications. This page explains our independence from third-party broadcasters and how rights holders can submit a copyright notice."
    >
      <section>
        <h2>Broadcaster independence &amp; trademarks</h2>
        <p>
          Australia IPTV operates independently and is not affiliated with,
          sponsored by, or endorsed by any television network, sporting league,
          broadcaster, or media owner referenced on this site. Any channel,
          broadcaster, or product names mentioned remain the trademarks and
          property of their respective owners.
        </p>
      </section>

      <section>
        <h2>Third-party streams &amp; lawful use</h2>
        <p>
          Our platform facilitates access to internet-delivered media streams
          sourced from third-party providers. Subscribers and visitors are
          responsible for verifying that their access and use of any stream
          complies with applicable copyright and broadcasting laws in Australia
          and their local jurisdiction. We encourage responsible, lawful viewing
          at all times.
        </p>
      </section>

      <section>
        <h2>Submitting a copyright or DMCA notice</h2>
        <p>
          If you are a copyright owner or authorised agent and believe that
          material accessible through Australia IPTV infringes your rights,
          please contact us via WhatsApp at{" "}
          <a
            href={getWhatsAppUrl("Hi, I have a copyright or DMCA notice for Australia IPTV.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            {SUPPORT_PHONE}
          </a>{" "}
          with the following details:
        </p>
        <p>
          1. Your full name, organisation, and contact email or phone number.
          2. Identification of the copyrighted work claimed to be infringed. 3.
          The specific URL, channel reference, or location of the material you
          wish reviewed. 4. A statement that you have a good-faith belief the
          disputed use is not authorised by the rights holder or the law, and
          that the information in your notice is accurate.
        </p>
      </section>
    </LegalPage>
  );
}
