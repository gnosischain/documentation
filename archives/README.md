# Archives

This folder holds documentation that is no longer published on
[docs.gnosischain.com](https://docs.gnosischain.com). Nothing under `archives/` is part of a
Docusaurus content path, so these pages do not build, do not appear in any sidebar, and are not
indexed by search. They are kept in the repository for historical reference only.

Treat every page in here as out of date. Contract addresses, client versions, RPC endpoints and
bridge instructions in archived pages have not been maintained and should not be acted on.

## What is archived

| Area | Why | Archived |
| --- | --- | --- |
| [uRamp](./uRamp/) | The uRamp app is no longer online: uramp.gnosis.io redirects to an archived page on gnosis.io | December 2026 |
| [Cookbook](./Cookbook/) | Cookbook, a smart contract marketplace, is no longer online | November 2026 |
| [Tellor](./Tellor/) | Tellor no longer lists Gnosis Chain | November 2026 |
| [DIA](./DIA/) | DIA has no maintained oracle on Gnosis Chain | November 2026 |
| [Safe Kits](./Safe%20Kits/) | The Safe section's overview and guides, built on Safe's Auth Kit, which Safe removed, on Relay Kit with Gelato, which Safe dropped on 1 September 2026, and on permissionless.js APIs that have since been removed | November 2026 |
| [Web3.js](./Web3.js/) | web3.js was sunset by ChainSafe in March 2025 | November 2026 |
| [CoW Swap Widget](./CoW%20Swap%20Widget/) | Built on CoW Protocol's widget examples, which are archived | November 2026 |
| [ZeroDev](./ZeroDev/) | Built on `@zerodev/waas`, which has not been updated since June 2024 and is no longer in ZeroDev's docs | November 2026 |
| [SupraOracles](./SupraOracles/) | Supra does not support Gnosis Chain: its price feeds no longer list Gnosis Chain or Chiado, and Supra VRF is on Chiado only | November 2026 |
| [Secret Network](./Secret%20Network/) | Secret's Confidential Computing Layer docs for EVM chains are offline, and its Gnosis Chain gateway has had no activity since it was deployed in July 2024 | November 2026 |
| [Pyth](./Pyth/) | Pyth no longer supports Gnosis Chain or Chiado | August 2026 |
| [Use Cases](./Use%20Cases/) | The use cases section, the developer overview (Building on Gnosis EEZ), the request for builders and the shared components table. The docs now cover Gnosis Chain plus a short Gnosis EEZ section | October 2026 |
| [Embed](./Embed/) | The Embed landing page and the three fintech component bundles. The 0-1 guides moved to Developer guides | October 2026 |
| [Updates](./Updates/) | The updates blog (announcements, core devs call notes, weekly recaps) is no longer published | September 2026 |
| [FAQ](./FAQ/) | Node FAQs and the Validators FAQ; the remaining FAQs live at `/faq` | September 2026 |
| [Optimism](./Optimism/) | Optimism on Gnosis (chain ID 300) was deprecated | March 2023 |
| [Truffle](./Truffle/) | Truffle was sunset by Consensys | 2023 |
| [Hashi](./Hashi/) | Hashi is no longer part of the Gnosis Chain stack | 2025 |
| [Shutter](./Shutter/) | Shutter is no longer part of the Gnosis Chain stack | 2025 |
| [Legacy Bridges UI](./Legacy%20Bridges%20UI/) | Superseded by the current bridge interface | — |

## Archiving a page

1. `git mv` the page (and any images it references) into a folder under `archives/`.
2. Add or update that folder's `README.md` so the page is listed with a one-line reason.
3. Add a redirect in `docusaurus.config.js` from the old route to the nearest live page, so
   inbound links do not 404.
4. Repoint any remaining internal links in `docs/` and `src/` at the live replacement.
