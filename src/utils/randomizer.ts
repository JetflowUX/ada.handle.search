export interface Asset {
    name: string;
    policyId: string;
    quantity: string;
    image?: string;
    fingerprint: string;
}

export interface ProfileData {
    handle: string;
    address: string;
    avatar: string; // Made required
    balance: string; // New field
    stakePool: { // New field
        ticker: string;
        name: string;
        id: string;
    };
    assets: Asset[]; // New field
    metadata: {
        website?: string;
        twitter?: string;
        bio?: string;
    };
}

const BIO_TEMPLATES = [
    "Building the future of Cardano.",
    "NFT collector and enthusiast.",
    "Web3 developer exploring the ecosystem.",
    "Cardano maxxie since 2017.",
    "Digital artist and creator.",
    "DeFi degen farming yields.",
    "Running a stake pool for the community.",
    "Just here for the tech.",
    "Crypto native, exploring the metaverse.",
    "Loves CNFTs and community based projects.",
    "Validator and governance participant."
];

const WEBSITES = [
    "https://ada-handle.com",
    "https://cardanoscan.io",
    "https://jpg.store",
    "https://minswap.org",
    "https://sundaeswap.finance",
    "https://pool.pm",
    "https://indigo.protocol",
    "https://www.liqwid.finance/"
];

const STAKE_POOLS = [
    { ticker: "ADAP", name: "Cardano Pool" },
    { ticker: "LOVE", name: "Love Pool" },
    { ticker: "DIGI", name: "Digi Pool" },
    { ticker: "BLOOM", name: "Bloom Pool" },
    { ticker: "EVE", name: "Eve Pool" },
    { ticker: "CRFA", name: "Cardano Foundation" },
    { ticker: "OCG", name: "Oceanic Goulis" }
];

const ASSET_NAMES = ["SpaceBudz", "Clay Nation", "Deadpxlz", "Boss Cat", "Chilled Kongs", "Yummi Universe", "Pavia", "Cornucopias"];
const TOKEN_NAMES = ["MIN", "SUNDAE", "LQ", "WMT", "INDY", "SNEK", "HOSKY", "AGIX"];

export const generateRandomProfile = (handle: string): ProfileData => {
    // Ensure handle starts with $ if not present
    const displayHandle = handle.startsWith('$') ? handle : `$${handle}`;

    // Generate a random address-like string
    const randomChars = Array.from({ length: 2 }, () => Math.random().toString(36).substring(2, 15)).join('');
    const address = `addr1${randomChars}${Math.random().toString(36).substring(2, 10)}`;

    // Randomly optionally include metadata
    const hasWebsite = Math.random() > 0.3;
    const hasTwitter = Math.random() > 0.3;
    const hasBio = Math.random() > 0.1;

    // Guaranteed Avatar
    // Using robohash for consistent but unique avatars based on handle
    // varying sets to get different styles (set1=robots, set2=monsters, set4=kittens)
    const set = ['set1', 'set2', 'set4'][Math.floor(Math.random() * 3)];
    const avatar = `https://robohash.org/${handle}?set=${set}&bgset=bg1`;

    // Random Balance (0 to 1,000,000 ADA)
    const balance = (Math.random() * 100000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " ₳";

    // Random Stake Pool
    const pool = STAKE_POOLS[Math.floor(Math.random() * STAKE_POOLS.length)];
    const stakePool = {
        ...pool,
        id: `pool1${Math.random().toString(36).substring(2, 15)}`
    };

    // Random Assets (Mix of Tokens and NFTs)
    const assets: Asset[] = [];
    const numAssets = Math.floor(Math.random() * 8) + 2; // 2 to 10 assets

    for (let i = 0; i < numAssets; i++) {
        const isNFT = Math.random() > 0.4;
        const name = isNFT
            ? `${ASSET_NAMES[Math.floor(Math.random() * ASSET_NAMES.length)]} #${Math.floor(Math.random() * 10000)}`
            : TOKEN_NAMES[Math.floor(Math.random() * TOKEN_NAMES.length)];

        assets.push({
            name,
            policyId: Math.random().toString(36).substring(2, 15),
            quantity: isNFT ? "1" : Math.floor(Math.random() * 10000).toString(),
            fingerprint: `asset1${Math.random().toString(36).substring(2, 15)}`,
            image: isNFT ? `https://picsum.photos/seed/${Math.random()}/200` : undefined
        });
    }

    return {
        handle: displayHandle,
        address,
        avatar,
        balance,
        stakePool,
        assets,
        metadata: {
            website: hasWebsite ? WEBSITES[Math.floor(Math.random() * WEBSITES.length)] : undefined,
            twitter: hasTwitter ? `@${handle.replace('$', '')}_${Math.floor(Math.random() * 999)}` : undefined,
            bio: hasBio ? BIO_TEMPLATES[Math.floor(Math.random() * BIO_TEMPLATES.length)] : undefined
        }
    };
};
