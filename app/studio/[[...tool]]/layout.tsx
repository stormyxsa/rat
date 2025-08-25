import { Html } from "next/document";
import { title } from "process";

export const metadata = {
    title: "Next.js",
    description: "Generated",
};

export default function RootLayout({
    children,
}: {
    children:React.ReactNode;
}) {
    return(
        <html lang="en">
        <body>{children}</body>
        </html>
    );
}