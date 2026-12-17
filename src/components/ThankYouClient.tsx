"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function ThankYouClient({
  isSuccess,
  formtype,
  sitename,
  thankyouMessage,
}: {
  isSuccess: boolean;
  formtype: string;
  sitename: string;
  thankyouMessage: string;
}) {
  const router = useRouter();

  useEffect(() => {
    document.documentElement.classList.remove("is-active", "insomenu-active");
    document.body.classList.remove("insomenu-active");
    document.body.classList.add("thankyou", "pt-0");
    return () => {
      document.body.classList.remove("thankyou", "pt-0");
    };
  }, []);

  useEffect(() => {
    if (isSuccess && formtype === "brochure") {
      const fileUrl = "/download/brochure.pdf";
      const ua = navigator.userAgent.toLowerCase();
      const isIPhone = /iphone/.test(ua);
      const isMac = /macintosh/.test(ua);
      const isSafari = /^((?!chrome|android).)*safari/i.test(ua);

      if (isIPhone || isMac || isSafari) {
        setTimeout(() => {
          window.location.href = fileUrl;
        }, 2000);
      } else {
        window.open(fileUrl, "_blank")?.focus();
      }
    }

    const timer = setTimeout(() => {
      router.push("/");
    }, 8000);

    return () => clearTimeout(timer);
  }, [isSuccess, formtype, router]);

  return (
    <div className="thankyou-block col-middle theme-bg">
      <div className="col-middle-inner has-text-centered">
        <div className="container thankyou-block-inner">
          {isSuccess ? (
            <>
              <h1 className="text-uppercase">Thank you for your interest!</h1>
              <p className="thankyou-msg">
                {thankyouMessage ||
                  "One of our representatives will contact you shortly with more information."}
              </p>
            </>
          ) : (
            <>
              <h1 className="text-uppercase">Thank you for your effort!</h1>
              <p className="thankyou-msg">
                Your details failed to submit. Try again.
              </p>
            </>
          )}
          <div className="thankyou-logo">
            <picture>
              <img
                loading="lazy"
                src="/images/logo.webp"
                alt={`${sitename} Logo`}
              />
            </picture>
          </div>
        </div>
      </div>
    </div>
  );
}

