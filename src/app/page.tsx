import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Check,
  Star,
  Shield,
  FileText,
  Users,
  Scale,
  ArrowRight,
  Facebook,
  Twitter,
  Linkedin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function SeveranceGuardLanding() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">SeveranceGuard</span>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="#services"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Services
              </Link>
              <Link
                href="#testimonials"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Success Stories
              </Link>
              <Link
                href="#pricing"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Resources
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                className="hidden md:inline-flex text-gray-300 hover:text-white hover:bg-gray-800"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-emerald-900/50 text-emerald-300 hover:bg-emerald-900/50 border-emerald-700">
              ⚖️ Trusted by 10,000+ Employees Nationwide
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Get the
              <span className="text-emerald-400"> Severance</span>
              <br />
              You Deserve
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Recently laid off? Don&apos;t accept your first severance offer. Our expert team has
              helped thousands of employees secure better packages, with an average increase of 40%
              over initial offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                Free Case Review
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white bg-transparent"
              >
                <Phone className="mr-2 w-4 h-4" />
                Call (555) 123-4567
              </Button>
            </div>
            <div className="mt-8 text-sm text-gray-400">
              <p>⏰ Available 24/7 • 💬 Free initial consultation • 🏆 No win, no fee</p>
            </div>
            <div className="mt-12">
              <Image
                src="/placeholder.svg?height=400&width=800"
                alt="Legal consultation meeting"
                width={800}
                height={400}
                className="rounded-lg shadow-2xl mx-auto border border-gray-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-20 bg-gray-900"
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How We Help You Win</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Our comprehensive approach ensures you get every dollar you&apos;re entitled to
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-emerald-900/50 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-emerald-400" />
                </div>
                <CardTitle className="text-white">Package Analysis</CardTitle>
                <CardDescription className="text-gray-400">
                  Expert review of your severance agreement to identify gaps and opportunities
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-900/50 rounded-lg flex items-center justify-center mb-4">
                  <Scale className="w-6 h-6 text-blue-400" />
                </div>
                <CardTitle className="text-white">Legal Negotiation</CardTitle>
                <CardDescription className="text-gray-400">
                  Professional negotiation with your former employer to maximize your package
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-900/50 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-purple-400" />
                </div>
                <CardTitle className="text-white">Expert Support</CardTitle>
                <CardDescription className="text-gray-400">
                  Dedicated team of employment lawyers and negotiation specialists
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-900/50 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-orange-400" />
                </div>
                <CardTitle className="text-white">Fast Results</CardTitle>
                <CardDescription className="text-gray-400">
                  Most cases resolved within 2-3 weeks with improved severance terms
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-20 bg-gray-800"
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Real People, Real Results
            </h2>
            <p className="text-xl text-gray-300">
              See how we&apos;ve helped others secure better severance packages
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gray-900 border-gray-700">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">
                  &quot;SeveranceGuard helped me increase my severance from 2 weeks to 6 months pay
                  plus extended benefits. They made a stressful situation so much easier to
                  handle.&quot;
                </p>
                <div className="flex items-center">
                  <Image
                    src="/placeholder.svg?height=40&width=40"
                    alt="Jennifer M."
                    width={40}
                    height={40}
                    className="rounded-full mr-3"
                  />
                  <div>
                    <p className="font-semibold text-white">Jennifer M.</p>
                    <p className="text-sm text-gray-400">Former Marketing Director</p>
                    <p className="text-sm text-emerald-400">+$45,000 increase</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-700">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">
                  &quot;I was offered a basic package, but SeveranceGuard found issues with how my
                  termination was handled. They negotiated a much better deal stock vesting
                  acceleration.&quot;
                </p>
                <div className="flex items-center">
                  <Image
                    src="/placeholder.svg?height=40&width=40"
                    alt="David R."
                    width={40}
                    height={40}
                    className="rounded-full mr-3"
                  />
                  <div>
                    <p className="font-semibold text-white">David R.</p>
                    <p className="text-sm text-gray-400">Former Software Engineer</p>
                    <p className="text-sm text-emerald-400">+$78,000 increase</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-700">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">
                  &quot;The team was compassionate and professional during a difficult time. They
                  secured me 8 months of severance plus career transition support. Highly
                  recommend!&quot;
                </p>
                <div className="flex items-center">
                  <Image
                    src="/placeholder.svg?height=40&width=40"
                    alt="Maria S."
                    width={40}
                    height={40}
                    className="rounded-full mr-3"
                  />
                  <div>
                    <p className="font-semibold text-white">Maria S.</p>
                    <p className="text-sm text-gray-400">Former Operations Manager</p>
                    <p className="text-sm text-emerald-400">+$52,000 increase</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="py-20 bg-gray-900"
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple, Fair Pricing</h2>
            <p className="text-xl text-gray-300">
              Only pay when we successfully improve your severance package
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="bg-gray-800 border-gray-700 hover:border-emerald-500 transition-colors">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-white">Free Consultation</CardTitle>
                <CardDescription className="text-gray-400">Initial case review</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">$0</span>
                  <span className="text-gray-400">/consultation</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">30-minute consultation</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">Package assessment</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">Strategy recommendations</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">No obligation</span>
                  </li>
                </ul>
                <Button
                  className="w-full mt-8 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                  variant="outline"
                >
                  Schedule Now
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-emerald-500 relative">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-emerald-600 text-white">
                Most Popular
              </Badge>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-white">Success Fee</CardTitle>
                <CardDescription className="text-gray-400">Pay only when we win</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">25%</span>
                  <span className="text-gray-400"> of increase</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">Full negotiation service</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">Legal document review</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">Direct employer communication</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">No upfront costs</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">Money-back guarantee</span>
                  </li>
                </ul>
                <Button className="w-full mt-8 bg-emerald-600 hover:bg-emerald-700 text-white">
                  Get Started
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700 hover:border-emerald-500 transition-colors">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-white">Hourly Consultation</CardTitle>
                <CardDescription className="text-gray-400">For complex cases</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">$350</span>
                  <span className="text-gray-400">/hour</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">Senior attorney consultation</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">Complex case analysis</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">Discrimination claims</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">Executive-level packages</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-gray-300">Litigation support</span>
                  </li>
                </ul>
                <Button
                  className="w-full mt-8 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                  variant="outline"
                >
                  Contact Us
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-900 to-emerald-700">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Don&apos;t Leave Money on the Table
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Your severance package is often negotiable. Let our experts review your case and fight
              for what you deserve. Free consultation, no upfront costs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-emerald-600 hover:bg-gray-100"
              >
                Free Case Review
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-emerald-600 bg-transparent"
              >
                <Phone className="mr-2 w-4 h-4" />
                Call (555) 123-4567
              </Button>
            </div>
            <div className="mt-6 text-sm opacity-75">
              <p>Available 24/7 • Confidential consultation • No win, no fee guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">SeveranceGuard</span>
              </div>
              <p className="text-gray-400 mb-4">
                Protecting your rights and maximizing your severance package when you need it most.
              </p>
              <div className="flex space-x-4">
                <Link
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </Link>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </Link>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Severance Review
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Negotiation
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Legal Consultation
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Document Analysis
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Severance Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Know Your Rights
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>(555) 123-4567</span>
                </li>
                <li className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>help@severanceguard.com</span>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Free Consultation
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    Emergency Support
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>
              &copy; 2025 SeveranceGuard. All rights reserved. | Attorney Advertising | Prior
              results do not guarantee future outcomes.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
