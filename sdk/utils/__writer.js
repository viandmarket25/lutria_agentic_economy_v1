import bs58 from 'bs58';
import { Keypair, Connection, PublicKey, SystemProgram } from "@solana/web3.js";

export const writer = () => {
    const parts = [];
    return {
        string: (v) => {
            const buf = Buffer.from(v, "utf8");
            if (buf.length > 255) {
                throw new Error("String too long (max 255 bytes)");
            }
            parts.push(Buffer.from([buf.length]));
            parts.push(buf);
        },
        stringFixed: (v, len) => {
            const buf = Buffer.from(v, "utf8");
            if (buf.length > len) {
                throw new Error(`String too long (max ${len} bytes)`);
            }
            const out = Buffer.alloc(len);
            buf.copy(out, 0);
            parts.push(out);
        },
        bool: (v) => { parts.push(Buffer.from([v ? 1 : 0])); },
        u8: (v) => parts.push(Buffer.from([v])),
        u16: (v) => { const b = Buffer.alloc(2);
            b.writeUInt16LE(v);
            parts.push(b); },
        u32: (v) => { const b = Buffer.alloc(4);
            b.writeUInt32LE(v);
            parts.push(b); },
        u64: (v) => { const b = Buffer.alloc(8);
            b.writeBigUInt64LE(BigInt(v));
            parts.push(b); },
        i8: (v) => { const b = Buffer.alloc(1);
            b.writeInt8(v);
            parts.push(b); },
        i16: (v) => { const b = Buffer.alloc(2);
            b.writeInt16LE(v);
            parts.push(b); },
        i32: (v) => { const b = Buffer.alloc(4);
            b.writeInt32LE(v);
            parts.push(b); },
        i64: (v) => { const b = Buffer.alloc(8);
            b.writeBigInt64LE(BigInt(v));
            parts.push(b); },
        f32: (v) => { const b = Buffer.alloc(4);
            b.writeFloatLE(v);
            parts.push(b); },
        f64: (v) => { const b = Buffer.alloc(8);
            b.writeDoubleLE(v);
            parts.push(b); },
             u128: (v) => {
            const b = Buffer.alloc(16);
            let n = BigInt(v);
            // write 16 bytes little-endian manually
            for (let i = 0; i < 16; i++) {
                b[i] = Number(n & 0xFFn);
                n >>= 8n;
            }
            parts.push(b);
        },
        i128: (v) => {
            const b = Buffer.alloc(16);
            let n = BigInt(v);
            // Two's complement for negative numbers
            if (n < 0) {
                n = (1n << 128n) + n;
            }
            for (let i = 0; i < 16; i++) {
                b[i] = Number(n & 0xFFn);
                n >>= 8n;
            }
            parts.push(b);
        },
        bytes: (v) => { parts.push(Buffer.from(v)); },
        bytesFixed: (v, len) => {
            const b = Buffer.alloc(len);
            Buffer.from(v).copy(b, 0);
            parts.push(b);
        },
        pubkey: (v) => {
            const b = Buffer.alloc(32);
            if (typeof v === 'string') {
                const pubkey = new PublicKey(v);
                b.set(pubkey.toBuffer());
            } else {
                b.set(v.toBuffer());
            }
            parts.push(b);
        },
        build: () => {
            return Buffer.concat(parts);
        }
    };
};