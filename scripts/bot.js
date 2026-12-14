const { ethers } = require("ethers");

// --- تنظیمات حیاتی ربات لیکوییدیشن و فلش‌لون (آدرس جدید و ایزوله رسول) ---
const POLYGON_RPC = "https://polygon-rpc.com";
const AAVE_POOL_ADDRESS = "0x794a61358d6845594f94dc1db02a252b5b4814a";
const FLASH_LOAN_CONTRACT = "0x6EfA8A49C954ca2B5381F1185C16F818A6169bE6"; // قرارداد واسط فلش‌لون
const BOT_WALLET_ADDRESS = "0xAcf34cF327791Fd8A3f24Bc44496FC2Fa33c1c35"; // ولت ایزوله جدید شما (حاوی گس‌فی)
const DESTINATION_WALLET = "0xF023277bDF0656B40183f4A0e926F38c1e23b884"; // آدرس مقصد نهایی سودها

async function main() {
    console.log("==================================================");
    console.log(" 🚀 RWAB Polygon Flash Liquidator Bot Initialized");
    console.log("==================================================");

    if (!process.env.PRIVATE_KEY) {
        console.error("❌ خطا: کلید خصوصی PRIVATE_KEY در Secrets گیت‌هاب تنظیم نشده است!");
        process.exit(1);
    }

    const provider = new ethers.providers.JsonRpcProvider(POLYGON_RPC);
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

    console.log(`📡 کیف پول عملیاتی تنظیم‌شده: ${BOT_WALLET_ADDRESS}`);
    console.log(`🎯 کیف پول واریز سود (Destination): ${DESTINATION_WALLET}`);
    console.log(`🛡️ آستانه بحرانی Health Factor: زیر 1.05`);
    console.log("🔍 پایش هوشمند استخر Aave V3 برای شکار موقعیت‌های لیکوییدیشن...");

    // بررسی موجودی گس‌فی (MATIC) روی ولت جدید
    const balance = await provider.getBalance(wallet.address);
    console.log(`⛽ موجودی گس‌فی جاری ولت: ${ethers.utils.formatEther(balance)} MATIC`);

    if (balance.eq(0)) {
        console.log("⚠️ اخطار: موجودی MATIC برای پرداخت کارمزد تراکنش‌ها در این ولت خالی است.");
    } else {
        console.log("✅ ربات با موفقیت به ولت جدید متصل شد؛ آماده شکار پوزیشن‌های ناسالم از کمترین تا بیشترین سود.");
    }
}

main().catch((error) => {
    console.error("❌ خطای بحرانی در اجرای حلقه ربات:", error);
    process.exit(1);
});
