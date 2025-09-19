import EventCards from '@/components/EventsCard'
import config from '@/config/config'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { Instagram, Facebook, Linkedin } from 'lucide-react'

export default function Events() {
    return (
        <>
            {/* Event Section */}
            <section id="event" className="min-h-screen relative ">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 container mx-auto px-4  pb-20"
                >
                    {/* Section Header */}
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
                            className="inline-block text-[#5a6946] font-medium mb-2"
                        >
                            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
                        </motion.span>


                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-500 max-w-md mx-auto"
                        >
                            Dengan memohon rahmat dan ridha Allah SWT,
                            kami bermaksud menyelenggarakan pernikahan kami:
                        </motion.p>
                        <img src="/images/1758281005581.png" />
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="text-3xl sm:text-4xl font-serif bg-clip-text  bg-gradient-to-r text-[#5a6946]"
                        >
                            Mahfiatun Hasanah
                        </motion.p>
                        {/* Social Links Mahfiatun */}
                        <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="flex justify-center gap-2 mt-2 mb-2"
                        >
                        <a
                            href="https://Instagram.com/mahfiatun_hsnh"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram Mahfiatun"
                            className="flex items-center gap-2 bg-[#5a6946] text-white px-4 py-2 rounded-full hover:bg-pink-200 transition-colors duration-300"
                        >
                            <Instagram className="w-5 h-5" />
                            @mahfiatun_hsnh
                        </a>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-500  max-w-md mx-auto"

                        >
                            Putri pertama dari<br /> Bapak Turino Junaedi dan Ibu Sukinah
                        </motion.p>
                        <div className='pt-10'>
                            <motion.span
                                className="text-3xl sm=:text-3xl font-serif bg-clip-text  bg-gradient-to-r  text-[#5a6946]"
                            >
                                &
                            </motion.span>

                        </div>

                        <img src="/images/1758281105440.png" />

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="text-3xl sm:text-4xl font-serif bg-clip-text  bg-gradient-to-r  text-[#5a6946]"
                        >
                            Azim
                        </motion.p>
                        {/* Social Links Azim */}
                        <motion.div
  initial={{ opacity: 0, y: 10 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.5 }}
  className="flex justify-center gap-2 mt-2 mb-2"
>
  <a
    href="https://www.instagram.com/im_eiz_im"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram Azim"
    className="flex items-center gap-2 bg-[#5a6946] text-white px-4 py-2 rounded-full hover:bg-pink-200 transition-colors duration-300"
  >
    <Instagram className="w-5 h-5" />
    @im_eiz_im
  </a>
</motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-500 max-w-md mx-auto"

                        >
                            Putra kedua dari<br /> Bapak Budi dan Ibu Ihat
                        </motion.p>
                        {/* Decorative Line */}
                        <motion.div
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="flex items-center justify-center gap-4 mt-6"
                        >
                            <div className="h-[1px] w-12 bg-rose-200" />
                            <div className="text-[#5a6946]">
                                <Heart className="w-4 h-4" fill="currentColor" />
                            </div>
                            <div className="h-[1px] w-12 bg-rose-200" />
                        </motion.div>
                    </motion.div>

                    {/* Events Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="max-w-2xl mx-auto"
                    >
                        <EventCards events={config.data.agenda} />
                    </motion.div>
                </motion.div>
            </section>
        </>
    )
}