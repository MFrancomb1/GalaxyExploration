import Head from "next/head";
import NavBar from "./NavBar";
import { ReactNode } from "react";

interface Props {
  title?: string;
  children: ReactNode;
}

export default function Layout({ title, children }: Props) {
  const pageTitle = title ? `${title} | Galaxy Game` : "Galaxy Game";
  return (
    <div className="min-h-screen starfield text-slate-100">
      <Head>
        <title>{pageTitle}</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <NavBar />
      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
    </div>
  );
}
