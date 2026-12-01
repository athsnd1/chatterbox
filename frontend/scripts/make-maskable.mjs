import sharp from 'sharp'

const SIZE = 1024
const INNER = Math.round(SIZE * 0.7) // keeps the sparkles inside the safe zone

const src = 'public/logo.png'

// Background: your own artwork, stretched and blurred so the edges blend in
const bg = await sharp(src).resize(SIZE, SIZE).blur(40).toBuffer()

// Foreground: the original logo, scaled down
const inner = await sharp(src).resize(INNER, INNER).toBuffer()

await sharp(bg)
  .composite([{ input: inner, gravity: 'center' }])
  .png()
  .toFile('public/logo-maskable.png')

console.log('Created public/logo-maskable.png')