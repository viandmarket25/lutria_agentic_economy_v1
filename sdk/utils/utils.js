import { Keypair, Connection, PublicKey, SystemProgram, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";
import bs58 from 'bs58';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID } from '@solana/spl-token';
import CONSTANTS from '../constants.js';
import { writer } from './__writer.js';
import { reader } from './__reader.js';
import BN from 'bn.js';
import * as UniqueNames from "unique-names-generator";
const { uniqueNamesGenerator, adjectives, colors, animals } = UniqueNames;

const uniqueNameGen = () => {
    const customConfig = {
        dictionaries: [adjectives, animals],
        separator: ` `,
        length: 2,
    };
    const shortName = uniqueNamesGenerator(customConfig);
    return `${shortName}${Math.floor(Math.random() * 10000)}`;
}

/**
 * Utility functions for big number handling
 */
const safeBigNumberToString = (value) => {
    if (value === null || value === undefined) return null;
    if (typeof value === 'object' && value.toString) return value.toString();
    return String(value);
}

const safeBigNumberToNumber = (value) => {
    if (value === null || value === undefined) return null;
    if (typeof value === 'object' && value.toNumber) return value.toNumber();
    return Number(value);
}

/**
 * Convert amount to 6 decimal places (for USDC)
 */
function decimal6(amount) {
    const str = amount.toString();
    // Split into whole + decimals
    const [whole, dec = ""] = str.split(".");
    // Pad decimals to 6 places
    const padded = (dec + "000000").slice(0, 6);
    // Combine and convert to bigint
    return BigInt(whole + padded);
}

function decimal9(amount) {
    const str = amount.toString();
    // Split into whole + decimals
    const [whole, dec = ""] = str.split(".");
    // Pad decimals to 6 places
    const padded = (dec + "000000000").slice(0, 9);
    // Combine and convert to bigint
    return BigInt(whole + padded);
}

// Convert a BigInt from decimal6 back to a decimal string (with 6 decimal places)
function fromDecimal6(scaled) {
    let s = scaled.toString();
    // Pad with leading zeros to ensure at least 6 digits for the fractional part
    while (s.length < 6) s = "0" + s;
    const whole = s.slice(0, -6) || "0";
    const fraction = s.slice(-6);
    return whole + "." + fraction;
}

// Convert a BigInt from decimal9 back to a decimal string (with 9 decimal places)
function fromDecimal9(scaled) {
    let s = scaled.toString();
    while (s.length < 9) s = "0" + s;
    const whole = s.slice(0, -9) || "0";
    const fraction = s.slice(-9);
    return whole + "." + fraction;
}

/**
 * Convert USDC amount to micro-units (6 decimals)
 */
function toMicroUsdc(amount) {
    return Math.floor(amount * 1000000);
}

/**
 * Convert micro-units to USDC amount
 */
function fromMicroUsdc(microAmount) {
    return microAmount / 1000000;
}

/**
 * Convert shares to micro-shares
 */
function toMicroShares(shares) {
    return Math.floor(shares * 1000000);
}

/**
 * Convert micro-shares to shares
 */
function fromMicroShares(microShares) {
    return microShares / 1000000;
}

/**
 * Convert price to x64 format
 */
function toPriceX64(price) {
    // Use BigInt to handle large numbers safely
    const priceScaled = Math.floor(price * 1e18); // Scale to avoid floating point issues
    const x64Factor = BigInt(2) ** BigInt(64);
    const priceBigInt = BigInt(priceScaled) * x64Factor / BigInt(1e18);
    return priceBigInt.toString(); // Return as string to avoid BN conversion issues
}

/**
 * Convert x64 format to price
 */
function fromPriceX64(priceX64) {
    const x64Factor = BigInt(2) ** BigInt(64);
    const priceBigInt = typeof priceX64 === 'string' ? BigInt(priceX64) : BigInt(priceX64.toString());
    return Number(priceBigInt * BigInt(1e18) / x64Factor) / 1e18;
}

/**
 * Convert x64 amount to 6-decimal USDC amount
 * x64 format has 19 decimal places, we want 6 decimal places
 */
function fromX64ToDecimal6(x64Value) {
    const x64Big = typeof x64Value === 'bigint' ? x64Value : BigInt(x64Value.toString());
    return x64Big >> BigInt(64);
}

/**
 * Multiply two x64 values and return result in x64 format
 */
function mulX64(a, b) {
    const aBig = typeof a === 'bigint' ? a : BigInt(a.toString());
    const bBig = typeof b === 'bigint' ? b : BigInt(b.toString());
    return (aBig * bBig) >> BigInt(64);
}

/**
 * Calculate allocation amount in USDC: baseAssetAmount * price
 * baseAssetAmount is in SOL (9 decimals), price is already in 6-decimal format (from Drift), result is in USDC (6 decimals)
 */
function calculateAllocationAmount(baseAssetAmount, price) {
    const baseAssetRaw = decimal9(baseAssetAmount);
    // price is already in 6-decimal format (micro-units), so no need to convert
    const priceRaw = BigInt(price);
    const allocationRaw = baseAssetRaw * priceRaw;
    // baseAssetRaw has 9 decimals, priceRaw has 6 decimals, so result has 15 decimals
    // We want result in 6 decimals, so divide by 10^9 to remove excess 9 decimals
    const allocation = allocationRaw / BigInt(10 ** 9);
    return allocation.toString();
}

/**
 * Calculate percentage change
 */
function calculatePercentageChange(oldValue, newValue) {
    if (oldValue === 0) return 0;
    return ((newValue - oldValue) / oldValue) * 100;
}

/**
 * Calculate PnL
 */
function calculatePnL(entryPrice, currentPrice, size, isLong = true) {
    const priceChange = currentPrice - entryPrice;
    const pnl = isLong ? priceChange * size : -priceChange * size;
    return pnl;
}

/**
 * Calculate PnL percentage
 */
function calculatePnLPercentage(entryPrice, currentPrice, isLong = true) {
    if (entryPrice === 0) return 0;
    const priceChange = (currentPrice - entryPrice) / entryPrice;
    return isLong ? priceChange * 100 : -priceChange * 100;
}

/**
 * Format number with commas
 */
function formatNumber(num, decimals = 2) {
    return num.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    });
}

/**
 * Format USDC amount
 */
function formatUsdc(amount, decimals = 2) {
    return `$${formatNumber(amount, decimals)}`;
}

/**
 * Format percentage
 */
function formatPercentage(percentage, decimals = 2) {
    const sign = percentage >= 0 ? '+' : '';
    return `${sign}${formatNumber(percentage, decimals)}%`;
}

/**
 * Sleep for specified milliseconds
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry function with exponential backoff
 */
async function retry(fn, maxRetries = 3, baseDelay = 1000) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            return await fn();
        } catch (error) {
            if (i === maxRetries - 1) throw error;

            const delay = baseDelay * Math.pow(2, i);
            console.log(`Retry ${i + 1}/${maxRetries} after ${delay}ms...`);
            await sleep(delay);
        }
    }
}

/**
 * Validate public key
 */
function isValidPublicKey(key) {
    try {
        new PublicKey(key);
        return true;
    } catch {
        return false;
    }
}

/**
 * Convert string to PublicKey
 */
function toPublicKey(key) {
    if (typeof key === 'string') {
        return new PublicKey(key);
    }
    return key;
}

/**
 * Get current timestamp in seconds
 */
function getCurrentTimestamp() {
    return Math.floor(Date.now() / 1000);
}

/**
 * Convert seconds to human readable time
 */
function formatDuration(seconds) {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
    return `${Math.floor(seconds / 86400)}d ${Math.floor((seconds % 86400) / 3600)}h`;
}

/**
 * Calculate slippage amount
 */
function calculateSlippage(amount, slippageBps) {
    return Math.floor(amount * (10000 - slippageBps) / 10000);
}

/**
 * Validate slippage (should be between 0 and 10000 bps)
 */
function validateSlippage(slippageBps) {
    return slippageBps >= 0 && slippageBps <= 10000;
}

/**
 * Convert basis points to percentage
 */
function bpsToPercentage(bps) {
    return bps / 100;
}

/**
 * Convert percentage to basis points
 */
function percentageToBps(percentage) {
    return Math.floor(percentage * 100);
}

export {
    calculateAllocationAmount,
    safeBigNumberToString,
    safeBigNumberToNumber,
    decimal6,
    decimal9,
    writer,
    reader,
    BN,
    toMicroUsdc,
    fromMicroUsdc,
    toMicroShares,
    fromMicroShares,
    toPriceX64,
    fromPriceX64,
    calculatePercentageChange,
    calculatePnL,
    calculatePnLPercentage,
    formatNumber,
    formatUsdc,
    formatPercentage,
    sleep,
    retry,
    isValidPublicKey,
    toPublicKey,
    getCurrentTimestamp,
    formatDuration,
    calculateSlippage,
    validateSlippage,
    bpsToPercentage,
    percentageToBps,
    uniqueNameGen,
    fromDecimal6,
    fromDecimal9,
};