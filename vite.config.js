// SPDX-FileCopyrightText: 2026 Antón Gómez López
//
// SPDX-License-Identifier: MIT

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  // The SSR bundle is only used at build time to prerender HTML; it doesn't
  // need its own copy of public/.
  build: isSsrBuild ? { copyPublicDir: false } : {},
}))
