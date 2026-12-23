import GithubIcon from "@/components/icons/github";
import XIcon from "@/components/icons/x";
import Logo from "@/components/ui/logo";
import type { Metadata } from "next";
import "./globals.css";
import { Toaster as RadixToaster } from "@/components/ui/toaster";
import { Toaster } from "sonner";
import Link from "next/link";

import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dingTalkFont = localFont({
  src: "../fonts/DingTalk_JinBuTi.ttf",
  variable: "--font-dingtalk",
});

const SITE_URL = "https://rmbg.hellokaton.me";
const title = "智能抠图 | 一键移除图片背景";
const description =
  "免费的在线智能抠图工具。上传一张图片，AI 会自动识别主体并移除背景，几步就能得到透明底图片，还能对比处理前后的效果再下载。全程在你的浏览器里完成，图片不会上传到服务器，不用注册，适合处理头像、商品图、证件照和海报素材。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico' }
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ],
    other: [
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
    ]
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: "website",
    url: "/",
    siteName: "智能抠图",
    locale: "zh_CN",
    title,
    description,
    images: "/og.png",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@hellokaton",
    title,
    description,
    images: "/og.png",
  },
};

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "智能抠图",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon.png`,
      founder: { "@type": "Person", name: "Katon", url: "https://hellokaton.me/" },
      sameAs: ["https://github.com/hellokaton", "https://x.com/hellokaton"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "智能抠图",
      url: `${SITE_URL}/`,
      inLanguage: "zh-CN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="zh">
      <body
        className={cn(
          geistSans.variable,
          geistMono.variable,
          dingTalkFont.variable,
          `flex min-h-screen flex-col bg-gray-100 text-gray-900 antialiased`,
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
        <header className="py-6 text-center">
          <Link href="/" className="inline-flex justify-center">
            <Logo />
          </Link>
        </header>

        <main className="grow overflow-hidden">{children}</main>
        <RadixToaster />
        <Toaster position="top-center" richColors />
        <footer className="mx-auto mt-14 flex w-full max-w-7xl items-center justify-between px-4 py-6 md:mt-0">
          <p className="text-xs text-gray-300 md:text-sm">
            背景移除由{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 underline transition hover:text-gray-900"
              href="https://github.com/imgly/background-removal-js"
            >
              @imgly/background-removal
            </a>{" "}
            提供
          </p>

          <div className="flex items-center gap-2 md:gap-3">
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-gray-250 bg-white px-2 py-1.5 text-xs text-gray-300 shadow transition hover:bg-white/75 md:rounded-xl md:px-4 md:text-sm"
              href="https://github.com/hellokaton/remove-bg"
            >
              <GithubIcon className="size-4" />
              GitHub
            </a>
            <a
              href="https://x.com/hellokaton"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-gray-250 bg-white px-2 py-1.5 text-xs text-gray-300 shadow transition hover:bg-white/75 md:rounded-xl md:px-4 md:text-sm"
            >
              <XIcon className="size-3" />
              Twitter
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
