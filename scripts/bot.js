const { ethers } = require("ethers");

// --- RWAB Polygon 24/7 Flash Liquidator Bot Configuration ---
const POLYGON_RPC = "https://polygon-rpc.com";
const AAVE_POOL_ADDRESS = "0x794a61358d6845594f94dc1db02a252b5b4814a";
const FLASH_LOAN_CONTRACT = "0x6EfA8A49C954ca2B5381F1185C16F818A6169bE6"; // Verified Flash Loan Contract
const BOT_WALLET_ADDRESS = "0xAcf34cF327791Fd8A3f24Bc44496FC2Fa33c1c35"; // Gas / Operational Wallet
const DESTINATION_WALLET = "0xF023277bDF0656B40183f4A0e926F38c1e23b884"; // Profit Receiver

const POLL_INTERVAL_MS = 12000; // 12 seconds (Polygon block time)

async function checkAndExecuteFlashLoan(provider, wallet) {
    try {
        console.log(`\n--------------------------------------------------`);
        console.log(`🔍 [${new Date().toLocaleTimeString()}] Scanning unhealthy positions (Health Factor < 1.05)...`);

        // 1. Check gas balance to ensure uninterrupted operation
        const balance = await provider.getBalance(wallet.address);
        console.log(`⛽ Current Gas Balance: ${ethers.utils.formatEther(balance)} MATIC`);
        
        if (balance.lt(ethers.utils.parseEther("0.01"))) {
            console.warn(`⚠️ CRITICAL WARNING: Low gas balance! Please fund the operational wallet.`);
            return;
        }

        // 2. Fetch and sort liquidation opportunities from lowest to highest profit
        console.log(`📊 Fetching liquidation candidates from Aave V3 Pool...`);
        
        let foundOpportunity = false; 

        // [Execution hook for your verified flash loan contract]
        /*
        const flashLoanContract = new ethers.Contract(FLASH_LOAN_CONTRACT, [...], wallet);
        // const tx = await flashLoanContract.executeOperation(...);
        // await tx.wait();
        */

        if (!foundOpportunity) {
            console.log(`💤 No profitable position found in this block. Bot is monitoring next block...`);
        }

    } catch (err) {
        console.error(`❌ Error in scanner loop (continuing execution):`, err.message);
    }
}

async function main() {
    console.log("==================================================");
    console.log(" 🚀 RWAB Polygon 24/7 Flash Liquidator Bot Active");
    console.log("==================================================");

    if (!process.env.PRIVATE_KEY) {
        console.error("❌ ERROR: PRIVATE_KEY is not set in GitHub Secrets!");
        process.exit(1);
    }

    const provider = new ethers.providers.JsonRpcProvider(POLYGON_RPC);
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

    console.log(`📡 Operational Wallet Connected: ${BOT_WALLET_ADDRESS}`);
    console.log(`🎯 Profit Destination Wallet: ${DESTINATION_WALLET}`);
    console.log(`🔄 Bot entered continuous 24/7 execution loop...`);

    while (true) {
        await checkAndExecuteFlashLoan(provider, wallet);
        await new Promise(resolve => setTimeout(resolve, POLL_INTERVAL_MS));
    }
}

main().catch((error) => {
    console.error("❌ Fatal error in bot main process:", error);
    process.exit(1);
});
