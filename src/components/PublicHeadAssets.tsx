export function PublicHeadAssets({
  sitename = "insomniacs",
  facebookveri = "",
  googleveri = "",
  indiveri = "",
}: {
  sitename?: string;
  facebookveri?: string;
  googleveri?: string;
  indiveri?: string;
}) {
  return (
    <>
      <meta name="theme-color" content="#ffffff" />
      <meta name="application-name" content={sitename} />
      {facebookveri ? (
        <meta name="facebook-domain-verification" content={facebookveri} />
      ) : null}
      {googleveri ? (
        <meta name="google-site-verification" content={googleveri} />
      ) : null}
      {indiveri ? <meta name="indi-verification" content={indiveri} /> : null}
    </>
  );
}
