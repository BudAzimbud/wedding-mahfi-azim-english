import { motion, AnimatePresence, useAnimation } from 'framer-motion'
import Confetti from 'react-confetti';
import Marquee from "@/components/ui/marquee";
import {
    Calendar,
    Clock,
    ChevronDown,
    User,
    MessageCircle,
    Send,
    Smile,
    CheckCircle,
    XCircle,
    HelpCircle,
} from 'lucide-react'
import React, { useEffect, useState, useRef } from 'react';
import { formatEventDate } from '@/lib/formatEventDate';
import axios from 'axios';
import moment from 'moment';
import 'moment/locale/id'; // Import Indonesian locale

// Set moment locale globally to Indonesian
moment.locale('id');

export default function Wishes() {
    const [showConfetti, setShowConfetti] = useState(false);
    const [newWish, setNewWish] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [attendance, setAttendance] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [userName, setUserName] = useState('');
    const [wishMessage, setWishMessage] = useState('');
    
    // Butterfly and flower animation controls
    const butterflyControls = useAnimation();
    const flowerControls = useAnimation();
    
    // Start butterfly animation when component mounts
    useEffect(() => {
        const startAnimation = async () => {
            // Single butterfly animation
            // Start position (top right)
            const startX = window.innerWidth;
            const startY = 50 + Math.random() * 100;
            
            // End position (flower at top-left corner)
            const endX = 40; // Center of flower (flower width is 80px on mobile, 100px on larger screens)
            const endY = -10; // Center of flower (flower height is 80px on mobile, 100px on larger screens)
            
            // Reset butterfly position
            await butterflyControls.start({
                x: startX,
                y: startY,
                opacity: 0,
                rotateY: 0,
                scale: 0.8,
                transition: { duration: 0 }
            });
            
            // Appear and start falling
            await butterflyControls.start({
                opacity: 1,
                scale: 1,
                transition: { duration: 0.5 }
            });
            
            // Fall diagonally with flutter motion
            await butterflyControls.start({
                x: [startX, startX - 200, startX - 400, endX + 50, endX],
                y: [startY, startY + 50, startY + 30, endY - 10, endY],
                rotateZ: [0, -5, 5, -3, 0],
                transition: { 
                    duration: 6,
                    times: [0, 0.3, 0.6, 0.9, 1],
                    ease: "easeInOut"
                }
            });
            
            // Land on the flower
            await butterflyControls.start({
                x: endX,
                y: endY,
                rotateZ: [0, -2, 2, 0],
                scale: 0.9,
                transition: { 
                    duration: 1.5,
                    ease: "easeOut"
                }
            });
            
   
            
            // Flutter wings while landed
            await butterflyControls.start({
                rotateZ: [0, 1, -1, 0],
                scale: [0.9, 0.92, 0.9, 0.92, 0.9],
                transition: { 
                    duration: 2,
                    repeat: 2,
                    ease: "easeInOut"
                }
            });
            
            // Stay visible after landing
            await butterflyControls.start({
                opacity: 1,
                scale: 0.9,
                transition: { duration: 0.5 }
            });
        };
        
        startAnimation();
    }, []);
    
    // Initialize flower animation
    useEffect(() => {
        flowerControls.start({
            opacity: 1, 
            scale: [0.9, 1, 0.95, 1],
            rotate: [-2, 0, -1, 0],
            transition: { 
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse"
            }
        });
    }, []);

    const options = [
        { value: 'ATTENDING', label: 'Ya, saya akan hadir' },
        { value: 'NOT_ATTENDING', label: 'Tidak, saya tidak bisa hadir' },
        { value: 'MAYBE', label: 'Mungkin, saya akan konfirmasi nanti' }
    ];
    // Example wishes - replace with your actual data
    const [wishes, setWishes] = useState([]);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0
    });

    const handleSubmitWish = async (e) => {
        e.preventDefault();
        if (!wishMessage.trim() || !userName.trim() || !attendance) return;

        setIsSubmitting(true);

        const newWishObj = {
            name: userName,
            message: wishMessage,
            attending: attendance.toLowerCase(), // match backend format
        };

        try {
            await axios.post('http://localhost:3000/message', newWishObj);
            // Refresh the first page to show the new wish
            fetchWishes(1);
            setWishMessage('');
            setUserName('');
            setAttendance('');
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 3000);
        } catch (error) {
            console.error('Error submitting wish:', error);
        }
        setIsSubmitting(false);
    };
    const getAttendanceIcon = (status) => {
        switch (status) {
            case 'attending':
                return <CheckCircle className="w-4 h-4 text-emerald-500" />;
            case 'not-attending':
                return <XCircle className="w-4 h-4 text-[#5a6946]" />;
            case 'maybe':
                return <HelpCircle className="w-4 h-4 text-amber-500" />;
            default:
                return null;
        }
    };

    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    
    const fetchWishes = (page = 1, append = false) => {
        if (loading) return;
        
        setLoading(true);
        axios.get(`http://localhost:3000/message?page=${page}&limit=6`)
            .then(response => {
                // Extract data and pagination info from response
                const { data, total, page, limit, totalPages } = response.data;
                
                const filteredData = data.filter(wish => wish.name && wish.message);
                
                // If append is true, add to existing wishes, otherwise replace
                if (append) {
                    setWishes(prev => [...prev, ...filteredData]);
                } else {
                    setWishes(filteredData);
                }
                
                // Check if there are more wishes to load
                setHasMore(page < totalPages);
                
                // Update pagination state
                setPagination({
                    page,
                    limit,
                    total,
                    totalPages
                });
            })
            .catch(error => {
                console.error('Error fetching wishes:', error);
            })
            .finally(() => {
                setLoading(false);
            });
    };
    
    // Reference for infinite scroll detection
    const observerTarget = React.useRef(null);
    
    useEffect(() => {
        // Create intersection observer for infinite scroll
        const observer = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting && hasMore && !loading) {
                    loadMoreWishes();
                }
            },
            { threshold: 1.0 }
        );
        
        // Observe the target element
        if (observerTarget.current) {
            observer.observe(observerTarget.current);
        }
        
        return () => {
            if (observerTarget.current) {
                observer.unobserve(observerTarget.current);
            }
        };
    }, [hasMore, loading, pagination.page]);
    
    // Initial load
    useEffect(() => {
        fetchWishes();
    }, []);
    
    const loadMoreWishes = () => {
        if (hasMore) {
            fetchWishes(pagination.page + 1, true);
        }
    };
    return (<>
        <section id="wishes" className="min-h-screen relative overflow-hidden">
            {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}
            
            {/* Butterfly and Flower Animation */}
            <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
                {/* Butterfly */}
                <motion.img 
                    src="/images/butterfly.png"
                    alt="Butterfly"
                    className="absolute w-[60px] sm:w-[80px] z-20"
                    style={{ 
                        filter: "drop-shadow(0 0 8px rgba(255,255,255,0.5))",
                        transformOrigin: "center" 
                    }}
                    animate={butterflyControls}
                    initial={{ opacity: 0, x: 500, y: 100 }}
                />
                
                {/* Flower */}
                <motion.img 
                    src="/images/flower.png"
                    alt="Flower"
                    className="absolute top-[-20px] left-[30px] w-[100px] z-10"
                    style={{ filter: "drop-shadow(0 0 10px rgba(255,255,255,0.6))" }}
                />
            </div>
            
            <div className="container mx-auto px-4 py-20 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center space-y-4 mb-16"
                >
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block text-[#5a6946] font-medium text-xl"
                    // className="text-4xl md:text-5xl font-serif text-gray-800"
                    >
                        PRAYERS & WISHES
                    </motion.span>

                    {/* Decorative Divider */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-4 pt-4"
                    >
                        <div className="h-[1px] w-12 bg-[#5a6946]" />
                        <MessageCircle className="w-5 h-5 text-[#5a6946]" />
                        <div className="h-[1px] w-12 bg-[#5a6946]" />
                    </motion.div>
                </motion.div>

                {/* Wishes List */}
                <div className="max-w-2xl mx-auto space-y-6">
                    <div className="relative py-2">
                        {/* Wishes cards - max height for 3 cards with scroll */}
                        <div 
                            className="overflow-y-auto scrollbar-thin scrollbar-thumb-[#5a6946]/20 scrollbar-track-transparent pr-2"
                            style={{ maxHeight: 'calc(3 * (128px + 1rem))' }} // Approximate height for 3 cards
                        >
                            <motion.div 
                                className="grid grid-cols-1 gap-4"
                            >
                                {wishes.map((wish, index) => (
                                    <motion.div
                                        key={wish._id || index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index < 3 ? index * 0.1 : 0 }}
                                        className="group relative"
                                    >
                                        {/* Background gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-rose-100/50 to-pink-100/50 rounded-xl transform transition-transform group-hover:scale-[1.02] duration-300" />

                                        {/* Card content */}
                                        <div className="relative backdrop-blur-sm bg-white/80 p-4 rounded-xl border border-rose-100/50 shadow-md">
                                        {/* Header */}
                                        <div className="flex items-start space-x-3 mb-2">
                                            {/* Avatar */}
                                            <div className="flex-shrink-0">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#5a6946] to-[#5a6946] flex items-center justify-center text-white text-sm font-medium">
                                                    {wish.name[0].toUpperCase()}
                                                </div>
                                            </div>

                                            {/* Name, Time, and Attendance */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center space-x-2">
                                                    <h4 className="font-medium text-gray-800 text-sm truncate">
                                                        {wish.name}
                                                    </h4>
                                                    {getAttendanceIcon(wish.attending)}
                                                </div>
                                                <div className="flex items-center space-x-1 text-gray-500 text-xs">
                                                    <Clock className="w-3 h-3" />
                                                    <time className="truncate">
                                                        {moment(wish.timestamp).locale('id').format("DD MMM YYYY")}
                                                    </time>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Message */}
                                        <p className="text-gray-600 text-sm leading-relaxed mb-2 line-clamp-3">
                                            {wish.message}
                                        </p>

                                        {/* Optional: Time indicator for recent messages */}
                                        {Date.now() - new Date(wish.timestamp).getTime() < 3600000 && (
                                            <div className="absolute top-2 right-2">
                                                <span className="px-2 py-1 rounded-full bg-rose-100 text-rose-600 text-xs font-medium">
                                                    New
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                                
                            {/* Loading indicator and observer target */}
                            {hasMore && (
                                <div 
                                    ref={observerTarget} 
                                    className="flex justify-center py-4 text-sm text-[#5a6946]"
                                >
                                    {loading ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 border-2 border-[#5a6946] border-t-transparent rounded-full animate-spin"></div>
                                            <span>Memuat ucapan...</span>
                                        </div>
                                    ) : (
                                        <div className="h-4"></div> // Empty spacer for observer
                                    )}
                                </div>
                            )}
                            </motion.div>
                        </div>
                    </div>
                    
                    {/* Scroll indicator */}
                    <div className="flex justify-center mt-4 gap-1">
                        <div className="text-sm text-gray-500 flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 bg-[#5a6946]/50 rounded-full animate-pulse"></div>
                            <span>Scroll untuk melihat lebih banyak ucapan</span>
                        </div>
                    </div>
                </div>
                {/* Wishes Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="max-w-2xl mx-auto mt-12"
                >
                    <form onSubmit={handleSubmitWish} className="relative">
                        <div className="backdrop-blur-sm bg-white/80 p-6 rounded-2xl border border-rose-100/50 shadow-lg">
                            <div className='space-y-2'>
                                {/* Name Input */}
                                <div className="space-y-2">
                                    <div className="flex items-center space-x-2 text-gray-500 text-sm mb-1">
                                        <User className="w-4 h-4" />
                                        <span>Nama kamu</span>
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Input nama kamu..."
                                        className="w-full px-4 py-2.5 rounded-xl bg-white/50 border border-rose-100 focus:border-rose-300 focus:ring focus:ring-rose-200 focus:ring-opacity-50 transition-all duration-200 text-gray-700 placeholder-gray-400"
                                        required
                                        value={userName}
                                        onChange={e => setUserName(e.target.value)}
                                    />
                                </div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="space-y-2 relative"
                                >
                                    <div className="flex items-center space-x-2 text-gray-500 text-sm mb-1">
                                        <Calendar className="w-4 h-4" />
                                        <span>Apakah kamu hadir?</span>
                                    </div>

                                    {/* Custom Select Button */}
                                    <button
                                        type="button"
                                        onClick={() => setIsOpen(!isOpen)}
                                        className="w-full px-4 py-2.5 rounded-xl bg-white/50 border border-rose-100 focus:border-rose-300 focus:ring focus:ring-rose-200 focus:ring-opacity-50 transition-all duration-200 text-left flex items-center justify-between"
                                    >
                                        <span className={attendance ? 'text-gray-700' : 'text-gray-400'}>
                                            {attendance ?
                                                options.find(opt => opt.value === attendance)?.label
                                                : 'Pilih kehadiran...'}
                                        </span>
                                        <ChevronDown
                                            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'transform rotate-180' : ''
                                                }`}
                                        />
                                    </button>

                                    {/* Dropdown Options */}
                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="absolute z-10 w-full mt-1 bg-white rounded-xl shadow-lg border border-rose-100 overflow-hidden"
                                            >
                                                {options.map((option) => (
                                                    <motion.button
                                                        key={option.value}
                                                        type="button"
                                                        onClick={() => {
                                                            setAttendance(option.value);
                                                            setIsOpen(false);
                                                        }}
                                                        whileHover={{ backgroundColor: 'rgb(255, 241, 242)' }}
                                                        className={`w-full px-4 py-2.5 text-left transition-colors
                                        ${attendance === option.value
                                                                ? 'bg-rose-50 text-rose-600'
                                                                : 'text-gray-700 hover:bg-rose-50'
                                                            }`}
                                                    >
                                                        {option.label}
                                                    </motion.button>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                                {/* Wish Textarea */}
                                <div className="space-y-2">
                                    <div className="flex items-center space-x-2 text-gray-500 text-sm mb-1">
                                        <MessageCircle className="w-4 h-4" />
                                        <span>Harapan kamu</span>
                                    </div>
                                    <textarea
                                        placeholder="Kirimkan harapan dan doa untuk kedua mempelai..."
                                        className="w-full h-32 p-4 rounded-xl bg-white/50 border border-rose-100 focus:border-rose-300 focus:ring focus:ring-rose-200 focus:ring-opacity-50 resize-none transition-all duration-200"
                                        required
                                        value={wishMessage}
                                        onChange={e => setWishMessage(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <div className="flex items-center space-x-2 text-gray-500">
                                    <Smile className="w-5 h-5" />
                                    <span className="text-sm">Berikan Doa Kamu</span>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-white font-medium transition-all duration-200
                    ${isSubmitting
                                            ? 'bg-[#5a6946] cursor-not-allowed'
                                            : 'bg-[#5a6946] hover:bg-white hover:text-[#5a6946] border border-[#5a6946]'}`}
                                >
                                    <Send className="w-4 h-4" />
                                    <span>{isSubmitting ? 'Sedang Mengirim...' : 'Kirimkan Doa'}</span>
                                </motion.button>
                            </div>
                        </div>
                    </form>
                </motion.div>
            </div>
        </section>
    </>)
}
