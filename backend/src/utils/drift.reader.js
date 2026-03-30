import web3 from '@solana/web3.js';
import bs58 from 'bs58';
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from '@solana/spl-token';
import { PerpMarkets, SpotMarkets, DriftClient, OrderType, PositionDirection, MarketType } from "@drift-labs/sdk";

class DriftReader {
    constructor(connection, wallet) {
        this.connection = connection;
        this.wallet = wallet;
    }

    async readCurrentCoinPrice(ctx) {
        // mainnet-beta, devnet
        for (const m of PerpMarkets['devnet'].slice(0, 1)) {
            const _oracleBuffer = await ctx.connection.getAccountInfo(m.oracle);
            const or = reader(_oracleBuffer.data);
            or.anchor_discriminator();
            const priceRaw = or.i64();
            const confidence = or.u64();
            const delay = or.i64();
            const hasData = or.bool();
            const seqTag = or.u8();
            const sequenceId = seqTag === 1 ? or.u64() : null;
            const OraclePrice = {
                price: Number(priceRaw) / 1e8,
                price_raw: priceRaw,
                confidence,
                delay,
                has_sufficient_number_of_data_points: hasData,
                sequence_id: sequenceId,
            };
            const price = Number(OraclePrice.price.toFixed(4));
            return { price, OraclePrice };
        }
    }

    async pnl(ctx, perp, vaultId) {
        const positions = await ctx._records.getPositions(vaultId);
        if (!positions || positions.length === 0) {
            return { pnl: 0, positions: [] };
        }

        let totalPnl = 0;
        const positionDetails = [];

        for (const position of positions) {
            const market = PerpMarkets['devnet'].find(m => m.marketIndex === position.marketIndex);
            if (!market) continue;

            const oraclePrice = await this.readCurrentCoinPrice(ctx);
            const currentPrice = oraclePrice.price;
            
            let positionPnl = 0;
            if (position.baseAssetAmount > 0) {
                // Long position
                positionPnl = (currentPrice - position.entryPrice) * Math.abs(position.baseAssetAmount);
            } else {
                // Short position
                positionPnl = (position.entryPrice - currentPrice) * Math.abs(position.baseAssetAmount);
            }

            totalPnl += positionPnl;
            positionDetails.push({
                marketIndex: position.marketIndex,
                baseAssetAmount: position.baseAssetAmount,
                entryPrice: position.entryPrice,
                currentPrice,
                pnl: positionPnl
            });
        }

        return { pnl: totalPnl, positions: positionDetails };
    }

    async getOpenOrders(ctx, vaultId) {
        const orders = await ctx._records.getOrders(vaultId);
        return orders ? orders.filter(order => order.status === 'open') : [];
    }

    async getPositionHistory(ctx, vaultId, limit = 100) {
        const history = await ctx._records.getPositionHistory(vaultId, limit);
        return history || [];
    }

    async getFundingRates(ctx, marketIndex) {
        const market = PerpMarkets['devnet'].find(m => m.marketIndex === marketIndex);
        if (!market) return null;

        // Get funding rate from oracle or drift state
        const fundingRate = await this._getCurrentFundingRate(ctx, marketIndex);
        return {
            marketIndex,
            fundingRate,
            nextFundingTime: Date.now() + 3600000, // 1 hour from now
            marketName: market.name
        };
    }

    async _getCurrentFundingRate(ctx, marketIndex) {
        // Simplified funding rate calculation
        // In production, this would query the actual funding rate from Drift
        return 0.0001; // 0.01% hourly funding rate
    }
}

export default DriftReader;