import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#050816",
                surface: "#0F172A",
                primary: {
                    DEFAULT: "#3B82F6",
                    foreground: "#FFFFFF",
                },
                secondary: {
                    DEFAULT: "#8B5CF6",
                    foreground: "#FFFFFF",
                },
                success: "#22C55E",
                warning: "#F59E0B",
                error: "#EF4444",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
            },
        },
    },
    plugins: [],
};
export default config;
