import { defineConfig } from '@playwright/test'

const desktop = { width: 1280, height: 720 }
const phone = { width: 390, height: 844 }

const video = (size) => ({
  mode: 'on',
  size,
  // Action labels are hidden because they spell out typed text, passwords included.
  show: { actions: { duration: 500, cursor: 'pointer', style: { title: 'display: none' } } },
})

export default defineConfig({
  testDir: process.env.J_TEST_DIR,
  outputDir: `${process.env.J_TEST_DIR}/raw`,
  reporter: [['list'], ['./reporter.js']],
  timeout: 60_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  workers: 3,
  use: {
    baseURL: process.env.J_TEST_URL,
    launchOptions: { slowMo: 150 }, // slow enough to follow in the video
    actionTimeout: 10_000,
  },
  projects: [
    { name: 'Desktop', grepInvert: /@mobile/, use: { viewport: desktop, video: video(desktop) } },
    {
      name: 'Mobile',
      grep: /@mobile/,
      use: { viewport: phone, isMobile: true, hasTouch: true, video: video(phone) },
    },
  ],
})
