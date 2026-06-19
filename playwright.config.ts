import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './src/tests',
  reporter: 'html',
  projects: [
    {
      name: 'chromium',
    
      use: {
   //     baseURL: 'https://opensource-demo.orangehrmlive.com',
        browserName: 'chromium',
        headless: false,
        viewport: null,
        launchOptions: {
          args: ['--start-maximized']
        }

      }
    }
  ]
});