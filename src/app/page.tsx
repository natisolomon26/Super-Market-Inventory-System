// src/app/page.tsx
'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Database, BarChart3, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-luxury-bg bg-luxury-gradient">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <span className="inline-block px-4 py-1.5 bg-gold-500/10 text-gold-400 text-sm font-semibold rounded-full border border-gold-500/20">
              Premium Inventory Management
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-light tracking-tight mb-6 leading-tight"
          >
            Elevate Your <span className="text-gold-400">Supermarket</span> Experience
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-luxury-muted max-w-2xl mx-auto mb-10"
          >
            A luxury-grade inventory system designed for precision, elegance, and seamless control.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              href="/inventory"
              className="px-8 py-4 bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-semibold rounded-full transition-all duration-300 shadow-luxury-glow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
            >
              Enter Dashboard
            </Link>
            <Link
              href="#features"
              className="px-8 py-4 bg-transparent border border-luxury-muted hover:border-gold-500 text-luxury-text font-semibold rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-30"
            >
              Learn More
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-20 bg-luxury-surface/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-heading font-light"
            >
              Crafted for Excellence
            </motion.h2>
            <div className="w-24 h-0.5 bg-gold-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-luxury-surface/50 backdrop-blur-sm p-8 rounded-2xl border border-luxury-muted/20 hover:border-gold-500/30 transition-all"
              >
                <div className="text-gold-400 mb-4">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-heading font-medium mb-2">{feature.title}</h3>
                <p className="text-luxury-muted text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <div className="py-16 text-center">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-heading font-light mb-6"
        >
          Ready to Transform Your Inventory?
        </motion.h3>
        <Link
          href="/inventory"
          className="inline-flex items-center px-6 py-3 bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-semibold rounded-full transition-all shadow-luxury-glow"
        >
          <ShieldCheck className="mr-2" size={18} />
          Access Secure Dashboard
        </Link>
      </div>
    </div>
  );
}

const features = [
  {
    icon: Database,
    title: 'Real-Time Tracking',
    description: 'Monitor stock levels with precision across all departments.',
  },
  {
    icon: BarChart3,
    title: 'Insightful Analytics',
    description: 'Data-driven decisions with elegant visual reporting.',
  },
  {
    icon: ShoppingCart,
    title: 'Smart Reordering',
    description: 'Automated alerts for low stock and supplier integration.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security',
    description: 'Role-based access and audit trails for peace of mind.',
  },
];