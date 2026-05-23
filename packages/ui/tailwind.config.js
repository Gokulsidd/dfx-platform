import sharedConfig from "@dfx/config/tailwind";

/** @type {import('tailwindcss').Config} */
export default {
  ...sharedConfig,
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
}
