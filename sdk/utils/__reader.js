import bs58 from 'bs58';
import { Keypair, Connection, PublicKey, SystemProgram } from "@solana/web3.js";

export const reader = (buffer) => {
    let offset = 0;

    return {
        anchor_discriminator() {
            const slice = buffer.slice(offset, offset + 8);
            offset += 8;
            return slice;
        },

        u8() {
            const v = buffer.readUInt8(offset);
            offset += 1;
            return v;
        },

        i8() {
            const v = buffer.readUInt8(offset);
            offset += 1;
            return v;
        },

        u16() {
            const v = buffer.readUInt16LE(offset);
            offset += 2;
            return v;
        },

        i16() {
            const v = buffer.readInt16LE(offset);
            offset += 2;
            return v;
        },

        u32() {
            const v = buffer.readUInt32LE(offset);
            offset += 4;
            return v;
        },

        i32() {
            const v = buffer.readInt32LE(offset);
            offset += 4;
            return v;
        },

        u64() {
            const v = buffer.readBigUInt64LE(offset);
            offset += 8;
            return v;
        },

        i64() {
            const v = buffer.readBigInt64LE(offset);
            offset += 8;
            return v;
        },

        f32() {
            const v = buffer.readFloatLE(offset);
            offset += 4;
            return v;
        },

        f64() {
            const v = buffer.readDoubleLE(offset);
            offset += 8;
            return v;
        },

        bool() {
            const v = buffer.readUInt8(offset);
            offset += 1;
            return v === 1;
        },

        u128() {
            const lo = buffer.readBigUInt64LE(offset);
            const hi = buffer.readBigUInt64LE(offset + 8);
            offset += 16;
            return (hi << 64n) + lo;
        },

        i128() {
            const lo = buffer.readBigUInt64LE(offset);
            const hi = buffer.readBigInt64LE(offset + 8);
            offset += 16;
            return (hi << 64n) + lo;
        },


        bytes(len) {
            const v = buffer.slice(offset, offset + len);
            offset += len;
            return v;
        },

        string(len) {
            const v = buffer.toString('utf8', offset, offset + len);
            offset += len;
            return v;
        },

        pubkey() {
            const v = new PublicKey(buffer.slice(offset, offset + 32));
            offset += 32;
            return v;
        },

        remaining() {
            const v = buffer.slice(offset);
            offset = buffer.length;
            return v;
        }
    };
};