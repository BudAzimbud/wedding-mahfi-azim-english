import { motion } from 'framer-motion';
import { Heart, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function Registry() {
  const [copiedItem, setCopiedItem] = useState(null);

  // Bank accounts untuk gift money
  const bankAccounts = [
    {
      bank: 'BCA',
      accountNumber: '1234567890',
      accountName: 'Azim & Mahfiatun',
      icon: '🏦'
    },
    {
      bank: 'Mandiri',
      accountNumber: '0987654321',
      accountName: 'Azim & Mahfiatun',
      icon: '🏛️'
    }
  ];

  // Copy to clipboard function
  const copyToClipboard = (text, itemId) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(itemId);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  return (
    <section 
      id="registry" 
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-stone-50"
    >
      <div className="container mx-auto px-4 py-20 relative z-10">
        
        {/* Main Content - Hero Style */}
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          
          {/* Left Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden ">
              <img
                src="/images/bg-2.png"
                alt="Wedding moment"
                className="w-full h-full object-cover"
              />
            </div>
            
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            
            {/* Main Message */}
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-light text-gray-800 leading-tight">
                Your presence is truly the{' '}
                <span className="font-medium text-amber-700">best gift</span>{' '}
                we could ask for.
              </h1>
              
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  But if you feel called to give a little something, we&apos;ve put together a small registry 
                  with some of our most wished-for items at Siring Spaces.
                </p>
                
                <p>
                  Scan the QR on this page or send an email to{' '}
                  <span className="font-medium text-amber-700">hello@reallygreatesite.com</span>{' '}
                  with the Registry No. 12345 as the subject line for our updated gift list.
                </p>
              </div>
            </div>

            {/* QR Code Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-white p-6 rounded-xl shadow-lg border border-stone-200 inline-block"
            >
              <div className="w-32 h-32 bg-gray-900 rounded-lg flex items-center justify-center">
                {/* QR Code Placeholder - you can replace with actual QR code */}
                <div className="grid grid-cols-8 gap-1 p-2">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 h-1 ${
                        Math.random() > 0.5 ? 'bg-white' : 'bg-black'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-center text-sm text-gray-600 mt-3 font-medium">
                Scan untuk Registry
              </p>
            </motion.div>

          </motion.div>
        </div>

        {/* Thank You Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.0 }}
          className="text-center mt-16"
        >
          <Heart className="w-6 h-6 text-amber-600 mx-auto mb-4" fill="currentColor" />
          <p className="text-gray-700 font-light text-lg italic max-w-lg mx-auto">
            &ldquo;Terima kasih atas kebaikan hati Anda. Kehadiran Anda adalah hadiah terindah bagi kami.&rdquo;
          </p>
          <p className="text-amber-700 mt-4 font-medium">
            — Azim & Mahfiatun —
          </p>
        </motion.div>

      </div>
    </section>
  );
}
