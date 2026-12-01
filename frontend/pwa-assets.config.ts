import {
  defineConfig,
  minimal2023Preset,
} from '@vite-pwa/assets-generator/config'

export default defineConfig({
  preset: {
    ...minimal2023Preset,
    transparent: {
      ...minimal2023Preset.transparent,
      sizes: [64, 192, 512],
    },
    maskable: {
      ...minimal2023Preset.maskable,
      sizes: [192, 512],
    },
    apple: {
      ...minimal2023Preset.apple,
      sizes: [180],
    },
  },
  images: ['public/logo.png'],
})