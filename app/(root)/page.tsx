/** Static hosting has no server redirect here, so "/" forwards to English. */
export default function Root() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/en/" />
      <p>
        <a href="/en/">English</a> · <a href="/ar/">العربية</a>
      </p>
    </>
  );
}
