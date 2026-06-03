type OutstaticLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function OutstaticLayout({ children }: OutstaticLayoutProps) {
  return <div id="outstatic">{children}</div>;
}
