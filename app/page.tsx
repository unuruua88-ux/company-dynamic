import HeroSection from '@/components/ui/hero-section';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Building2, Users, Award, CheckCircle } from 'lucide-react';
import Navbar from '@/components/layout/navbar';
import ContentCard from '@/components/layout/content-card';
import Footer from '@/components/layout/footer';
import { supabasePublic } from '@/lib/supabase/public';
import { Project, Service } from '@/lib/types';

export default async function Home() {
  const [servicesRes, projectsRes] = await Promise.all([
    supabasePublic.from('services').select('*').order('created_at', { ascending: true }).limit(3),
    supabasePublic.from('projects').select('*').order('created_at', { ascending: false }).limit(3),
  ]);
  const services = (servicesRes.data ?? []) as Service[];
  const projects = (projectsRes.data ?? []) as Project[];

  // Samples are shown until real content is added in the admin panel.
  const sampleServices = [
    {
      icon: Building2,
      title: 'Construction',
      description: 'Full-scale construction projects from residential to commercial developments.',
    },
    {
      icon: Users,
      title: 'Consulting',
      description: 'Expert consulting services to guide your projects from concept to completion.',
    },
    {
      icon: Award,
      title: 'Project Management',
      description: 'Comprehensive project management ensuring timely and budget-friendly delivery.',
    },
  ];

  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '15+', label: 'Years Experience' },
    { number: '100%', label: 'Client Satisfaction' },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection
        subtitle="Building Tomorrow"
        title="Excellence in Every Project We Deliver"
        description="We are a leading construction and engineering company dedicated to delivering innovative solutions that exceed expectations. From concept to completion, we build with precision, quality, and integrity."
        primaryAction={{ text: 'View Our Projects', href: '/projects' }}
        secondaryAction={{ text: 'Learn More', href: '/services' }}
      />

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer comprehensive solutions across all phases of construction and development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ContentCard
                key={service.id}
                href={`/services/${service.slug}`}
                title={service.title}
                text={service.description}
                imageUrl={service.cover_image_url}
              />
            ))}
            {services.length === 0 && sampleServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover some of our most successful and innovative projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ContentCard
                key={project.id}
                href={`/projects/${project.slug}`}
                title={project.title}
                meta={[project.status, project.location].filter(Boolean).join(' • ')}
                text={project.description}
                imageUrl={project.cover_image_url}
              />
            ))}
            {projects.length === 0 && [1, 2, 3].map((project) => (
              <Card key={project} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="h-48 bg-gray-200">
                  <img
                    src={`https://images.pexels.com/photos/${1486222 + project}/pexels-photo-${1486222 + project}.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop`}
                    alt={`Project ${project}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle>Modern Office Complex</CardTitle>
                  <CardDescription>Commercial • New York</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    A state-of-the-art office complex featuring sustainable design and modern amenities.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/projects">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Next Project?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your requirements and get a free consultation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/contact">Get In Touch</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-gray-900">
              <Link href="/careers">Join Our Team</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}