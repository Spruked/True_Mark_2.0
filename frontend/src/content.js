// All site copy and product data in one place.
// Nothing here is sample customer data: the certificate shown on the page
// is a labeled specimen, as required by the Alpha CertSig framework (7.3).

export const REGISTRY_URL = "https://certsig.com/verify";

export const CLASSES = [
  {
    code: "K",
    name: "Knowledge",
    title: "Certificate of Knowledge",
    color: "var(--class-k)",
    covers:
      "Methods, research, expertise and writing: what you know, and proof of when you knew it.",
    licensable: "KL",
  },
  {
    code: "H",
    name: "Heirloom",
    title: "Certificate of Heirloom",
    color: "var(--class-h)",
    covers:
      "Objects your family keeps, together with the history that makes them matter.",
    licensable: "HL",
  },
  {
    code: "L",
    name: "Legacy",
    title: "Certificate of Legacy",
    color: "var(--class-l)",
    covers:
      "Life records and personal histories: the story you intend to leave behind.",
    licensable: "LL",
  },
];

export const STEPS = [
  {
    title: "Upload",
    body: "Add documents, images, recordings or notes. Your originals are kept exactly as you uploaded them.",
  },
  {
    title: "Organize",
    body: "In Perpetuum, your private workspace, True Mark pulls out the facts and links each one to its source. You correct anything it got wrong.",
  },
  {
    title: "Approve",
    body: "Nothing is certified until you approve the exact record. Uploading a file never counts as approval.",
  },
  {
    title: "Seal",
    body: "The approved record is sealed with a SHA-256 digest and a timestamp. Private files are encrypted with ChaCha20-Poly1305 and stay under your control.",
  },
  {
    title: "Certify",
    body: "Your forensic certificate is rendered from the sealed record, anchored on a public blockchain and registered with CertSig.",
  },
  {
    title: "Add an NFT, if you want one",
    body: "An NFT makes the object transferable as a token. The certificate and its evidence are the same either way.",
  },
];

export const LAYERS = [
  "Certificate identity",
  "Issuance authority",
  "Source integrity",
  "Metadata integrity",
  "Owner or creator authentication",
  "Timestamp proof",
  "Provenance",
  "Ownership and custody",
  "Issuer signature",
  "Confirmed blockchain anchor",
  "Independent registry verification",
  "Lifecycle evidence",
  "Audit record",
];

export const PROFILES = [
  { layers: 0, price: "$8.88", name: "Classic", adds: "A certificate on one of 24 designs, without forensic evidence layers.", when: "When certification opens" },
  { layers: 3, price: "$28.88", name: "3-layer", adds: "Identity, issuance and source integrity: the file you approved is the file that was sealed.", when: "When certification opens" },
  { layers: 5, price: "$48.88", name: "5-layer", adds: "Adds metadata integrity and authentication of the owner or creator.", when: "When certification opens" },
  { layers: 7, price: "$88.88", name: "7-layer", adds: "Adds timestamp proof and provenance.", when: "When certification opens" },
  { layers: 11, price: "$188.88", name: "Forensic", adds: "Adds ownership, the issuer's signature, a confirmed blockchain anchor and independent registry verification.", when: "After forensic verification testing" },
  { layers: 13, price: "$288.88", name: "Elite forensic", adds: "Adds lifecycle and custody evidence and a complete audit record.", when: "After forensic verification testing" },
];

export const CERT_ONLY = [
  "Forensic certificate as a PDF and a 300 DPI image",
  "Sealed evidence record with SHA-256 integrity digests",
  "ChaCha20-Poly1305 encryption for private content",
  "Anchor on a public blockchain",
  "CertSig registry entry with a verification QR code",
];

export const CERT_WITH_NFT = [
  "Everything in a certificate on its own",
  "A token whose image is the certificate itself",
  "Sale, transfer and inheritance under a governed contract",
  "Licensing for KL, HL and LL objects: sell access while you keep ownership",
];

// Feature comparison for the two ways to buy. true = included.
export const COMPARE = [
  { feature: "Forensic certificate as a printable PDF and a 300 DPI image", cert: true, nft: true },
  { feature: "Sealed evidence record with SHA-256 integrity digests", cert: true, nft: true },
  { feature: "ChaCha20-Poly1305 encryption for private content", cert: true, nft: true },
  { feature: "Anchor on a public blockchain", cert: true, nft: true },
  { feature: "CertSig registry entry with a verification QR code", cert: true, nft: true },
  { feature: "A token whose image is the certificate itself", cert: false, nft: true },
  { feature: "Sale, transfer and inheritance under a governed contract", cert: false, nft: true },
  { feature: "Licensing for KL, HL and LL objects: sell access while you keep ownership", cert: false, nft: true },
];
