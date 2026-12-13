import type { Metadata } from 'next';
import './admin.css';

export const metadata: Metadata = { title: 'MGI admin', robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="admin">{children}</body>
    </html>
  );
}
