import { motion } from 'framer-motion';
import { Camera, Heart } from 'lucide-react';

export default function Gallery() {
  // Array gambar galeri
  const galleryImages = [
    { id: 1, src: '/images/1_20250831_190954_0000.png', alt: 'Wedding moment 1' },
    { id: 2, src: '/images/2_20250831_190954_0001.png', alt: 'Wedding moment 2' },
    { id: 3, src: '/images/3_20250831_190954_0002.png', alt: 'Wedding moment 3' },
    { id: 4, src: '/images/4_20250831_190954_0003.png', alt: 'Wedding moment 4' },
    { id: 5, src: '/images/5_20250831_190955_0004.png', alt: 'Wedding moment 5' },
  ];

  // Debug: log untuk cek gambar
  console.log('Gallery images:', galleryImages);

  // Variants untuk animasi - sequential one by one
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.6, // Lebih lama untuk efek sequential yang jelas
        delayChildren: 0.3
      }
    }
  };

  const imageVariants = {
    hidden: (i) => ({ 
      opacity: 0, 
      x: i % 2 === 0 ? -200 : 200, // Slide dari kiri/kanan
      y: 100,
      scale: 0.5,
      rotate: i % 2 === 0 ? -45 : 45 // Rotasi ekstrem saat hidden
    }),
    visible: (i) => ({ 
      opacity: 1, 
      x: 0,
      y: 0,
      scale: 1,
      rotate: i % 2 === 0 ? -5 : 5, // Rotasi final yang miring
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20,
        duration: 1.2,
        // Tidak perlu delay di sini karena staggerChildren sudah mengatur timing
      }
    })
  };

  return (
    <section 
      id="gallery" 
      className="min-h-screen relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(90, 105, 70, 0.1), rgba(90, 105, 70, 0.05)), url('/images/Mahfiatun & Azim.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay untuk efek glassmorphism */}
      <div className="absolute inset-0 backdrop-blur-[2px] bg-white/30" />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-block text-[#5a6946] font-medium text-xl"
          >
            GALLERY
          </motion.span>

          {/* Decorative Divider */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-4 pt-4"
          >
            <div className="h-[1px] w-12 bg-[#5a6946]" />
            <Camera className="w-5 h-5 text-[#5a6946]" />
            <div className="h-[1px] w-12 bg-[#5a6946]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-gray-600 max-w-md mx-auto text-sm leading-relaxed"
          >
            Koleksi momen indah perjalanan cinta kami
          </motion.p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }} // Trigger saat masuk viewport
          className="flex flex-col gap-12 max-w-md mx-auto" // Gap lebih besar
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              custom={index}
              variants={imageVariants}
              whileHover={{ 
                scale: 1.05, 
                rotate: 0,
                zIndex: 10,
                transition: { duration: 0.3 }
              }}
              className={`
                relative group cursor-pointer w-full max-w-xs mx-auto
                ${index % 2 === 0 ? 'self-start ml-4' : 'self-end mr-4'}
              `}
            >
              {/* Shadow/Border */}
              <div className="absolute inset-0 bg-gray-400 rounded-lg transform translate-x-3 translate-y-3 opacity-30" />
              
              {/* Main Image Container */}
              <div className="relative bg-white p-4 rounded-lg shadow-xl border-2 border-white">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-56 object-cover rounded-md"
                  loading="lazy"
                  onError={(e) => {
                    console.error('Image failed to load:', image.src);
                    e.target.style.backgroundColor = '#f3f4f6';
                    e.target.style.display = 'flex';
                    e.target.style.alignItems = 'center';
                    e.target.style.justifyContent = 'center';
                    e.target.innerHTML = `<span style="color: #666; font-size: 14px;">Image not found</span>`;
                  }}
                  onLoad={() => console.log('Image loaded:', image.src)}
                />
                
                {/* Overlay saat hover */}
                <div className="absolute inset-4 rounded-md bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" fill="white" />
                </div>
              </div>
              
              {/* Debug: show image info */}
              <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                {image.id}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-[#5a6946] font-medium italic">
            &ldquo;Setiap foto menyimpan seribu kata cinta&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}