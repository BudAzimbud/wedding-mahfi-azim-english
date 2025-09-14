import config from '@/config/config';
import { motion, useScroll, useTransform } from 'framer-motion'
import {
    Copy,
    Gift,
    CheckCircle,
    Wallet,
    Building2,
} from 'lucide-react'
import { useState, useEffect, useRef } from 'react';

export default function Gifts() {
    const [copiedAccount, setCopiedAccount] = useState(null);
    const [hasAnimated, setHasAnimated] = useState(false);
    const sectionRef = useRef(null);
    
    // Scroll animation setup
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });
    
    // Transform values for the gate doors
    const leftDoorX = useTransform(scrollYProgress, [0, 0.5], ['-100%', '40%']);
    const rightDoorX = useTransform(scrollYProgress, [0, 0.5], ['100%', '-40%']);
    const leftDoorRotate = useTransform(scrollYProgress, [0, 0.5], [45, 0]);
    const rightDoorRotate = useTransform(scrollYProgress, [0, 0.5], [-45, 0]);
    const gateOpacity = useTransform(scrollYProgress, [0, 0.3, 0.5], [0, 0.8, 1]);

    // Set animation to run once on component mount
    useEffect(() => {
        setHasAnimated(true);
    }, []);

    const copyToClipboard = (text, bank) => {
        navigator.clipboard.writeText(text);
        setCopiedAccount(bank);
        setTimeout(() => setCopiedAccount(null), 2000);
    };

    return (<>
        <section id="gifts" ref={sectionRef} className="min-h-screen relative overflow-hidden">
            {/* Gate Animation */}
            <div className="absolute pt-[-100px] inset-0 w-full h-full pointer-events-none overflow-hidden">
                <motion.div 
                    className="absolute top-[-40px] left-0 w-[80px] z-30"
                    style={{
                        opacity: gateOpacity,
                        x: leftDoorX,
                        rotateY: leftDoorRotate,
                        transformOrigin: 'left center',
                    }}
                >
                    <img 
                        src="/images/bg-3.png" 
                        alt="Left Gate" 
                        className="h-full w-full object-cover object-right rotate-90"
                    />
                </motion.div>
                
                <motion.div 
                    className="absolute top-[-40px] right-0 w-[80px]  z-30"
                    style={{
                        opacity: gateOpacity,
                        x: rightDoorX,
                        rotateY: rightDoorRotate,
                        transformOrigin: 'right center',
                    }}
                >
                    <img 
                        src="/images/bg-3.png" 
                        alt="Right Gate" 
                        className="h-full w-full object-cover object-left transform scale-x-[-1] -rotate-90"
                    />
                </motion.div>
            </div>
            
            <div className="container mx-auto px-4 py-20 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={hasAnimated ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center space-y-4 mb-16"
                >
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={hasAnimated ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="inline-block text-xl text-[#5a6946] font-medium"
                    >
                        WEDDING GIFT
                    </motion.span>

                    {/* <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={hasAnimated ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3 }}
                        className="text-4xl md:text-5xl font-serif text-gray-800"
                    >
                        Berikan Hadiah
                    </motion.h2> */}

                    {/* Decorative Divider */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={hasAnimated ? { scale: 1 } : {}}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-4 pt-4"
                    >
                        <div className="h-[1px] w-12 bg-[#5a6946]" />
                        <Gift className="w-5 h-5 text-[#5a6946]" />
                        <div className="h-[1px] w-12 bg-[#5a6946]" />
                    </motion.div>

                    {/* Message Container */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={hasAnimated ? { opacity: 1 } : {}}
                        transition={{ delay: 0.5 }}
                        className="space-y-4 max-w-md mx-auto"
                    >
                        {/* Main Message */}
                        <p className="text-gray-600 leading-relaxed">
                            Bagi bapak/ibu/saudara/i yang ingin mengirimkan hadiah pernikahan dapat melalui virtual account atau e-wallet di bawah ini:
                        </p>


                    </motion.div>

                    {/* Optional: Additional Decorative Element */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={hasAnimated ? { scale: 1 } : {}}
                        transition={{ delay: 0.6 }}
                        className="flex items-center justify-center gap-3 pt-4"
                    >
                        <div className="h-px w-8 bg-rose-200/50" />
                        <div className="w-1.5 h-1.5 rounded-full bg-rose-300" />
                        <div className="h-px w-8 bg-rose-200/50" />
                    </motion.div>
                </motion.div>

                {/* Bank Accounts Grid */}
                <div className="max-w-2xl mx-auto grid gap-6">
                    {config.data.banks.map((account, index) => (
                        <motion.div
                            key={account.accountNumber}
                            initial={{ opacity: 0, y: 20 }}
                            animate={hasAnimated ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2 * index + 0.7 }}
                            className="relative group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-rose-100/50 to-pink-100/50 rounded-2xl transform transition-transform group-hover:scale-105 duration-300" />
                            <div className="relative backdrop-blur-sm bg-white/80 p-6 rounded-2xl border border-rose-100/50 shadow-lg">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 rounded-lg bg-white p-2 shadow-sm">
                                            <Building2 className="w-full h-full text-[#5a6946]" />
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-gray-800">{account.bank}</h3>
                                            <p className="text-sm text-gray-500">{account.accountName}</p>
                                        </div>
                                    </div>
                                    <Wallet className="w-5 h-5 text-[#5a6946]" />
                                </div>

                                <div className="mt-4">
                                    <div className="flex items-center justify-between bg-gray-50/80 px-4 py-3 rounded-lg">
                                        <p className="font-mono text-gray-700">{account.accountNumber}</p>
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => copyToClipboard(account.accountNumber, account.bank)}
                                            className="flex items-center space-x-1 text-[#5a6946] hover:text-rose-600"
                                        >
                                            {copiedAccount === account.bank ? (
                                                <CheckCircle className="w-4 h-4" />
                                            ) : (
                                                <Copy className="w-4 h-4" />
                                            )}
                                            <span className="text-sm">
                                                {copiedAccount === account.bank ? 'Copied!' : 'Copy'}
                                            </span>
                                        </motion.button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
                {/* Arabic Dua */}
                <div className="text-center mt-16">
                    <p className="font-arabic text-[#5a6946] text-lg text-gray-800">
                        جزاكم الله خيرا وبارك الله فيكم
                    </p>
                    <p className="text-[#5a6946] italic text-sm">
                        Jazakumullahu khairan, Barakallah fiikum
                    </p>
                </div>
            </div>
        </section>
    </>)
}