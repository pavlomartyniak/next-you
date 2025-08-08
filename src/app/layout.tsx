import { Nunito } from "next/font/google";
import "./globals.css";
import MyThemeProvider from "../providers/ThemeProvider";
import { Box } from "@mui/material";

const nunito = Nunito({
  subsets: ["latin"],
});
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${nunito.className} `}>
        <MyThemeProvider>
          <Box
            width="100vw"
            overflow="auto"
            position="fixed"
            minHeight="100dvh"
            bgcolor="background.paper"
          >
            {children}
          </Box>
        </MyThemeProvider>
      </body>
    </html>
  );
}
