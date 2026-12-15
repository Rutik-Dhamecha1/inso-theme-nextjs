import type { Metadata } from "next";
import { getSettingsMap } from "@/lib/settings";
import { PublicHeadAssets } from "@/components/PublicHeadAssets";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TrackingHtml } from "@/components/TrackingScripts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy - Inso Theme",
};

export default async function PrivacyPolicyPage() {
  const settings = await getSettingsMap();
  const siteurl = settings.url || "http://localhost:3000/";
  const companyname = settings.companyname || "insomniacs";
  const corporatesiteurl =
    settings.corporatesiteurl || "https://insomniacs.in/";

  return (
    <div id="privacy-policy">
      <PublicHeadAssets
        sitename={settings.sitename}
        facebookveri={settings.facebookveri}
        googleveri={settings.googleveri}
        indiveri={settings.indiveri}
      />
      <TrackingHtml html={settings.block_head_all_page} />
      <TrackingHtml html={settings.block_body_start} />

      <Header
        page="privacy-policy"
        sitename={settings.sitename}
        callingnumber={settings.callingnumber}
        siteurl={settings.url}
      />

      <section className="section section-cms">
        <div className="container">
          <div className="cms-item js-scroll fade-in-bottom scrolled">
            <div className="section-title">
              <h2>Privacy Policy</h2>
            </div>
            <p>
              The privacy policy sets out the basis on which any personal data
              we collect from you, or that you provide to us, will be processed
              by us. By visiting{" "}
              <a href={siteurl} target="_blank" rel="noopener noreferrer">
                {siteurl}
              </a>{" "}
              or any other of our websites to which this privacy policy applies
              (&ldquo;Sites&rdquo;) or otherwise providing us with information
              you are accepting and consenting to the practices described in this
              policy. {companyname} reserves the right to update the website on
              a periodic basis, without any obligation or intimation. In no
              event will {companyname} or its affiliates/subsidiaries/group
              companies be liable for any direct, indirect, incidental and/or
              consequential claims, loss and/or damage whatsoever arising out of
              the use of the information on the website. The personal data
              collected by us will be subject to terms of Privacy Policy &amp;{" "}
              {companyname} shall also abide by the same. Visit us on:{" "}
              <a
                href={corporatesiteurl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {corporatesiteurl}
              </a>
            </p>
          </div>
        </div>
      </section>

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

