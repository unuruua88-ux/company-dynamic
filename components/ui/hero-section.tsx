import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description: string;
  primaryAction?: {
    text: string;
    href: string;
  };
  secondaryAction?: {
    text: string;
    href: string;
  };
  backgroundImage?: string;
}

export default function HeroSection({
  title,
  subtitle,
  description,
  primaryAction,
  secondaryAction,
  backgroundImage = 'https://images.pexels.com/photos/1586298/pexels-photo-1586298.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop'
}: HeroSectionProps) {
  return (
    <div className="relative min-h-[600px] lg:min-h-[700px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt="Hero background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-3xl">
          <p className="text-lg font-medium text-blue-300 mb-4">{subtitle}</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            {title}
          </h1>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            {primaryAction && (
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link href={primaryAction.href} className="flex items-center space-x-2">
                  <span>{primaryAction.text}</span>
                  <ArrowRight size={20} />
                </Link>
              </Button>
            )}
            
            {secondaryAction && (
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-gray-900">
                <Link href={secondaryAction.href} className="flex items-center space-x-2">
                  <Play size={20} />
                  <span>{secondaryAction.text}</span>
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}