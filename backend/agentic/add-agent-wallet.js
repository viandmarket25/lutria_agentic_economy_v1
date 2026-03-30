import fs from 'fs';
import path from 'path';

// Path to agent-wallets.json
const __dirname = path.dirname(new URL(import.meta.url).pathname);
const WALLET_FILE = path.resolve(__dirname, 'agent-wallets.json');

// Wallet data for agent 378677
const agent378677Wallet = {
  "378677": {
    "publicKey": "G4RHrw9bozbEGjxmfFAgxz2FfeQKchJEjAvW4emAKFem",
    "encryptedSecret": {
      "version": 1,
      "salt": "d8d99c86aebbe21888e420ee6a4c9faf",
      "iv": "e3fc38072e568917d7faabb3667c9f70",
      "tag": "fc22333b9b83ad63702d5df45bc4c0ec",
      "data": "b1011d17e76983b1a41053d70a734669d506477a42106c4abc1ef9df5cbccaca69a6dddf4ac61bcacf41c9923976b7de79ab5c213388c7edfa3da9b47fe1215f52cbb5e5464c736b9ce63f0e42ebfb28eefb6794da1c534f"
    },
    "createdAt": "2026-03-08T03:32:24.393Z"
  }
};

// Read existing wallets
let existingWallets = {};
try {
  if (fs.existsSync(WALLET_FILE)) {
    const fileContent = fs.readFileSync(WALLET_FILE, 'utf8');
    existingWallets = JSON.parse(fileContent);
  }
} catch (error) {
  console.error('Error reading wallet file:', error);
  process.exit(1);
}

// Add the new wallet
const updatedWallets = {
  ...existingWallets,
  ...agent378677Wallet
};

// Write back to file
try {
  fs.writeFileSync(WALLET_FILE, JSON.stringify(updatedWallets, null, 2));
  console.log('Successfully added wallet for agent 378677');
  console.log(`Updated wallet file: ${WALLET_FILE}`);
  console.log(`Total wallets: ${Object.keys(updatedWallets).length}`);
} catch (error) {
  console.error('Error writing wallet file:', error);
  process.exit(1);
}
