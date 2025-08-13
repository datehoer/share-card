import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "分享网站 - Share Website",
	description: "一个功能强大的内容分享平台",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="zh-CN">
			<body className="antialiased bg-[var(--background)] text-[var(--foreground)] font-sans">
				{children}
			</body>
		</html>
	);
}
