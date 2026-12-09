// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require("prism-react-renderer/themes/github");
const darkCodeTheme = require("prism-react-renderer/themes/dracula");

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Gnosis Chain",
  tagline:
    "Build apps, payments and infrastructure on Gnosis Chain: an EVM network with 5-second blocks, near-zero fees and a stablecoin as gas.",
  url: "https://docs.gnosis.io",
  baseUrl: "/",
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "throw",
    },
  },
  favicon: "img/favicon.ico",
  // Inter is the canon Gnosis UI/body sans (typography.json). Kept all-sans per
  // the docs' own type direction; no Playfair serif display face.
  stylesheets: [
    {
      href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
      rel: "stylesheet",
    },
  ],
  customFields: {
    POSTHOG_KEY: process.env.POSTHOG_KEY,
  },

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "gnosischain", // Usually your GitHub org/user name.
  projectName: "documentation", // Usually your repo name.

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: "docs",
          editUrl: "https://github.com/gnosischain/documentation/tree/main",
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
          showLastUpdateTime: true,
          // Withdrawals and voluntary exit live in the Validators section; link them from
          // Run a node > Management too, where node operators used to find them
          async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
            const items = await defaultSidebarItemsGenerator(args);
            if (args.item.dirName !== "node") return items;
            return items.map((item) =>
              item.type === "category" && item.label === "Management"
                ? {
                    ...item,
                    items: [
                      ...item.items,
                      { type: "ref", id: "validators/withdrawals/withdrawals", label: "Validator withdrawals" },
                      { type: "ref", id: "validators/voluntary-exit", label: "Voluntary exit" },
                    ],
                  }
                : item,
            );
          },
        },
        // Updates blog archived to /archives/Updates (not published).
        blog: false,
        // Search results and live samples (demo pages linked from the guides) are not documentation to index.
        sitemap: {
          ignorePatterns: ["/search", "/live-samples/**"],
        },
        theme: {
          customCss: require.resolve("./src/css/custom.scss"),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: "img/thumbnail.png",
      announcementBar: {
        id: "eez_launch_partner_q1_2027",
        content:
          'Gnosis Chain is becoming Gnosis EEZ. Deploy now, with no redeployment at the fork. <a href="/launch-partner">Become a launch partner</a>',
        isCloseable: true,
      },
      colorMode: {
        defaultMode: "light", // Light by default, per the Gnosis visual identity
        disableSwitch: false, // Enable the theme switch
        respectPrefersColorScheme: false, // Do not change theme based on user preference
      },
      docs: {
        sidebar: {
          // Sidebar always visible: no collapse control (also hidden in custom.scss).
          hideable: false,
        },
      },
      navbar: {
        logo: {
          alt: "Gnosis Chain",
          // Canonical Gnosis Chain lockup: ink + Emerald 700 on light, paper + Fresh Green on dark
          src: "img/brand/gnosis-chain-on-light.svg",
          srcDark: "img/brand/gnosis-chain-on-dark.svg",
          width: 176,
          height: 26,
        },
        items: [
          {
            type: "docSidebar",
            position: "left",
            sidebarId: "eez",
            label: "Gnosis EEZ",
          },
          // The Gnosis Chain doc set, one tab per section
          {
            type: "docSidebar",
            position: "left",
            sidebarId: "gnosisChain",
            label: "Gnosis Chain",
          },
          {
            type: "docSidebar",
            position: "left",
            sidebarId: "developerGuides",
            label: "Developers",
          },
          {
            type: "docSidebar",
            position: "left",
            sidebarId: "bridges",
            label: "Bridges",
          },
          // Tools, technical guides, validators and FAQ, sectioned in its left sidebar
          {
            type: "docSidebar",
            position: "left",
            sidebarId: "knowledgeHub",
            label: "Knowledge hub",
          },
          // No marketing CTA in the docs header: it is kept clean and functional so
          // the docs read as a tool, not a second marketing page. The launch-partner
          // call lives in the announcement bar. Faucet, Bridge and Ecosystem live in
          // the left sidebars; the build/bridge sites are in the DOCS switcher.
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Gnosis EEZ",
            items: [
              { label: "What is Gnosis EEZ", to: "/eez" },
              { label: "Now vs Gnosis EEZ", to: "/eez/gnosis-eez" },
              { label: "How it works", to: "/eez/how-it-works" },
              { label: "Timeline", to: "/eez/timeline" },
              { label: "Transition FAQ", to: "/eez/faq" },
              { label: "Become a launch partner", to: "/launch-partner" },
            ],
          },
          {
            title: "Build",
            items: [
              { label: "Deploy now", to: "/launch-partner/deploy-now" },
              { label: "0-1 guides", to: "/developers/guides" },
              { label: "Demo projects", to: "/category/demo-projects" },
              { label: "Useful contracts", to: "/developers/Usefulcontracts" },
              { label: "Tools", to: "/tools" },
            ],
          },
          {
            title: "Network",
            items: [
              { label: "Network details", to: "/about/networks/" },
              { label: "Chiado testnet", to: "/about/networks/chiado" },
              { label: "GNO and xDai", to: "/about/tokens" },
              { label: "Chain specs", to: "/about/specs" },
            ],
          },
          {
            title: "Community",
            items: [
              { label: "Discord", href: "https://discord.gg/gnosis" },
              { label: "Telegram", href: "https://t.me/gnosischain" },
              { label: "X", href: "https://twitter.com/gnosischain" },
              { label: "GitHub", href: "https://github.com/gnosischain" },
              { label: "Build", href: "https://www.gnosis.io/chain/build" },
            ],
          },
          {
            title: "More",
            items: [
              { label: "FAQ", to: "/faq/others" },
              { label: "Gnosisscan", href: "https://gnosisscan.io" },
              {
                label: "Gnosis Bridge app",
                href: "https://bridge.gnosischain.com",
              },
              { label: "Careers", href: "https://gnosis.io/careers/" },
              { label: "Media kit", href: "https://www.gnosis.io/press" },
              { label: "Terms of use", to: "/terms-conditions" },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Gnosis.`,
      },
      algolia: {
        appId: process.env.ALGOLIA_ID || "key",
        apiKey: process.env.ALGOLIA_KEY || "key",
        indexName: process.env.ALGOLIA_INDEX || "index",
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ["solidity"], // all languages: https://prismjs.com/#supported-languages
      },
      metadata: [
        {
          name: "google-site-verification",
          content: "P--3KGPeNoGjwcr2ZM1-m42FLjd8WL_Ly7XWTedX2U4",
        },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    }),

  // Fills the navbar pill once the page has scrolled
  clientModules: [require.resolve("./src/clientModules/navbarScroll.js")],

  plugins: [
    [require.resolve("docusaurus-plugin-sass"), {}],
    // The old developer overview now lands on the Developer guides overview. Both casings
    // were linked (the file was Overview.md, links used /developers/overview). They differ
    // only by case, so they are written here rather than by plugin-client-redirects: on a
    // case-insensitive disk (macOS) both resolve to one file, and that plugin fails on the clash.
    require("./redirects/case-insensitive-redirects")({
      "/developers/Overview": "/developers",
      "/developers/overview": "/developers",
    }),
    [
      "@docusaurus/plugin-client-redirects",
      {
        redirects: [
          // Glossary moved from the Gnosis EEZ section into the Knowledge hub
          {
            to: "/knowledge-hub/glossary",
            from: "/eez/glossary",
          },
          // Launch partner moved out of the Gnosis EEZ section to its own page
          {
            to: "/launch-partner",
            from: "/eez/launch-partner",
          },
          // Updates blog archived to /archives/Updates; nothing under /updates is published
          {
            to: "/",
            from: [
              "/updates",
              "/updates/20221210-merge",
              "/updates/20221208-temporary-bootnodes",
              "/updates/202212-bridges-pause",
              // Every post, tag, page and archive URL the blog published on dev
              ...require("./redirects/archived-updates.json"),
            ],
          },
          // The Gnosisscan verification page was removed; the section index covers verification
          {
            to: "/developers/Verify Smart Contracts/",
            from: "/developers/Verify Smart Contracts/gnosisscan",
          },
          // "About Gnosis Chain" is the Overview page of the Gnosis Chain section
          {
            to: "/about",
            from: "/start/about-gnosis-chain",
          },
          // Validator withdrawals and voluntary exit moved to the Validators section
          {
            to: "/validators/withdrawals",
            from: "/node/management/withdrawals",
          },
          ...[
            "bls-to-execution-change",
            "claiming-your-gno",
            "switch-to-compounding",
          ].map((page) => ({
            to: `/validators/withdrawals/${page}`,
            from: `/node/management/withdrawals/${page}`,
          })),
          {
            to: "/validators/voluntary-exit",
            from: "/node/management/voluntary-exit",
          },
          // Bridges FAQs merged into the master FAQ as its Bridging subsection
          {
            to: "/faq/others",
            from: "/faq/bridges",
          },
          // Node FAQs and Validators FAQ archived to /archives/FAQ
          {
            to: "/faq/others",
            from: [
              "/faq/node",
              "/faq/Node FAQs/changingwc",
              "/faq/Node FAQs/depositWithdrawalReward",
              "/faq/Node FAQs/generalQuestions",
              "/faq/Node FAQs/monitoring",
              "/faq/Node FAQs/offlineAndSyncIssue",
              "/faq/Node FAQs/runningNode",
              "/faq/Node FAQs/staking",
            ],
          },
          {
            to: "/about/communication",
            from: "/developers/communication",
          },
          // Optimism on Gnosis was deprecated in March 2023; page archived to /archives/Optimism
          {
            to: "/about/networks/",
            from: "/about/networks/optimism",
          },
          // Truffle was sunset by Consensys in 2023; pages archived to /archives/Truffle
          {
            to: "/developers/dev-environment/hardhat",
            from: "/developers/dev-environment/truffle",
          },
          {
            to: "/developers/Verify Smart Contracts/",
            from: "/developers/Verify Smart Contracts/truffle",
          },
          // Pyth no longer supports Gnosis Chain or Chiado (August 2026); page archived to /archives/Pyth
          {
            to: "/tools/Oracle Providers/",
            from: "/tools/Oracle Providers/pyth",
          },
          // SupraOracles does not support Gnosis Chain (its price feeds dropped Gnosis and Chiado,
          // Supra VRF is on Chiado only); pages archived to /archives/SupraOracles
          {
            to: "/tools/Oracle Providers/",
            from: [
              "/tools/Oracle Providers/supraoracles",
              "/tools/Oracle Providers/supraoracles/vrf",
            ],
          },
          // Cookbook, the smart contract marketplace, is no longer online; page archived to /archives/Cookbook
          {
            to: "/developers/guides/deploy-your-first-contract",
            from: "/developers/dev-environment/cookbook",
          },
          // Tellor no longer lists Gnosis Chain and DIA has no maintained oracle on it; pages archived
          // to /archives/Tellor and /archives/DIA
          {
            to: "/tools/Oracle Providers/",
            from: ["/tools/Oracle Providers/tellor", "/tools/Oracle Providers/dia"],
          },
          // Guides built on Safe's deprecated Auth Kit, on Relay Kit with Gelato (removed in
          // September 2026) and on removed permissionless.js APIs; pages archived to /archives/Safe Kits
          {
            to: "/technicalguides/account-abstraction/Safe and supported AA infra providers/",
            from: [
              "/technicalguides/account-abstraction/Safe and supported AA infra providers/gelato",
              "/technicalguides/account-abstraction/Safe and supported AA infra providers/integration-guide-for-safe",
              "/technicalguides/account-abstraction/Safe and supported AA infra providers/pimlico",
            ],
          },
          // ZeroDev guide built on @zerodev/waas, which has not been updated since June 2024; page
          // archived to /archives/ZeroDev
          {
            to: "/technicalguides/account-abstraction/",
            from: "/technicalguides/account-abstraction/zerodev-guide",
          },
          // web3.js was sunset by ChainSafe in March 2025; page archived to /archives/Web3.js
          {
            to: "/developers/Interact on Gnosis/ethers-js",
            from: "/developers/Interact on Gnosis/web3-js",
          },
          // CoW Swap guide built on the archived widget examples; page archived to /archives/CoW Swap Widget
          {
            to: "/technicalguides/",
            from: "/technicalguides/DeFi/Deploy A Cow Swap Widget",
          },
          // Secret's Confidential Computing Layer docs for EVM chains are offline and its Gnosis Chain
          // gateway has had no activity since July 2024; page archived to /archives/Secret Network
          {
            to: "/technicalguides/",
            from: "/technicalguides/Confidential Computing/secret-network",
          },
          // The uRamp app is no longer online (uramp.gnosis.io redirects to gnosis.io); page
          // archived to /archives/uRamp
          {
            to: "/about/third-parties",
            from: "/about/uRamp",
          },
          // The hosting treats a path with a dot as a file, so the old slug only loaded with a
          // trailing slash. The redirect keeps that URL working.
          {
            to: "/about/specs/hard-forks/spec-json-update",
            from: "/about/specs/hard-forks/spec.json-update",
          },
        ],
      },
    ],
    [
      // Agent-readable output: llms.txt (index), llms-full.txt (all content) and a .md copy of
      // every page, which the "Copy page" menu next to each doc title also uses.
      require.resolve("./src/plugins/llms-txt.mjs"),
      {
        siteTitle: "Gnosis Chain Docs",
        siteDescription:
          "Documentation for Gnosis Chain and Gnosis EEZ. Gnosis Chain is an EVM network (chain ID 100) with 5-second blocks and xDai, a stablecoin, as gas. Gnosis EEZ is the first instance of the Ethereum Economic Zone: Gnosis Chain will be hard-forked onto it, with contracts, balances and addresses carried over unchanged.",
        // One section per top-level folder; depth 2 gave every single page its own heading.
        depth: 1,
        optionalLinks: [
          { title: "EEZ protocol docs", url: "https://docs.eez.io/", description: "The Ethereum Economic Zone specification" },
          { title: "EEZ demos", url: "https://build.eez.io/", description: "Hands-on walkthroughs of a synchronous cross-chain call" },
        ],
        // Same order as the navbar tabs: Gnosis EEZ first, since that is where an agent should begin.
        includeOrder: ["/eez/**", "/launch-partner/**", "/about/**", "/developers/**", "/bridges/**", "/knowledge-hub", "/knowledge-hub/**", "/tools/**", "/technicalguides/**", "/validators/**", "/node/**", "/faq/**"],
        content: {
          enableLlmsFullTxt: true,
          includePages: true,
          // Sidebar category pages are only lists of links to pages already in the index.
          includeGeneratedIndex: false,
          // Full URLs, so every link resolves from wherever an agent read the file.
          relativePaths: false,
          excludeRoutes: ["/search", "/live-samples/**"],
        },
      },
    ],
  ],
};

module.exports = config;
