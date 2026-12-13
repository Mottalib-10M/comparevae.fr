#!/usr/bin/env node
/** Vignettes 480 px des photos de vélos (cartes du catalogue) : public/photos/*.webp → public/photos/petit/. */
import sharp from 'sharp';
import { mkdirSync, readdirSync, existsSync } from 'node:fs';
const D = 'public/photos'; mkdirSync(`${D}/petit`, { recursive: true });
for (const f of readdirSync(D).filter((x) => x.endsWith('.webp'))) if (!existsSync(`${D}/petit/${f}`) || process.argv.includes('--tout')) await sharp(`${D}/${f}`).resize({ width: 480 }).webp({ quality: 72 }).toFile(`${D}/petit/${f}`);
