import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, MessageCircle, Mail, ExternalLink } from 'lucide-react';

const ContactPage: React.FC = () => {
  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      titleAm: 'ስልክ',
      value: '+251 911 234 567',
      href: 'tel:+251911234567',
      color: 'bg-mcd-yellow/20 text-mcd-yellow',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Location',
      titleAm: 'አድራሻ',
      value: 'Cinema Building, Addis Ababa',
      href: null,
      color: 'bg-mcd-red/20 text-mcd-red',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Opening Hours',
      titleAm: 'ሰዓት',
      value: 'Daily: 7:00 AM - 11:00 PM',
      href: null,
      color: 'bg-green-500/20 text-green-400',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      titleAm: 'ኢሜይል',
      value: 'info@cinemacafe.et',
      href: 'mailto:info@cinemacafe.et',
      color: 'bg-blue-500/20 text-blue-400',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0a0a] via-[#2d1a1a] to-[#1a0a0a] pb-24">
      <div className="max-w-md mx-auto px-4 pt-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-5xl mb-4">📞</div>
          <h1 className="text-3xl font-bold mb-2">
            <span className="mcd-text-gradient">Contact Us</span>
          </h1>
          <p className="text-white/60">አግኙን</p>
        </motion.div>

        {/* Contact Cards */}
        <div className="space-y-4 mb-8">
          {contactInfo.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {item.href ? (
                <a 
                  href={item.href}
                  className="block mcd-card p-4 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-white">{item.title}</h3>
                      <p className="text-xs text-white/50">{item.titleAm}</p>
                      <p className="text-white/80 mt-1">{item.value}</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-white/30 group-hover:text-mcd-yellow transition-colors" />
                  </div>
                </a>
              ) : (
                <div className="block mcd-card p-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{item.title}</h3>
                      <p className="text-xs text-white/50">{item.titleAm}</p>
                      <p className="text-white/80 mt-1">{item.value}</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* WhatsApp Order */}
        <motion.a 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          href="https://wa.me/251911234567" 
          className="block bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-5 shadow-lg hover:shadow-green-500/30 transition-all duration-300 group"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-white text-lg">WhatsApp Order</h3>
              <p className="text-green-100 text-sm">Message us for quick orders</p>
            </div>
            <ExternalLink className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
          </div>
        </motion.a>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-mcd-yellow rounded-full" />
            Find Us
          </h2>
          <div className="mcd-card aspect-video flex items-center justify-center overflow-hidden">
            <div className="text-center">
              <div className="text-6xl mb-2">🗺️</div>
              <p className="text-white/60">Cinema Building</p>
              <p className="text-white/40 text-sm">Addis Ababa, Ethiopia</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;
