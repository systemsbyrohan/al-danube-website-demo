// The site lives under /en/ and /ar/. Send visitors to the right language.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata = { title: "Al Danube Trading & Technical Services LLC" };

export default function Root() {
  const script = `location.replace("${base}/" + ((navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en") + "/");`;
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${base}/en/`} />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <p style={{ fontFamily: "sans-serif", padding: 24 }}>
        <a href={`${base}/en/`}>English</a> · <a href={`${base}/ar/`}>العربية</a>
      </p>
    </>
  );
}
