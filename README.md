# RWAB — Digital Asset Documentation and Evidence Registry

**Founder & Project Creator:** Rasool Radnezhad

**Network:** Polygon PoS Mainnet  
**Chain ID:** 137

**Token Name:** RWABackedToken  
**Token Symbol:** RWAB

---

## 1. Project Overview

RWAB is a blockchain-based digital asset documentation and evidence registry project operating on Polygon PoS.

The project focuses on organizing financial-flow documentation, preserving digital records, maintaining public technical references, and developing infrastructure for digital asset documentation and future tokenization.

RWAB uses separate smart contracts for token functionality, document registration, and on-chain value reporting. Each component has a distinct technical purpose and should be evaluated independently.

## 2. Founder and Official Project Profiles

**Founder:** Rasool Radnezhad

**Founder Profile:**  
https://ai.lounge.ai/@rasoolrwab

**Official RWAB Project Profile:**  
https://ai.lounge.ai/@rasoolrwab/rwab

**Official Website:**  
https://rwab-official.github.io/RWAB/

**GitHub Repository:**  
https://github.com/rwab-official/RWAB

**Official Project Email:**  
rasoolradnezhad9094@gmail.com

## 3. Financial Flow Documentation Disclosure

**Project-Declared Nominal Reference Value: EUR 23 Billion**

RWAB declares an aggregate nominal reference value of EUR 23 billion associated with financial-flow records and related documentation uploaded and referenced by the project.

This figure is a project-declared nominal reference value attributed to the documented financial flows. It is not presented as an independently verified financial asset valuation.

This figure is NOT:

- Cash held by RWAB.
- Bank deposits or available bank balances.
- Available or liquid cash reserves.
- Confirmed collateral.
- Independently verified assets.
- Token backing or guaranteed financial support.
- The market capitalization of RWAB.
- A guaranteed redemption or repayment obligation.

Uploading, preserving, or registering documents does not independently establish ownership, custody, availability, transferability, or legal entitlement to the referenced funds.

**Verification Status: PROJECT-DECLARED — PENDING INDEPENDENT VERIFICATION.**

Independent verification of the relevant records, ownership, financial status, legal rights, and valuation has not been established by this declaration.

## 4. RWAB Token and Market Price

**Token Name:** RWABackedToken  
**Token Symbol:** RWAB  
**Network:** Polygon PoS Mainnet  
**Chain ID:** 137

**Token Contract:**  
0x64d4eb4819E03D844DD6525c9899569271320243

**PolygonScan Token Page:**  
https://polygonscan.com/token/0x64d4eb4819E03D844DD6525c9899569271320243

The EUR 23 billion nominal financial-flow reference value does not determine, support, or guarantee the market price of RWAB.

The market price of RWAB is determined independently by market conditions, supply and demand, actual trading activity, market participation, and available liquidity.

No fixed token price, guaranteed market capitalization, guaranteed profit, minimum market price, redemption value, or guaranteed liquidity is promised.

The existence of a token contract does not establish the existence of independently verified financial backing.

## 5. On-Chain Documentation Registry

RWAB maintains a separate documentation registry contract on Polygon PoS Mainnet.

**Registry Contract:**  
0x33E1389c863e7Bc2fcF15396e02b61603C77CA07

**PolygonScan Contract Page:**  
https://polygonscan.com/address/0x33E1389c863e7Bc2fcF15396e02b61603C77CA07

**Documentation Package CID:**  
bafkreihalskuv7cnjlnohbdevwizvaj7c4px2yrdehq4aienwl2j3yixde

**Package SHA-256:**  
e05c954afc4d4adae38464ad919a813f171f7d622321e1c0208db2f49de11719

**Registration Transaction:**  
0xd9ba1a8b3ef66ee59257e5107c70299a8add98d2b13a28dc36c02ff461f6fc6d

**PolygonScan Transaction:**  
https://polygonscan.com/tx/0xd9ba1a8b3ef66ee59257e5107c70299a8add98d2b13a28dc36c02ff461f6fc6d

**Registration Event:**

`DocumentRegistered(string cid, bytes32 fileHash, uint256 timestamp)`

The registry is designed to record IPFS content identifiers (CIDs) and SHA-256 document fingerprints.

The successful registration transaction emitted the `DocumentRegistered` event containing the corresponding CID and SHA-256 fingerprint.

The recorded values can be inspected through the transaction receipt and the registry contract's read functions.

On-chain registration provides a technical reference for document integrity and registration history. It does not independently validate the truth, ownership, legal status, completeness, or financial value of the underlying documents.

The registration of a document fingerprint proves that the corresponding fingerprint was recorded on-chain. It does not, by itself, prove the authenticity or legal validity of the document's contents.

## 6. RWAB Reserve Oracle — On-Chain Value Reference

RWAB maintains a separate reserve-value oracle contract deployed on Polygon PoS Mainnet.

**Oracle Contract:**  
0xB34DC5d7d3EF3FD0C9baC046d097C54b9C1b1e19

**PolygonScan Contract Page:**  
https://polygonscan.com/address/0xB34DC5d7d3EF3FD0C9baC046d097C54b9C1b1e19

**Deployment Transaction:**  
0x3896813198dbbb25274d7d11b41fe82544e4fc4322881b67b35be51dec532c65

**PolygonScan Deployment Transaction:**  
https://polygonscan.com/tx/0x3896813198dbbb25274d7d11b41fe82544e4fc4322881b67b35be51dec532c65

### Reported On-Chain Data

- **Reported Value:** `23000000000`
- **Decimals:** `0`
- **Nonce:** `1`
- **Source Label:** `REAL_DATA`
- **Data Digest:** `0x706d12492558d161ac9183980f5d2db18277633fb34244e1abc87c61b8880614`
- **Updated At (Unix Timestamp):** `1796621695`
- **Owner / Updater:** `0x29c7e457644f9D5d744bf52455AA2ad85aA8BF50`

### Source Code Verification

The oracle source code is reported as verified on PolygonScan using Standard JSON Input.

The oracle provides an on-chain record of a reported value and its associated update metadata.

Its nonce, timestamp, source label, and data digest provide technical references for examining the recorded update.

The value `23000000000` is a raw on-chain value with zero decimals. Its currency or unit must be established from the contract implementation and supporting documentation before interpreting it as a monetary amount.

The `REAL_DATA` source label is a contract-reported classification. It does not, by itself, constitute independent verification of reserves, collateral, ownership, custody, or financial availability.

The oracle record must be assessed separately from the project's nominal financial-flow declarations and the RWAB token's market price.

The oracle contract and documentation registry are separate components with different technical purposes. Their records should be examined independently. No technical or financial relationship between these contracts should be assumed beyond what their verified implementations and on-chain records establish.

## 7. Separate Project Components

RWAB operates separate smart contracts for token functionality, document registration, and reserve-value reporting.

Each contract has a distinct technical purpose:

**RWAB Token Contract**  
Token supply, ownership, transfers, and token functionality.

**RWAB Documentation Registry**  
IPFS content identifiers and SHA-256 document fingerprints.

**RWAB Reserve Oracle**  
On-chain value reporting and update metadata.

These components provide independently inspectable blockchain records.

The existence of these contracts and their on-chain records does not, by itself, establish independently verified financial backing, legal ownership of referenced assets, or guaranteed token value.

## 8. Liquidity and Exchange Status

The availability of RWAB trading depends on actual market infrastructure.

An active trading pair, liquidity pool, sufficient liquidity, and tested swap route must be independently confirmed before exchange availability is described as active.

The project does not promise guaranteed liquidity or an ability to sell tokens at a predetermined price.

Token transfer functionality and the existence of a trading pair do not necessarily guarantee that every wallet, exchange, or swap interface can quote or execute a trade successfully.

## 9. Development Roadmap

- Maintain and improve the public documentation repository.
- Organize and preserve financial-flow records.
- Support independent review and verification of relevant documentation.
- Improve public token information and transparency.
- Develop digital asset documentation and tokenization infrastructure.
- Evaluate market access and liquidity infrastructure when feasible.

Roadmap items represent development objectives and should not be interpreted as completed services, guaranteed outcomes, or confirmed partnerships.

## 10. Risk and Transparency Statement

RWAB is a developing digital asset project.

All project-declared financial-flow reference values must be distinguished from independently verified assets, cash balances, reserves, collateral, and token market capitalization.

Blockchain records can provide evidence of transactions, contract states, and document fingerprints. They do not independently establish the truth of off-chain financial claims or the legal status and ownership of referenced assets.

Participation in or acquisition of RWAB tokens involves technical, market, liquidity, legal, regulatory, and other risks.

This repository is provided for public information and technical documentation. It does not constitute an offer of guaranteed returns, financial backing, redemption, or investment advice.

Users and reviewers should independently examine the relevant smart contracts, transaction records, supporting documents, and applicable legal information before relying on project statements.

## 11. Official Contact

**Founder & Project Creator:** Rasool Radnezhad

**Email:**  
rasoolradnezhad9094@gmail.com

**Website:**  
https://rwab-official.github.io/RWAB/

**GitHub:**  
https://github.com/rwab-official/RWAB

**AI Lounge Founder Profile:**  
https://ai.lounge.ai/@rasoolrwab

**AI Lounge Project Profile:**  
https://ai.lounge.ai/@rasoolrwab/rwab

---

**RWAB — Digital Asset Documentation and Evidence Registry Project**

Polygon PoS Mainnet | Chain ID 137
