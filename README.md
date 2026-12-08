# Smart Session Wallet

An Account Abstraction (AA) smart contract wallet built for **zkSync Era** using Solidity and Hardhat. This project implements programmable **Session Keys** for seamless, temporary dApp interactions alongside a **Social Recovery** mechanism to safeguard account ownership without relying on a single seed phrase.

---

## Key Features

- **Account Abstraction (`Account.sol` & `AccountFactory.sol`):** Custom smart contract account implementation with factory-based deterministic deployment.
- **Programmable Session Keys (`Session.sol`):** Generate temporary session keys with granular permissions and expiration limits, allowing users to execute transactions without signing every action with their primary key.
- **Guardian Social Recovery (`SocialRecovery.sol`):** Recover lost account access through a trusted network of guardians.
- **End-to-End Scripts:** Ready-to-use TypeScript scripts for deploying contracts, creating/revoking session keys, and executing session-based transfers.

---

## Project Structure

```text
├── code/
│   └── contracts/
│       ├── contracts/
│       │   ├── Account.sol           # Core smart account logic
│       │   ├── AccountFactory.sol    # Factory contract to deploy new accounts
│       │   ├── Session.sol           # Session key validation & management
│       │   └── SocialRecovery.sol    # Guardian-based recovery module
│       ├── deploy/
│       │   ├── deploy-factory.ts     # Deploys the AccountFactory contract
│       │   └── deploy-account.ts     # Deploys a new Smart Account instance
│       ├── scripts/
│       │   ├── create-session.ts     # Registers a new session key
│       │   ├── transfer-by-session.ts# Executes a transfer using a session key
│       │   └── delete-session.ts     # Revokes an active session key
│       ├── hardhat.config.ts         # Hardhat & zkSync compiler/network config
│       └── .env.sample               # Environment variable template
├── package.json                      # Workspace root configuration
└── README.md


Tech Stack
Smart Contracts: Solidity

Framework & Tooling: Hardhat, @matterlabs/hardhat-zksync-deploy, @matterlabs/hardhat-zksync-solc

SDK & Scripting: TypeScript, zksync-web3, ethers (v5)

Package Manager: Yarn Workspaces

Getting Started
1. Prerequisites
Node.js (v16+ recommended)

Yarn package manager

2. Installation
Clone the repository and install dependencies from the root directory:

Bash
git clone https://github.com/Anmol1841f/keypass-wallet
cd keypass-wallet
yarn install
3. Environment Setup
Navigate to code/contracts and create a .env file using the provided sample:

Bash
cd code/contracts
cp .env.sample .env
Update .env with your RPC URL and private keys (never commit your .env file).

4. Compile Contracts
Bash
yarn hardhat compile
Deployment & Usage
All deployment and interaction scripts are located inside code/contracts/:

Deploy Account Factory:

Bash
yarn hardhat deploy-zksync --script deploy-factory.ts
Deploy Smart Account:

Bash
yarn hardhat deploy-zksync --script deploy-account.ts
Manage & Use Session Keys:

Create a Session: yarn ts-node scripts/create-session.ts

Transfer via Session: yarn ts-node scripts/transfer-by-session.ts

Revoke a Session: yarn ts-node scripts/delete-session.ts

License
This project is licensed under the MIT License.