import Footer from '@/components/layout/footer';
import Navbar from '@/components/layout/navbar';

interface PageShellProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

/** Navbar, blue page header and footer shared by the public pages. */
export default function PageShell({ title, subtitle, children }: PageShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 break-words">{title}</h1>
          {subtitle && <p className="text-xl text-blue-100 max-w-2xl mx-auto">{subtitle}</p>}
        </div>
      </section>
      <main className="flex-1 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
