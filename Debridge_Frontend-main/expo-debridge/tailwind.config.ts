import { plugin } from "twrnc";

const secondary = "#2164A6";
const secondaryHeading = "#143C63";
const secondaryHeadingLight = "#D4E5F6";
export const primaryFeintColor = "#21A66444";
/** @type {import('tailwindcss').Config} */
module.exports = {
  //content: []  -- no need to scan files for React Native, twrnc works differently
  theme: {
    extend: {
      colors: {
        primary: "#21A664",
        primaryFeintColor,
        "primary-faint": "#21A66455",

        secondary: secondary,

        "light-primary": "#E5F9EE",
        "light-secondary": secondaryHeadingLight,

        "secondary-dark": secondary,
        "secondary-light": secondary,
        "secondary-light2": secondary,
        "secondary-light3": secondary,

        "primary-dark": "#21A664",
        //'#176947',
        "primary-light": "#21A664",
        //'#4DD18B',
        light: "#E5F9EE",

        primary2: {
          dark: "#4DD18B",
          light: "#176947",
        },
        page2: {
          dark: "#061A11",
          light: "#F7FAF8", // added light background color
        },
        page: {
          dark: "#061A11",
          light: "#F7FAF8", // added light background color
        },
        card: {
          dark: "#ffffff1a", // original value for light mode
          light: "#22222211", // example: semi-transparent dark card
        },
        dark: {
          dark: "#333333ff", // original value for dark mode
          light3: "#777", // original value for dark mode
          light: "#F0F0F0ff", // example: light gray for light mode
          light2: "#F0F0F0ff", // example: light gray for light mode
        },
        soft: {
          dark: "#d9d9d9", // original value for dark mode, alpha removed
          light: "#e5e5e5", // lighter soft for light mode, alpha removed
        },

        heading: {
          dark: "#E5F7EE",
          light3: "#F8FBFF",
          light: "#176947",
          light2: "#176947",

          // SECONDARY PALETTE (full set)
          secondary: secondaryHeading,
          "secondary-light": secondaryHeading,
          "secondary-light2": secondaryHeadingLight, //used by button primary
          "secondary-dark": secondaryHeading,
          "secondary-light3": secondaryHeadingLight,
        },

        paragraph: {
          dark: "#E0E0E0", // original value for dark mode
          light3: "#F2F2F2", // original value for dark mode
          light: "#333333", // example: dark text for light mode
          light2: "#333333", // example: dark text for light mode
        },
        "sub-paragraph": {
          dark: "#B0B0B0", // slightly lighter than paragraph dark
          light3: "#999", // slightly lighter than paragraph light
          light: "#666666", // slightly lighter than paragraph light
          light2: "#666666", // slightly lighter than paragraph light
        },
        muted: {
          dark: "#A0A0A0", // original value for dark mode
          light: "#B0B0B0", // example: slightly lighter muted for light mode
        },
        inverse: {
          dark: "#111111", // original value for dark mode
          light: "#FFFFFF", // white for text on dark backgrounds in light mode
        },
        accent: {
          dark: "#21A664", // original value for dark mode
          light: "#21A664", // same accent for both modes
        },
        success: {
          dark: "#21A664", // same as primary for dark mode
          light: "#21A664", // same as primary for light mode
        },
        error: {
          dark: "#FF4B4B", // a strong red for errors in dark mode
          light: "#FF4B4B", // same red for light mode
        },
        pending: "#FBBC05",
      },
      fontSize: {
        "3xs": "8px",
        "2xs": "10px",
        xs: "12px",
        "xs+": "13px",
        sm: "14px",
        "sm+": "15px",
        base: "16px",
        lg: "18px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "28px",
        "4xl": "32px",
        "5xl": "40px",
        "6xl": "48px",
        head: "30px",
      },
      fontFamily: {
        sans: ["Inter", "system-ui"],
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        // 😎 similar to `@apply`
        ".centered": `items-center justify-center`,
        ".container": `px-5`,
        ".font-regular": {
          fontFamily: "Inter_400Regular",
        },
        ".font-normal": {
          fontFamily: "Inter_400Regular",
        },
        ".font-regular-italic": {
          fontFamily: "Inter_400Regular_Italic",
        },
        ".font-normal-italic": {
          fontFamily: "Inter_400Regular_Italic",
        },
        ".font-medium-italic": {
          fontFamily: "Inter_500Medium_Italic",
        },
        ".font-medium": {
          fontFamily: "Inter_500Medium",
        },
        ".font-semibold": {
          fontFamily: "Inter_600SemiBold",
        },

        ".font-bold": {
          fontFamily: "Inter_700Bold",
        },

        ".font-bold-2": {
          fontFamily: "Poppins_700Bold",
        },

        ".font-extrabold": {
          fontFamily: "Inter_800ExtraBold",
        },
        ".font-extrabold-2": {
          fontFamily: "Poppins_800ExtraBold",
        },
        ".font-black-2": {
          fontFamily: "Poppins_900Black",
        },
        ".font-black": {
          fontFamily: "Inter_900Black",
        },
      });
    }),
  ],
};
//
