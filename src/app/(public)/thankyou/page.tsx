import type { Metadata } from "next";
import { getSettingsMap } from "@/lib/settings";
import { PublicHeadAssets } from "@/components/PublicHeadAssets";
import { TrackingHtml } from "@/components/TrackingScripts";
import { ThankYouClient } from "@/components/ThankYouClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Thank You - Inso Theme",
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ reg?: string; formtype?: string }>;
}) {
  const settings = await getSettingsMap();
  const params = await searchParams;
  const isSuccess = params.reg === "success";
  const formtype = params.formtype || "";

  return (
    <div className="thankyou pt-0">
      <PublicHeadAssets
        sitename={settings.sitename}
        facebookveri={settings.facebookveri}
        googleveri={settings.googleveri}
        indiveri={settings.indiveri}
      />
      <TrackingHtml html={settings.block_head_all_page} />
      {isSuccess ? <TrackingHtml html={settings.block_conv_head} /> : null}

      <ThankYouClient
        isSuccess={isSuccess}
        formtype={formtype}
        sitename={settings.sitename || "insomniacs"}
        thankyouMessage={settings.thankyoupagemessage || ""}
      />

      {isSuccess ? <TrackingHtml html={settings.block_conv_body_end} /> : null}
    </div>
  );
}

