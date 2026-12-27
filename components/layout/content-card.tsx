import Link from 'next/link';
import { Building2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ContentCardProps {
  href: string;
  title: string;
  meta?: string;
  text: string;
  imageUrl?: string | null;
}

export default function ContentCard({ href, title, meta, text, imageUrl }: ContentCardProps) {
  return (
    <Link href={href} className="block h-full">
      <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
        <div className="h-48 bg-gray-200 flex items-center justify-center">
          {imageUrl ? (
            <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
          ) : (
            <Building2 className="h-12 w-12 text-gray-400" />
          )}
        </div>
        <CardHeader>
          <CardTitle className="text-xl">{title}</CardTitle>
          {meta && <CardDescription>{meta}</CardDescription>}
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 line-clamp-3">{text}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
