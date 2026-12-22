import {defineConfig} from '@playwright/test';
export default defineConfig({
 testDir:'./tests',testMatch:/\.e2e\.ts$/,workers:1,
 use:{baseURL:'http://127.0.0.1:5173',launchOptions:{
  executablePath:process.env.MATTER_CHROMIUM_PATH,
  args:process.env.MATTER_SOFTWARE_WEBGL==='1'?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']:[],
 }},
 webServer:{command:'npm run dev',url:'http://127.0.0.1:5173',reuseExistingServer:false},
});
