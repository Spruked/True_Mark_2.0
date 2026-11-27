// One entry per page. Used by the router, the prerenderer (titles, meta
// descriptions, canonical URLs) and the sitemap.

export const SITE_NAME = "True Mark Mint";

export const ROUTES = [
  {
    path: "/",
    page: "home",
    nav: "Home",
    title: "True Mark Mint: certified knowledge objects",
    description:
      "True Mark certifies knowledge objects with sealed evidence, a forensic certificate and a blockchain record anyone can verify. NFTs are optional.",
  },
  {
    path: "/what-we-certify",
    page: "certify",
    nav: "What we certify",
    explore: true,
    title: "What we certify: knowledge, heirlooms and legacy records | True Mark Mint",
    description:
      "Knowledge, heirlooms and legacy records, owned outright or licensed for use. See the certificate classes True Mark issues and what owners can do with them.",
  },
  {
    path: "/how-it-works",
    page: "process",
    nav: "How it works",
    explore: true,
    title: "How certification works | True Mark Mint",
    description:
      "From your files to a sealed record and a forensic certificate, with your approval at every step. Private files are encrypted with ChaCha20-Poly1305.",
  },
  {
    path: "/assurance-levels",
    page: "assurance",
    nav: "Assurance levels",
    explore: true,
    title: "Certificate assurance levels | True Mark Mint",
    description:
      "Each assurance level adds evidence, from source integrity to blockchain anchoring and independent registry verification. Every layer is checked, not just filled in.",
  },
  {
    path: "/certification-and-nft",
    page: "options",
    nav: "Certification and NFTs",
    explore: true,
    title: "A certificate on its own, or with an NFT | True Mark Mint",
    description:
      "Certification is the product. Add an NFT only if you want your object transferable as a token, with sale, inheritance and licensing under a governed contract.",
  },
  {
    path: "/verify",
    page: "verify",
    nav: "Verify",
    explore: true,
    title: "Verify a True Mark certificate | True Mark Mint",
    description:
      "Every True Mark certificate carries a QR code and an identifier registered with CertSig, the Pro Prime Global Registry. Checking a certificate costs nothing.",
  },
  {
    path: "/early-access",
    page: "early",
    nav: "Request early access",
    title: "Request early access | True Mark Mint",
    description:
      "Tell us what you'd like to certify and we'll email you when True Mark certification opens. Nothing is charged now.",
  },
];
