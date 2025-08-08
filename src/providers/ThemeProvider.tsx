"use client";

import {
  createTheme,
  ThemeProvider,
  ThemeOptions,
  responsiveFontSizes,
} from "@mui/material/styles";
import { Nunito } from "next/font/google";
import React from "react";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const themeOptions: ThemeOptions = {
  palette: {
    mode: "light",
    background: {
      default: "#FFFFFF",
      paper: "#F5F5F5",
    },
    success: {
      50: "#e8f5e9",
      100: "#c8e6c9",
      200: "#a5d6a7",
      300: "#81c784",
      400: "#66bb6a",
      500: "#4caf50", // main
      600: "#43a047",
      700: "#388e3c", // dark
      800: "#2e7d32",
      900: "#1b5e20",
      A100: "#b9f6ca",
      A200: "#69f0ae",
      A400: "#00e676",
      A700: "#00c853",
      light: "#81c784", // з success[300]
      main: "#4caf50", // з success[500]
      dark: "#388e3c", // з success[700]
      contrastText: "#ffffff", // для білого тексту на кнопках тощо
    },
  },
  typography: {
    fontFamily: nunito.style.fontFamily,
    h1: {
      fontSize: "2rem", // ~32px
      fontWeight: 700,
      [`@media (min-width:600px)`]: {
        fontSize: "2.5rem", // ~40px
      },
    },
    h2: {
      fontSize: "1.75rem", // ~28px
      fontWeight: 700,
      [`@media (min-width:600px)`]: {
        fontSize: "2rem", // ~32px
      },
    },
    h3: {
      fontSize: "1.5rem",
      fontWeight: 700,
      [`@media (min-width:600px)`]: {
        fontSize: "1.75rem",
      },
    },
    body1: {
      fontSize: "1rem", // ~16px
      [`@media (min-width:600px)`]: {
        fontSize: "1.125rem", // ~18px
      },
    },
    body2: {
      fontSize: "0.875rem", // ~14px
      [`@media (min-width:600px)`]: {
        fontSize: "1rem", // ~16px
      },
    },
  },
};

const theme = responsiveFontSizes(createTheme(themeOptions));

export default function MyThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
