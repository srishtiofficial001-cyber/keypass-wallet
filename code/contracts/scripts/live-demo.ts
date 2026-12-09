import hre from "hardhat";
import { ethers } from "ethers";

async function main() {
  const provider = new ethers.BrowserProvider(hre.network.provider as any);
  const owner = await provider.getSigner(0);
  const sessionKeyUser = await provider.getSigner(1);
  const ownerAddr = await owner.getAddress();
  const sessionAddr = await sessionKeyUser.getAddress();

  console.log("==================================================");
  console.log("?? KEYPASS ACCOUNT ABSTRACTION WALLET - LIVE DEMO");
  console.log("==================================================");
  console.log("Owner Address      :", ownerAddr);
  console.log("Session Key Address:", sessionAddr);

  // 1. Deploy AccountFactory
  console.log("\n[1/4] Deploying AccountFactory...");
  const factoryArtifact = await hre.artifacts.readArtifact("AccountFactory");
  const accountArtifact = await hre.artifacts.readArtifact("Account");
  const dummyBytecodeHash = ethers.keccak256(accountArtifact.bytecode);

  const Factory = new ethers.ContractFactory(factoryArtifact.abi, factoryArtifact.bytecode, owner);
  const factory = await Factory.deploy(dummyBytecodeHash);
  await factory.waitForDeployment();
  console.log("? AccountFactory deployed at:", await factory.getAddress());

  // 2. Deploy Smart Account Wallet
  console.log("\n[2/4] Deploying Smart Contract Account...");
  const Account = new ethers.ContractFactory(accountArtifact.abi, accountArtifact.bytecode, owner);
  const account: any = await Account.deploy(ownerAddr);
  await account.waitForDeployment();
  const accountAddress = await account.getAddress();
  console.log("? Smart Account Wallet deployed at:", accountAddress);

  // 3. Create Session Key
  console.log("\n[3/4] Creating Session Key on Smart Account...");
  const txCreate = await account.createSession(sessionAddr, []);
  const receiptCreate = await txCreate.wait();
  console.log("? Session Key Created! Tx Hash:", receiptCreate?.hash);

  // 4. Delete / Revoke Session Key
  console.log("\n[4/4] Revoking Session Key...");
  const txDelete = await account.deleteSession(sessionAddr);
  const receiptDelete = await txDelete.wait();
  console.log("? Session Key Revoked! Tx Hash:", receiptDelete?.hash);

  console.log("\n==================================================");
  console.log("?? DEMO COMPLETED SUCCESSFULLY!");
  console.log("==================================================");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
