import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Navbar from '@/components/layout/navbar';
import ContentCard from '@/components/layout/content-card';
import Footer from '@/components/layout/footer';
import { Building2, Hammer, Users, Award, CheckCircle } from 'lucide-react';
import { supabasePublic } from '@/lib/supabase/public';
import { Service } from '@/lib/types';

export default async function ServicesPage() {
  const { data, error } = await supabasePublic
    .from('services')
    .select('*')
    .order('created_at', { ascending: true });
  if (error) throw new Error(error.message);
  const services = data as Service[];

  // Shown until the first service is added in the admin panel.
  const sampleServices = [
    {
      icon: Building2,
      title: 'Construction Services',
      description: 'Complete construction solutions from residential to large-scale commercial projects.',
      features: ['Residential Construction', 'Commercial Buildings', 'Infrastructure', 'Renovation'],
    },
    {
      icon: Hammer,
      title: 'Engineering Solutions',
      description: 'Professional engineering services with cutting-edge technology and expertise.',
      features: ['Structural Engineering', 'Civil Engineering', 'MEP Design', 'Site Planning'],
    },
    {
      icon: Users,
      title: 'Project Management',
      description: 'Comprehensive project management ensuring timely delivery and quality results.',
      features: ['Planning & Scheduling', 'Cost Management', 'Quality Control', 'Risk Management'],
    },
    {
      icon: Award,
      title: 'Consulting Services',
      description: 'Expert consulting to guide your projects from concept to successful completion.',
      features: ['Feasibility Studies', 'Design Review', 'Code Compliance', 'Value Engineering'],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive solutions for all your construction and engineering needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                <Card key={index} className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We bring years of experience, cutting-edge technology, and unwavering commitment to every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">15+ Years Experience</h3>
              <p className="text-gray-600">Proven track record of successful project delivery across various industries</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
              <p className="text-gray-600">Skilled professionals with expertise in all aspects of construction and engineering</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600">Committed to delivering the highest quality results on time and within budget</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get in touch with our team to discuss your requirements and receive a free consultation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Link href="/contact">Get Free Quote</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Link href="/projects">View Our Work</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}