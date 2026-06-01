/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        vui: {
          navy: "#00658f",
          navyDark: "#004f73",
          orange: "#ff6600",
          orangeDark: "#f05200",
          sky: "#27c7ee",
          skyLight: "#d8f7ff",
          cyan: "#13c7d8",
          yellow: "#ffc400",
          green: "#20bf55",
          red: "#ef233c",
          blue: "#2078f4",
          ink: "#17324d",
          muted: "#55708c",
          cream: "#fff8e6",
          line: "#b9ecf7"
        },
        ibm: {
          blue: "#0f62fe",
          blueHover: "#0050e6",
          blueDark: "#002d9c",
          ink: "#161616",
          muted: "#525252",
          subtle: "#8c8c8c",
          canvas: "#ffffff",
          surface: "#f4f4f4",
          line: "#e0e0e0",
          success: "#24a148",
          warning: "#f1c21b",
          error: "#da1e28"
        }
      },
      fontFamily: {
        plex: ["IBM Plex Sans", "Helvetica Neue", "Arial", "sans-serif"]
      },
      boxShadow: {
        focus: "0 0 0 3px rgba(255, 196, 0, 0.45)",
        vui: "0 14px 32px rgba(0, 101, 143, 0.18)"
      }
    }
  },
  plugins: []
};
