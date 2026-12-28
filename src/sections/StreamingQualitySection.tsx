import Image from "next/image";
import { cn } from "@/lib/cn";
import { STREAMING_QUALITY_CONTENT } from "@/lib/siteContent";
import { SectionHeader } from "@/components/SectionHeader";
import { CommonwealthStar } from "@/components/SouthernCross";

export function StreamingQualitySection() {
  return (
    <section id="streaming-quality" className="section-pad bg-navy-50">
      <div className="container-au">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <SectionHeader label="HD, Full HD & 4K" />
              <h2 data-reveal="heading" className="heading-section text-navy">
                Enjoy HD, Full HD &amp; <span className="text-red">4K</span> IPTV
                Streaming in Australia
              </h2>
            </div>

            <p className="copy-lead text-ink-2">{STREAMING_QUALITY_CONTENT.intro}</p>

            <Image
              src="/images/iptv-bandwidth.webp"
              alt="A TV displaying an aerial view of the Great Barrier Reef beside a Wi-Fi router."
              width={1280}
              height={960}
              sizes="(min-width: 640px) 440px, 90vw"
              className="h-auto w-full max-w-[440px]"
            />
          </div>

          {/* Right Column: Verbatim Speed Table + Proportional Bandwidth Bars */}
          <div className="lg:col-span-6 space-y-5">
            <div className="overflow-hidden rounded-frame border border-line bg-white shadow-float">
              <table className="w-full border-collapse text-left">
                <thead className="bg-navy text-white">
                  <tr>
                    {STREAMING_QUALITY_CONTENT.columns.map((col) => (
                      <th
                        key={col}
                        scope="col"
                        className="px-4 sm:px-5 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-wider"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {STREAMING_QUALITY_CONTENT.rows.map((row, idx) => {
                    const is4K = idx === 3;
                    return (
                      <tr
                        key={row.quality}
                        className={cn(
                          is4K ? "bg-red-50/60" : "bg-white"
                        )}
                      >
                        <td className="px-4 sm:px-5 py-4 align-top">
                          <div className="flex items-center gap-2 font-display text-[15.5px] sm:text-[16.5px] font-semibold text-navy">
                            {is4K && <CommonwealthStar size={12} tone="red" />}
                            <span>{row.quality}</span>
                          </div>
                          <div
                            className="mt-2.5 h-2 w-full max-w-[180px] overflow-hidden rounded-full bg-navy-50"
                            aria-hidden="true"
                          >
                            <div
                              style={{ width: `${row.barPercent}%` }}
                              className={cn(
                                "h-full rounded-full",
                                is4K ? "bg-red" : "bg-navy"
                              )}
                            />
                          </div>
                        </td>
                        <td className="px-4 sm:px-5 py-4 align-middle">
                          <span
                            className={cn(
                              "font-display text-[16.5px] sm:text-[19px] font-bold tracking-tight",
                              is4K ? "text-red" : "text-navy"
                            )}
                          >
                            {row.speed}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="rounded-frame border border-line bg-white p-4 sm:p-5 text-[14.5px] leading-relaxed text-ink-2">
              {STREAMING_QUALITY_CONTENT.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
