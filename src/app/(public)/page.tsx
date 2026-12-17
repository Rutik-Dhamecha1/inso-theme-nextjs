import type { Metadata } from "next";
import { getSettingsMap } from "@/lib/settings";
import { getActiveBanners } from "@/lib/banners";
import { PublicHeadAssets } from "@/components/PublicHeadAssets";
import { Header } from "@/components/Header";
import { BannerSlider } from "@/components/BannerSlider";
import { OverviewSection } from "@/components/OverviewSection";
import { Footer } from "@/components/Footer";
import { TrackingHtml } from "@/components/TrackingScripts";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettingsMap();
  const sitename = settings.sitename || "Inso Theme";
  const siteurl = settings.url || "http://localhost:3000/";
  return {
    title: `Inso Theme`,
    description: "",
    authors: [{ name: settings.companyname || sitename }],
    alternates: { canonical: siteurl },
    openGraph: {
      locale: "en_US",
      type: "website",
      title: "Inso Theme",
      url: siteurl,
      siteName: sitename,
      images: [{ url: "/images/seo/seo.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function HomePage() {
  const [settings, banners] = await Promise.all([
    getSettingsMap(),
    getActiveBanners(),
  ]);

  return (
    <div id="home">
      <PublicHeadAssets
        sitename={settings.sitename}
        facebookveri={settings.facebookveri}
        googleveri={settings.googleveri}
        indiveri={settings.indiveri}
      />
      <TrackingHtml html={settings.block_head_all_page} />
      <TrackingHtml html={settings.block_head_index_page} />
      <TrackingHtml html={settings.block_body_start} />

      <Header
        page="home"
        sitename={settings.sitename}
        callingnumber={settings.callingnumber}
        siteurl={settings.url}
      />

      <main>
        <BannerSlider banners={banners} />
        <OverviewSection />
      </main>

      <Footer
        instagramurl={settings.instagramurl}
        facebookurl={settings.facebookurl}
        twitterurl={settings.twitterurl}
        linkedinurl={settings.linkedinurl}
        youtubeurl={settings.youtubeurl}
        copyrighttext={settings.copyrighttext}
        copyrightname={settings.copyrightname}
        poweredbylink={settings.poweredbylink}
        utmsource={settings.utmsource}
        poweredby={settings.poweredby}
      />

      <TrackingHtml html={settings.block_body_end} />
    </div>
  );
}

