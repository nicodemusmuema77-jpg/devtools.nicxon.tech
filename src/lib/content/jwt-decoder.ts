import type { ToolContent } from './types';

const content: ToolContent = {
  title: 'JWT decoder',
  h1: 'JWT decoder',
  blurb:
    "Decode a JSON Web Token's header and payload, expand standard claims, and flag alg:none and expired tokens.",
  howto: [
    { name: 'Paste the token', text: 'Paste the full JWT — three dot-separated segments — into the input box.' },
    { name: 'Read the header and payload', text: 'The decoded header and payload JSON appear side by side. Registered claims are explained in the table below.' },
    { name: 'Check the warnings', text: 'The status line flags alg:none, a missing exp claim, an expired token, and a not-yet-valid (nbf) token.' },
    { name: 'Optionally verify the signature', text: "For HS256/384/512 tokens, paste the shared secret to check the signature locally. The secret is never sent anywhere." },
  ],
  faq: [
    {
      q: 'Does decoding a JWT here reveal it to anyone?',
      a: "No. The token is split and base64url-decoded in your browser with JavaScript. Nothing — not the token, not the payload, not a secret you enter for verification — is sent to a server. That is the point of doing it client-side: you can safely inspect a real production token.",
    },
    {
      q: 'Why is "alg": "none" dangerous?',
      a: 'A JWT with <code>alg: none</code> has no signature. The standard allows it for cases where the token\'s integrity is guaranteed by other means, but if an application accepts it on a normal auth path, an attacker can craft any payload they like — <code>admin: true</code>, someone else\'s user ID — and it will be trusted. Several real libraries historically accepted <code>none</code> by default. Your verification code must pin the expected algorithm and reject anything else, including <code>none</code>.',
    },
    {
      q: 'The payload looks fine but is the token actually valid?',
      a: "Decoding only proves the token is well-formed. A token is valid only if the signature verifies against the issuer's key <em>and</em> the claims check out: <code>exp</code> in the future, <code>nbf</code> in the past, <code>iss</code> is who you expect, and <code>aud</code> contains your service. This tool checks the time-based claims and can verify an HMAC signature; it cannot verify RS/ES/PS signatures because it doesn't have the issuer's public key.",
    },
    {
      q: 'What is the difference between the "alg none" warning and an expired warning?',
      a: '"alg none" is a structural red flag about how the token is signed — it should almost never appear on a real token. "Expired" means the token was legitimately issued but its <code>exp</code> timestamp has passed, so a correct server will now reject it. Both cause the status line to turn amber, but they are different problems: one is a possible attack, the other is normal token lifecycle.',
    },
  ],
  sections: [
    {
      heading: 'What this does',
      html: `
<p>
  To decode a JWT, split it at the dots and Base64URL-decode the first two
  segments. That reveals the JSON header and payload; it does not prove the
  signature is valid. This tool performs that decode locally and can also
  verify HS256, HS384, or HS512 signatures when you provide the shared secret.
</p>
<p>
  A signed JSON Web Token is three base64url-encoded segments joined by dots:
  <code>header.payload.signature</code>. This tool splits the token, decodes
  the header and payload to readable JSON, and explains the registered
  claims — <code>iss</code>, <code>sub</code>, <code>aud</code>,
  <code>exp</code>, <code>nbf</code>, <code>iat</code>, <code>jti</code> —
  converting the numeric timestamps to readable UTC. It then runs a few
  safety checks and, for HMAC tokens, can verify the signature if you supply
  the secret.
</p>
<p>
  JWT is defined by <a href="https://www.rfc-editor.org/rfc/rfc7519">RFC 7519</a>,
  and its Base64URL representation follows
  <a href="https://www.rfc-editor.org/rfc/rfc7515#section-2">RFC 7515</a>.
</p>
<p>
  All of this happens in your browser. You can paste a live session token
  from your own application to see exactly what your auth server put in it.
</p>
`.trim(),
    },
    {
      heading: 'Reading the signature segment',
      html: `
<p>
  The third segment is a signature or a MAC over
  <code>base64url(header) + "." + base64url(payload)</code>. The
  <code>alg</code> field in the header says how it was produced:
</p>
<h3>Can you decode an HS256 JWT without the secret?</h3>
<p>
  Yes. HS256 describes how the signature is created; it does not encrypt the
  header or payload. Anyone holding the token can decode those two Base64URL
  segments. The secret is required to verify that the signature matches, and
  it cannot be recovered by decoding the token.
</p>
<ul>
  <li><strong>HS256 / HS384 / HS512</strong> — HMAC with a shared secret. The same secret both signs and verifies, so it must never be shipped to a browser or a third party.</li>
  <li><strong>RS256 / PS256 / ES256</strong> — asymmetric. The issuer signs with a private key; anyone can verify with the public key. This is what you want when the verifier and the signer are different parties.</li>
  <li><strong>none</strong> — no signature at all. Treat its presence on an auth token as a bug or an attack.</li>
</ul>
<p>
  Decoding never checks the signature by itself. A JWT you pulled from a log
  is just as decodable whether or not it was tampered with — the decoded
  payload tells you what someone <em>claims</em>, not what is <em>true</em>.
  Only signature verification against the correct key makes it trustworthy.
</p>
`.trim(),
    },
    {
      heading: 'Why <code>alg: none</code> and algorithm confusion matter',
      html: `
<p>
  Two classic JWT vulnerabilities both come from trusting the token to tell
  you how to verify it. The first is <code>alg: none</code>: if your library
  honours it, an attacker strips the signature, edits the payload, and walks
  in. The second is <strong>RS256-to-HS256 confusion</strong>: the server
  expects an RS256 token and verifies with the RSA public key, which is not
  secret. An attacker changes the header to <code>HS256</code> and signs the
  token using that public key's bytes as the HMAC secret. A naïve verifier
  that reads <code>alg</code> from the token then "verifies" the forgery.
  The fix for both is the same: the verifier decides the algorithm and the
  key out of band, and rejects any token whose header disagrees.
</p>
`.trim(),
    },
    {
      heading: 'Worked example',
      html: `
<p>
  Load the sample token. The header is
  <code>{"alg":"HS256","typ":"JWT"}</code> and the payload includes
  <code>"iss":"auth.example.com"</code>, <code>"aud":"api"</code>,
  <code>"exp":1700003600</code>, and <code>"role":"admin"</code>. The claims
  table converts <code>exp</code> to a UTC time and explains that
  <code>aud</code> must equal your service's identifier or the token should
  be rejected. Because that sample <code>exp</code> is in the past, the
  status line reports the token as expired. Enter any secret in the verify
  field and the tool reports the signature does not match — the sample
  signature is illustrative, not real.
</p>
`.trim(),
    },
    {
      heading: 'Limits and gotchas',
      html: `
<ul>
  <li><strong>No asymmetric verification.</strong> RS/PS/ES signatures can't be checked here without the issuer's public key; only HS256/384/512 are supported.</li>
  <li><strong>Clock skew.</strong> The expired / not-yet-valid checks use your device clock. Real verifiers usually allow a small leeway (30–60 seconds).</li>
  <li><strong>Decoding is not validation.</strong> A well-formed token can still be forged, revoked, or issued by the wrong party.</li>
  <li><strong>Encrypted tokens (JWE)</strong> have five segments and are not decodable without the key; this tool handles signed tokens (JWS) only.</li>
  <li><strong>Sensitive payloads.</strong> Anything in the payload is readable by anyone who holds the token. Don't put secrets in claims.</li>
</ul>
`.trim(),
    },
  ],
};

export default content;
