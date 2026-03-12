import React from 'react';
import { motion } from 'motion/react';
import {
  ShieldAlert,
  Network,
  Users,
  FileJson,
  Database,
  Globe,
  Filter,
  Store,
  Server,
  User,
  LayoutTemplate,
  MousePointerClick,
  CheckCircle2,
  Lock,
  ArrowRight,
  Zap,
  Code2,
  PackageCheck
} from 'lucide-react';
import logo from '../logo.svg';

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const SectionHeading: React.FC<{ title: string; subtitle?: string; dark?: boolean }> = ({ title, subtitle, dark }) => (
  <div className="mb-16">
    <h2 className={`text-3xl md:text-5xl font-bold tracking-tight mb-4 ${dark ? 'text-white' : 'text-brand-dark'}`}>{title}</h2>
    {subtitle && <p className={`text-xl max-w-3xl ${dark ? 'text-brand-light/80' : 'text-slate-600'}`}>{subtitle}</p>}
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-teal/30 selection:text-brand-dark bg-slate-50">

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-24 pt-4 pb-4 w-auto " />
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#problem" className="hover:text-brand-dark transition-colors">The Problem</a>
            <a href="#architecture" className="hover:text-brand-dark transition-colors">Architecture</a>
            <a href="#how-it-works" className="hover:text-brand-dark transition-colors">How it Works</a>
            <a href="#integrations" className="hover:text-brand-dark transition-colors">Integrations</a>
            <a href="#trust" className="hover:text-brand-dark transition-colors">Trust</a>
          </div>
          <a href="https://github.com/OpenCampaigns" target="_blank" rel="noopener noreferrer" className="bg-brand-dark text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-brand-dark/90 transition-colors inline-block">
            Read Manifesto
          </a>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 px-6 overflow-hidden">
          {/* Background Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

          <div className="max-w-7xl mx-auto relative z-10">
            <FadeIn>
              <h1 className="text-5xl md:text-8xl font-bold text-brand-dark tracking-tighter leading-[1.1] mb-8 max-w-5xl">
                The Decentralized <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-dark to-brand-teal">
                  Ad Network.
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mb-12 leading-relaxed">
                OpenCampaigns is an open, self-sovereign marketing protocol. Campaigns are signed with Schnorr keys, propagated via Nostr, and matched to users by intent — not surveillance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://github.com/OpenCampaigns/.github/blob/main/PROTOCOL.md" target="_blank" rel="noopener noreferrer" className="bg-brand-teal text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-brand-teal/90 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-teal/20">
                  View Protocol Specs <ArrowRight className="w-5 h-5" />
                </a>
                <a href="https://github.com/OpenCampaigns/chrome-extension" target="_blank" rel="noopener noreferrer" className="bg-white border border-slate-200 text-brand-dark px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 shadow-sm">
                  Install Extension
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* The Problem */}
        <section id="problem" className="py-24 px-6 bg-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto">
            <FadeIn>
              <SectionHeading
                title="The Problem"
                subtitle="For over two decades, the internet's economic engine has been dominated by a handful of centralized gatekeepers."
              />
            </FadeIn>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <ShieldAlert className="w-8 h-8 text-red-500" />,
                  title: "Centralized Monopolies",
                  desc: "Mega-platforms like Google and Meta act as the sole arbiters of ad distribution, optimizing for their own paid traffic models—not for organic, intent-driven discovery."
                },
                {
                  icon: <Users className="w-8 h-8 text-orange-500" />,
                  title: "Opaque Rents & Metrics",
                  desc: "Publishers forfeit direct advertiser relationships to middlemen taking 30–50% cuts. Advertisers pay for opaque CPM metrics with no cryptographic proof of delivery or conversion."
                },
                {
                  icon: <Network className="w-8 h-8 text-purple-500" />,
                  title: "Surveillance Capitalism",
                  desc: "Users are tracked across the entire web via third-party cookies and fingerprinting, losing all control over what commercial content they see and who profits from their attention."
                }
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="bg-slate-50 border border-slate-200 p-8 rounded-3xl h-full">
                    <div className="mb-6 bg-white w-16 h-16 rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-brand-dark mb-3">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Core Objective */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <FadeIn>
                <h2 className="text-4xl md:text-5xl font-bold text-brand-dark tracking-tight mb-6">
                  A Universal, Decentralized Marketing Network
                </h2>
                <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                  OpenCampaigns replaces the black box of centralized ad exchanges with an open-source protocol stack. Every campaign is a cryptographically signed Nostr event. Every match is driven by explicit user intent—never by behavioral surveillance.
                </p>
                <ul className="space-y-6">
                  {[
                    "Users explicitly define interests (e.g., \"software\", \"fitness\") via the browser extension—no hidden profiling.",
                    "Publishers embed the autonomous <open-campaign> Web Component and earn direct revenue without platform intermediaries.",
                    "Merchants publish campaigns to Nostr relays as Kind 30078 events signed with their secp256k1 private key."
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="mt-1 bg-brand-light p-1 rounded-full">
                        <CheckCircle2 className="w-5 h-5 text-brand-teal" />
                      </div>
                      <span className="text-slate-700 text-lg">{text}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="relative aspect-square rounded-full border border-slate-200 flex items-center justify-center p-12 bg-white shadow-xl shadow-slate-200/50">
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark/5 to-brand-teal/5 rounded-full blur-3xl"></div>
                  <div className="relative w-full h-full border border-slate-100 rounded-full flex items-center justify-center">
                    <div className="w-3/4 h-3/4 border border-slate-100 rounded-full flex items-center justify-center">
                      <div className="w-1/2 h-1/2 bg-brand-light rounded-full flex items-center justify-center shadow-lg shadow-brand-teal/20 border border-brand-teal/10">
                        <Network className="w-12 h-12 text-brand-teal" />
                      </div>
                    </div>
                  </div>
                  {/* Orbiting nodes */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-sm">
                    <User className="w-5 h-5 text-brand-teal" />
                  </div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-sm">
                    <Store className="w-5 h-5 text-brand-teal" />
                  </div>
                  <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-sm">
                    <LayoutTemplate className="w-5 h-5 text-brand-teal" />
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className="py-24 px-6 bg-brand-light/30 border-y border-brand-teal/10">
          <div className="max-w-7xl mx-auto">
            <FadeIn>
              <SectionHeading
                title="Architecture"
                subtitle="A composite stack of proven decentralized technologies — each layer independently auditable and replaceable."
              />
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  num: "01",
                  icon: <FileJson className="w-6 h-6 text-brand-teal" />,
                  title: "The Protocol (opencampaigns.json)",
                  desc: "Every merchant self-hosts a campaign manifest at /.well-known/opencampaigns.json. This file is the cryptographic source of truth for their offers, signed with a Schnorr (secp256k1) key. No third party can alter or revoke it."
                },
                {
                  num: "02",
                  icon: <Database className="w-6 h-6 text-brand-teal" />,
                  title: "Resilient Asset Storage (IPFS + CDN)",
                  desc: "Ad creatives (images, banners) are pinned to IPFS for permanent availability. The <image-fallback> Web Component first tries fast HTTP CDN URLs and transparently falls back to IPFS if the CDN drops or censors the file."
                },
                {
                  num: "03",
                  icon: <Globe className="w-6 h-6 text-brand-teal" />,
                  title: "Event Distribution (Nostr Kind 30078)",
                  desc: "Campaigns are broadcast as digitally-signed Nostr events of Kind 30078, tagged with #t:opencampaigns. Any Nostr relay becomes a campaign relay. The SDK's NostrRelayClient subscribes with domain-scoped filters for precision targeting."
                },
                {
                  num: "04",
                  icon: <Filter className="w-6 h-6 text-brand-teal" />,
                  title: "Intent-Driven Matching (Browser Extension)",
                  desc: "Users declare explicit interests and blocklists via the Chrome Extension. It intercepts Nostr events from relays, validates secp256k1 signatures using the @opencampaigns/sdk, and injects matched campaigns into <open-campaign> slots."
                }
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="group bg-white border border-slate-200 hover:border-brand-teal/30 hover:shadow-md hover:shadow-brand-teal/5 p-8 rounded-3xl transition-all h-full flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className="bg-brand-light p-3 rounded-xl border border-brand-teal/10">
                        {item.icon}
                      </div>
                      <span className="font-mono text-4xl font-bold text-slate-100 group-hover:text-brand-light transition-colors">{item.num}</span>
                    </div>
                    <h3 className="text-xl font-bold text-brand-dark mb-3">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed mt-auto">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <FadeIn>
              <SectionHeading
                title="How It Works in Practice"
              />
            </FadeIn>

            <div className="relative">
              {/* Connecting Line */}
              <div className="absolute left-[27px] top-8 bottom-8 w-px bg-slate-200 hidden md:block"></div>

              <div className="space-y-12">
                {[
                  {
                    icon: <Store className="w-6 h-6" />,
                    title: "The Merchant",
                    desc: "A store owner installs the OpenCampaigns plugin for WooCommerce, Magento, or Shopify. With a single checkbox next to a product, the plugin captures the Shopify products/update webhook, transforms it into a campaign manifest, signs it with the merchant's offline Schnorr keypair, and broadcasts it to Nostr relays — all in the background."
                  },
                  {
                    icon: <Server className="w-6 h-6" />,
                    title: "The Infrastructure",
                    desc: "The signed Kind 30078 event propagates across any number of decentralized Nostr relays. Creative assets are pinned to IPFS via the hybrid URI system. The merchant's /.well-known/opencampaigns.json is updated in real-time via the App Proxy. No central database owns the campaign data."
                  },
                  {
                    icon: <User className="w-6 h-6" />,
                    title: "The User",
                    desc: "A user browsing with the OpenCampaigns Chrome Extension has declared their interests as [\"ergonomic chairs\", \"home office\"]. The extension subscribes to Nostr relays with a filter for Kind 30078 events matching those tags, verifying each event's cryptographic signature before it ever reaches the page."
                  },
                  {
                    icon: <LayoutTemplate className="w-6 h-6" />,
                    title: "The Publisher",
                    desc: "The blog publisher drops a single line of HTML: <open-campaign tags='home office'></open-campaign>. This Lit-based Web Component autonomously connects to Nostr relays, discovers live campaigns matching the declared tags, validates signatures, and renders the verified banner — all client-side with zero backend infrastructure required."
                  },
                  {
                    icon: <MousePointerClick className="w-6 h-6" />,
                    title: "The Conversion",
                    desc: "The user clicks the ad. UTM-style tracking parameters cryptographically map the conversion back to the originating publisher. The merchant settles payment directly with the publisher. The Web-of-Trust score for that publisher rises, surfacing them higher in relay ranking algorithms over time."
                  }
                ].map((step, i) => (
                  <FadeIn key={i} delay={i * 0.1}>
                    <div className="flex flex-col md:flex-row gap-6 md:gap-12 relative">
                      <div className="flex-shrink-0 w-14 h-14 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-teal relative z-10 shadow-sm">
                        {step.icon}
                      </div>
                      <div className="pt-2">
                        <h3 className="text-2xl font-bold text-brand-dark mb-3">{step.title}</h3>
                        <p className="text-lg text-slate-600 leading-relaxed max-w-3xl">{step.desc}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section id="integrations" className="py-24 px-6 bg-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto">
            <FadeIn>
              <SectionHeading
                title="Platform Integrations"
                subtitle="OpenCampaigns meets merchants where they already operate. One-click publishing from every major e-commerce platform."
              />
            </FadeIn>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: <Store className="w-7 h-7 text-brand-teal" />,
                  title: "Shopify App",
                  desc: "A standalone Node.js + Express server binding the Shopify Admin API. Listens to products/update and discounts/create webhooks, transforms them into campaign manifests, and broadcasts signed Nostr events automatically. Serves the /.well-known/opencampaigns.json via a Shopify App Proxy."
                },
                {
                  icon: <PackageCheck className="w-7 h-7 text-brand-teal" />,
                  title: "WooCommerce Plugin",
                  desc: "A native PHP plugin for WordPress + WooCommerce. Hooks into product and coupon save actions, generates the campaign manifest, and submits signed Kind 30078 events to configured Nostr relays without leaving the WordPress admin panel."
                },
                {
                  icon: <Code2 className="w-7 h-7 text-brand-teal" />,
                  title: "@opencampaigns/sdk",
                  desc: "The TypeScript core library powering every integration. Exposes the NostrRelayClient for pub/sub, Schnorr key generation via @noble/curves, event signing and verification, and IPFS URI resolution helpers. Use it to build custom integrations for any platform."
                }
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="group bg-slate-50 border border-slate-200 hover:border-brand-teal/30 hover:shadow-md hover:shadow-brand-teal/5 p-8 rounded-3xl transition-all h-full">
                    <div className="mb-6 bg-white w-16 h-16 rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-brand-dark mb-3">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Publisher Embed Snippet */}
            <FadeIn delay={0.3}>
              <div className="mt-12 bg-[#0a1f35] border border-white/10 rounded-3xl p-8 font-mono text-sm text-slate-300 shadow-2xl">
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/10">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-4 text-slate-400">Publisher embed — one line of HTML</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-4 h-4 text-brand-teal flex-shrink-0" />
                  <span className="text-slate-400 text-xs">Load the Web Component from CDN</span>
                </div>
                <pre className="overflow-x-auto text-brand-teal mb-4">{`<script type="module"
  src="https://cdn.jsdelivr.net/npm/@opencampaigns/display/dist/open-campaign.js">
</script>`}</pre>
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-4 h-4 text-brand-teal flex-shrink-0" />
                  <span className="text-slate-400 text-xs">Drop the ad slot anywhere on your page</span>
                </div>
                <pre className="overflow-x-auto text-green-400">{`<open-campaign tags="home office, ergonomic chairs"></open-campaign>`}</pre>
                <p className="text-slate-500 text-xs mt-4">The component autonomously connects to Nostr relays, validates cryptographic signatures, and renders matched campaigns. No backend required.</p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Trust & Verification */}
        <section id="trust" className="py-24 px-6 bg-brand-dark border-y border-brand-dark">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <FadeIn>
                <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-teal/20 border border-brand-teal/30 text-brand-teal">
                  <Lock className="w-8 h-8" />
                </div>
                <SectionHeading
                  title="Trust & Verification"
                  subtitle="Fraud prevention is built into the protocol layer — not bolted on as an afterthought."
                  dark
                />

                <div className="space-y-8">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-brand-teal" /> Schnorr Digital Signatures
                    </h4>
                    <p className="text-brand-light/80 leading-relaxed pl-7">
                      Every campaign event is signed using Schnorr signatures over the secp256k1 curve — the same cryptography securing the Bitcoin network. The @opencampaigns/sdk verifies every event before it is ever rendered, making forged or tampered campaigns impossible to display.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-brand-teal" /> Web-of-Trust Scoring
                    </h4>
                    <p className="text-brand-light/80 leading-relaxed pl-7">
                      Verified conversions yield cryptographically signed action proofs that incrementally build a publisher's and merchant's Web-of-Trust score. Good actors surface organically in relay ranking algorithms. Malicious actors — spammers, fraudulent publishers — are statistically filtered out by the community without any central authority.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-brand-teal" /> No Central Database
                    </h4>
                    <p className="text-brand-light/80 leading-relaxed pl-7">
                      Campaign data lives on Nostr relays; creative assets live on IPFS. There is no single server that can be compelled to delist a compliant campaign or de-platform a merchant, eliminating the risk of arbitrary censorship.
                    </p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="bg-[#0a1f35] border border-white/10 rounded-3xl p-8 font-mono text-sm text-slate-300 shadow-2xl">
                  <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="ml-4 text-slate-400">/.well-known/opencampaigns.json</span>
                  </div>
                  <pre className="overflow-x-auto">
                    <code className="text-brand-teal">
                      {`{
  "version": "1.0",
  "merchant": {
    "pubkey": "npub1xq3s7...",
    "name": "Acme Corp",
    "domain": "acme.com"
  },
  "campaigns": [
    {
      "id": "camp_erg_001",
      "tags": ["home office", "ergonomic"],
      "creative": {
        "cdn": "https://cdn.acme.com/img/chair.webp",
        "ipfs": "ipfs://QmX7k..."
      },
      "nostr_event_id": "e3b0c44...",
      "signature": "schnorr:a1b2c3..."
    }
  ]
}`}
                    </code>
                  </pre>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* The Future / CTA */}
        <section className="py-32 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-bold text-brand-dark tracking-tight mb-8">
                The Foundation of a Self-Sovereign Commercial Internet
              </h2>
              <p className="text-xl text-slate-600 mb-12 leading-relaxed">
                By making the infrastructure open source, decentralized, and governed by cryptography rather than corporations, we are returning the internet to its original promise: a network of peers, freely discovering and exchanging value.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://github.com/OpenCampaigns/demo-website" target="_blank" rel="noopener noreferrer" className="bg-brand-dark text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-brand-dark/90 transition-colors shadow-lg shadow-brand-dark/20 inline-flex items-center justify-center">
                  Join the Network
                </a>
                <a href="https://github.com/OpenCampaigns/.github/blob/main/DOCS.md" target="_blank" rel="noopener noreferrer" className="bg-white border border-slate-200 text-brand-dark px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-50 transition-colors shadow-sm inline-flex items-center justify-center">
                  Read the Docs
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-24 pt-4 pb-4 w-auto " />
          </div>
          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} OpenCampaigns Protocol. Open Source.
          </div>
          <div className="flex gap-6 text-sm font-medium text-slate-600">
            <a href="https://github.com/OpenCampaigns" target="_blank" rel="noopener noreferrer" className="hover:text-brand-dark transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
