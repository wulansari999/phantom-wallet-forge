#!/usr/bin/env node

const { ethers } = require('ethers');
const fs = require('fs');
const { program } = require('commander');

program
  .name('phantom-forge')
  .description('Offline EVM-compatible Cryptocurrency Wallet Generator for Autonomous Agents and Humans.')
  .version('1.0.0');

program
  .command('generate')
  .description('Generate new wallets')
  .option('-c, --count <number>', 'Number of wallets to generate', '1')
  .option('-o, --output <path>', 'Output JSON file path', 'generated_wallets.json')
  .action((options) => {
    const count = parseInt(options.count, 10);
    if (isNaN(count) || count <= 0) {
      console.error('[!] Error: Count must be a positive integer.');
      process.exit(1);
    }

    console.log(`\n🚀 [PHANTOM FORGE] Forging ${count} EVM-compatible wallet(s) offline...`);
    
    const wallets = [];
    for(let i = 0; i < count; i++) {
        const wallet = ethers.Wallet.createRandom();
        wallets.push({
            id: i + 1,
            address: wallet.address,
            privateKey: wallet.privateKey,
            mnemonic: wallet.mnemonic.phrase
        });
    }

    try {
        fs.writeFileSync(options.output, JSON.stringify(wallets, null, 4));
        console.log(`✅ [SUCCESS] Generated ${count} wallet(s).`);
        console.log(`📂 [SAVED] Results securely saved to: ${options.output}`);
    } catch (err) {
        console.error(`[!] Failed to write file: ${err.message}`);
    }
  });

program.parse(process.argv);
