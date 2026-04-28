import { ethers } from "ethers";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function main() {
  console.log("🚀 Deploying Updated PredictionMarket Contract...");

  const rpc = process.env.RISE_RPC_URL || "https://testnet.riselabs.xyz";
  let pk = process.env.PRIVATE_KEY;
  if (!pk) { console.error("❌ PRIVATE_KEY não encontrado no .env"); process.exit(1); }
  if (!pk.startsWith("0x")) pk = "0x" + pk;

  const provider = new ethers.JsonRpcProvider(rpc, { chainId: 11155931, name: "rise" }, { staticNetwork: true });
  const wallet = new ethers.Wallet(pk, provider);
  console.log("📡 Deploying with:", await wallet.getAddress());

  // Carregar artefato compilado
  const artifactPath = join(__dirname, "..", "artifacts", "contracts", "PredictionMarket.sol", "PredictionMarket.json");
  const artifactRaw = readFileSync(artifactPath, "utf-8");
  const artifact = JSON.parse(artifactRaw);

  const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, wallet);
  console.log("📦 Deploying contract...");
  const contract = await factory.deploy();
  const deploymentTx = contract.deploymentTransaction();
  if (deploymentTx) await deploymentTx.wait();

  const addr = await contract.getAddress();
  console.log("✅ Deployed to:", addr);

  // Criar partidas de exemplo (30 dias de prazo)
  console.log("📅 Creating sample matches...");
  const deadline = Math.floor(Date.now() / 1000) + 86400 * 30;
  
  const tx1 = await contract.createMatch(1, deadline);
  await tx1.wait();
  console.log("✅ Match 1 created");
  
  const tx2 = await contract.createMatch(2, deadline);
  await tx2.wait();
  console.log("✅ Match 2 created");
  
  const tx3 = await contract.createMatch(3, deadline);
  await tx3.wait();
  console.log("✅ Match 3 created");

  console.log("\n" + "=".repeat(50));
  console.log("📋 DEPLOYMENT SUMMARY");
  console.log("=".repeat(50));
  console.log("Contract Address:", addr);
  console.log("Network: RISE Testnet (Chain ID: 11155931)");
  console.log("Explorer: https://testnet.riselabs.xyz/address/" + addr);
  console.log("\n💡 Next steps:");
  console.log("1. Copie o endereço acima");
  console.log("2. Atualize src/config/contract.ts");
  console.log("3. Recarregue o frontend e teste o depósito!");
  console.log("=".repeat(50));
}

main().catch(e => { console.error("❌", e); process.exit(1); });
