export type WalletAssetNetworkBreakdown = {
  networkLabel: string;
  amountText: string;
  fiatApprox: string;
  networkCryptoName?: string;
  frozenFiatUsd?: string;
  processingFiatUsd?: string;
  collectibleFiatUsd?: string;
  collectEnabled?: boolean;
};

export type WalletAssetListRow = {
  id: string;
  displayName: string;
  symbol: string;
  cryptoName: string;
  multichain: boolean;
  amountText: string;
  fiatApprox: string;
  frozenFiatUsd?: string;
  processingFiatUsd?: string;
  collectibleFiatUsd?: string;
  networks?: WalletAssetNetworkBreakdown[];
  showSendCollect?: boolean;
  collectEnabled?: boolean;
};

export type WalletAssetAvailabilityDisplay = {
  available: string;
  processing: string;
  collectible: string;
};

const WALLET_CRYPTO_AMOUNT_SCALE = 12;
const WALLET_CRYPTO_DISPLAY_DECIMALS = 6;

export function parseFiatUsdToCents(display: string): number {
  const normalized = display.trim().replace(/^\$/, "").replace(/,/g, "").trim();
  if (!normalized) return 0;
  const [wholePart = "0", fractionPart = ""] = normalized.split(".");
  const whole = Number.parseInt(wholePart || "0", 10);
  const fracPadded = `${fractionPart}00`.slice(0, 2);
  const cents = Number.parseInt(fracPadded || "0", 10);
  return whole * 100 + cents;
}

export function formatFiatUsdDisplayFromCents(cents: number): string {
  const dollars = Math.floor(cents / 100);
  const frac = cents % 100;
  const groupedWhole = dollars.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const fracText = frac.toString().padStart(2, "0");
  return `$ ${groupedWhole}.${fracText}`;
}

export function formatFiatUsdDisplayFromApprox(display: string): string {
  return formatFiatUsdDisplayFromCents(parseFiatUsdToCents(display));
}

function parseDecimalToScaledUnits(raw: string): number {
  const normalized = raw.trim().replace(/,/g, "");
  if (!normalized) return 0;
  const [wholePart = "0", fractionPart = ""] = normalized.split(".");
  const whole = Number.parseInt(wholePart || "0", 10);
  const fracPadded = `${fractionPart}${"0".repeat(WALLET_CRYPTO_AMOUNT_SCALE)}`.slice(
    0,
    WALLET_CRYPTO_AMOUNT_SCALE,
  );
  const frac = Number.parseInt(fracPadded || "0", 10);
  return whole * 10 ** WALLET_CRYPTO_AMOUNT_SCALE + frac;
}

function roundScaledUnitsToDisplayPrecision(units: number): number {
  if (units === 0) return 0;
  const trimScale = WALLET_CRYPTO_AMOUNT_SCALE - WALLET_CRYPTO_DISPLAY_DECIMALS;
  if (trimScale <= 0) return units;
  const step = 10 ** trimScale;
  return Math.round(units / step) * step;
}

function formatGroupedTrimmedAmount(decimal: string): string {
  const [whole, frac] = decimal.split(".");
  const groupedWhole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return frac ? `${groupedWhole}.${frac}` : groupedWhole;
}

function formatScaledUnitsToDecimal(
  units: number,
  maxFractionDigits = WALLET_CRYPTO_AMOUNT_SCALE,
): string {
  if (units === 0) return "0";
  const base = 10 ** WALLET_CRYPTO_AMOUNT_SCALE;
  const whole = Math.floor(units / base);
  const frac = units % base;
  if (frac === 0) return String(whole);
  const cap = Math.min(maxFractionDigits, WALLET_CRYPTO_AMOUNT_SCALE);
  let fracText = frac.toString().padStart(WALLET_CRYPTO_AMOUNT_SCALE, "0").slice(0, cap);
  fracText = fracText.replace(/0+$/, "");
  return fracText ? `${whole}.${fracText}` : String(whole);
}

export function parseWalletCryptoAmountText(
  amountText: string,
): { amount: string; symbol: string } | null {
  const match = /^([\d,]+(?:\.\d+)?)\s+(\S.+)$/.exec(amountText.trim());
  if (!match) return null;
  return {
    amount: match[1]!.replace(/,/g, ""),
    symbol: match[2]!.trim(),
  };
}

export function walletFiatCentsToCryptoAmount(
  amountText: string,
  fiatPortionCents: number,
  totalFiatCents: number,
): string {
  const parsed = parseWalletCryptoAmountText(amountText);
  if (!parsed) return amountText.trim().split(/\s+/)[0] ?? amountText;
  if (totalFiatCents === 0 || fiatPortionCents === 0) {
    return formatGroupedTrimmedAmount("0");
  }
  const totalCryptoUnits = parseDecimalToScaledUnits(parsed.amount);
  const portionUnits = Math.floor((totalCryptoUnits * fiatPortionCents) / totalFiatCents);
  const rounded = roundScaledUnitsToDisplayPrecision(portionUnits);
  const decimal = formatScaledUnitsToDecimal(rounded, WALLET_CRYPTO_DISPLAY_DECIMALS);
  return formatGroupedTrimmedAmount(decimal);
}

export function resolveWalletAssetAvailableCents(
  row: Pick<
    WalletAssetListRow,
    "fiatApprox" | "frozenFiatUsd" | "processingFiatUsd" | "collectibleFiatUsd"
  >,
): number {
  const totalCents = parseFiatUsdToCents(row.fiatApprox);
  const frozenCents = row.frozenFiatUsd ? parseFiatUsdToCents(row.frozenFiatUsd) : 0;
  const processingCents = row.processingFiatUsd
    ? parseFiatUsdToCents(row.processingFiatUsd)
    : 0;
  const collectibleCents = row.collectibleFiatUsd
    ? parseFiatUsdToCents(row.collectibleFiatUsd)
    : 0;
  const deductions = frozenCents + processingCents + collectibleCents;
  return totalCents > deductions ? totalCents - deductions : 0;
}

export function resolveWalletAssetAvailabilityDisplay(
  row: Pick<
    WalletAssetListRow,
    | "amountText"
    | "fiatApprox"
    | "frozenFiatUsd"
    | "processingFiatUsd"
    | "collectibleFiatUsd"
  >,
): WalletAssetAvailabilityDisplay {
  const totalFiatCents = parseFiatUsdToCents(row.fiatApprox);
  const processingCents = row.processingFiatUsd
    ? parseFiatUsdToCents(row.processingFiatUsd)
    : 0;
  const collectibleCents = row.collectibleFiatUsd
    ? parseFiatUsdToCents(row.collectibleFiatUsd)
    : 0;
  const availableCents = resolveWalletAssetAvailableCents(row);

  return {
    available: walletFiatCentsToCryptoAmount(row.amountText, availableCents, totalFiatCents),
    processing: walletFiatCentsToCryptoAmount(row.amountText, processingCents, totalFiatCents),
    collectible: walletFiatCentsToCryptoAmount(row.amountText, collectibleCents, totalFiatCents),
  };
}

export function formatWalletAssetsTotalFiatDisplay(
  rows: readonly Pick<WalletAssetListRow, "fiatApprox">[],
): string {
  const totalCents = rows.reduce(
    (sum, row) => sum + parseFiatUsdToCents(row.fiatApprox),
    0,
  );
  return formatFiatUsdDisplayFromCents(totalCents);
}

/** Same mock rows as work-cregis-desktop `walletAssetsMockData.ts`. */
export const WALLET_ASSETS_LIST_ROWS: readonly WalletAssetListRow[] = [
  {
    id: "btc",
    displayName: "Bitcoin",
    symbol: "BTC",
    cryptoName: "eds-btc-bitcoin",
    multichain: true,
    amountText: "0.278 BTC",
    fiatApprox: "$30,638.35",
    frozenFiatUsd: "$100",
    networks: [
      {
        networkLabel: "Bitcoin",
        amountText: "0.178 BTC",
        fiatApprox: "$19,628.35",
        networkCryptoName: "eds-btc-bitcoin",
        collectibleFiatUsd: "$50",
        collectEnabled: true,
      },
      {
        networkLabel: "BNB Smart Chain",
        amountText: "0.1 BTC",
        fiatApprox: "$11,010.00",
        networkCryptoName: "eds-bnb-binance coin",
        collectEnabled: false,
      },
    ],
  },
  {
    id: "eth",
    displayName: "Ethereum",
    symbol: "ETH",
    cryptoName: "eds-eth-ethereum",
    multichain: true,
    amountText: "109.1 ETH",
    fiatApprox: "$328,508.84",
    networks: [
      {
        networkLabel: "Ethereum Mainnet",
        amountText: "100 ETH",
        fiatApprox: "$301,200.00",
        networkCryptoName: "Ethereum Mainnet",
        collectibleFiatUsd: "$3",
        collectEnabled: true,
      },
      {
        networkLabel: "Mantel",
        amountText: "0 ETH",
        fiatApprox: "$0.00",
        networkCryptoName: "Mantel Network",
        collectEnabled: false,
      },
      {
        networkLabel: "Arbitrum One",
        amountText: "9.1 ETH",
        fiatApprox: "$27,308.84",
        networkCryptoName: "Arbitrum One",
        collectibleFiatUsd: "$1,200",
        collectEnabled: true,
      },
      {
        networkLabel: "Avalanche C",
        amountText: "0 ETH",
        fiatApprox: "$0.00",
        networkCryptoName: "eds-avax-avalanche",
        collectEnabled: false,
      },
      {
        networkLabel: "BNB Smart Chain",
        amountText: "0 ETH",
        fiatApprox: "$0.00",
        networkCryptoName: "eds-bnb-binance coin",
        collectEnabled: false,
      },
    ],
  },
  {
    id: "ton",
    displayName: "Toncoin",
    symbol: "TON",
    cryptoName: "eds-ton-toncoin",
    multichain: false,
    amountText: "0 TON",
    fiatApprox: "$0.00",
    showSendCollect: true,
    collectEnabled: true,
  },
  {
    id: "mnt",
    displayName: "Mantle",
    symbol: "MNT",
    cryptoName: "eds-mnt-mantle",
    multichain: true,
    amountText: "150,000 MNT",
    fiatApprox: "$150,029.25",
    networks: [
      {
        networkLabel: "Mantle",
        amountText: "150,000 MNT",
        fiatApprox: "$150,029.25",
        networkCryptoName: "Mantel Network",
        collectEnabled: false,
      },
    ],
  },
  {
    id: "xlm",
    displayName: "Stellar Lumens",
    symbol: "XLM",
    cryptoName: "eds-xlm-stellar",
    multichain: false,
    amountText: "0 XLM",
    fiatApprox: "$0.00",
    showSendCollect: true,
    collectEnabled: false,
  },
  {
    id: "deep",
    displayName: "DeepBook",
    symbol: "DEEP",
    cryptoName: "eds-deep-deepbook protocol",
    multichain: false,
    amountText: "52,268.306 DEEP",
    fiatApprox: "$18,896.88",
    processingFiatUsd: "$1,500",
    showSendCollect: true,
    collectEnabled: false,
  },
  {
    id: "xrp",
    displayName: "XRP",
    symbol: "XRP",
    cryptoName: "eds-xrp-xrp-ledger",
    multichain: false,
    amountText: "0 XRP",
    fiatApprox: "$0.00",
    showSendCollect: true,
    collectEnabled: false,
  },
];