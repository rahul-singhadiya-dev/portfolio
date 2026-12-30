export default function SystemLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main id="main-content" className="flex min-h-dvh flex-1 flex-col bg-background">
      {children}
    </main>
  );
}
