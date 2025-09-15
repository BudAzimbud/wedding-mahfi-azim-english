// EventCard.jsx
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  CalendarPlus,
  X,
  Chrome,
  Apple,
  Calendar as CalendarIcon
} from 'lucide-react';
import { formatEventDate } from '@/lib/formatEventDate';

const Popover = ({ isOpen, onClose, children, anchorRef }) => {
  const popoverRef = useRef(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target) && 
          anchorRef.current && !anchorRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose, anchorRef]);

  useEffect(() => {
    if (isOpen && anchorRef.current) {
      const buttonRect = anchorRef.current.getBoundingClientRect();
      const parentRect = anchorRef.current.offsetParent.getBoundingClientRect();
      
      // Position popover close to the button - below and aligned to the right edge
      const top = buttonRect.bottom - parentRect.top + 4; // Smaller gap
      const left = buttonRect.right - parentRect.left - 288 + 24; // Move closer to button
      
      setPosition({ top, left });
    }
  }, [isOpen, anchorRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={popoverRef}
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="absolute z-[70] w-72"
          style={{
            top: `${position.top}px`,
            left: `${position.left}px`,
            transformOrigin: 'top right'
          }}
        >
          <div className="bg-white rounded-2xl p-6 shadow-2xl border border-gray-100 ring-1 ring-black/5">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const CalendarButton = ({ icon: Icon, label, onClick, className = "" }) => (
  <motion.button
    onClick={onClick}
    className={`flex items-center space-x-3 w-full p-4 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors ${className}`}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
  >
    <Icon className="w-5 h-5" />
    <span className="text-gray-700 font-medium">{label}</span>
  </motion.button>
);

/**
 * SingleEventCard component displays an event card with options to add the event 
 * to various calendars (Google Calendar, Apple Calendar, and Outlook Calendar).
 *
 * @component
 * @param {Object} props - Component props.
 * @param {Object} props.eventData - Object containing event data.
 * @param {string} props.eventData.date - The date of the event (expected format: YYYY-MM-DD).
 * @param {string} props.eventData.startTime - The start time of the event (expected format: HH:mm).
 * @param {string} props.eventData.endTime - The end time of the event (expected format: HH:mm).
 * @param {string} props.eventData.title - The title of the event.
 * @param {string} props.eventData.description - A description of the event.
 * @param {string} props.eventData.location - The location where the event takes place.
 * @param {string} props.eventData.timeZone - The time zone of the event.
 *
 * @example
 * const eventData = {
 *   date: '2023-10-15',
 *   startTime: '14:00',
 *   endTime: '16:00',
 *   title: 'Wedding Ceremony - Reception',
 *   description: 'Join us to celebrate the wedding ceremony and reception.',
 *   location: 'Sunset Gardens',
 *   timeZone: 'Asia/Jakarta'
 * };
 *
 * <SingleEventCard eventData={eventData} />
 *
 * @returns {JSX.Element} A JSX element representing the event card.
 */
const SingleEventCard = ({ eventData }) => {
  const [showCalendarPopover, setShowCalendarPopover] = useState(false);
  const calendarButtonRef = useRef(null);

  const parseIndonesianDate = (dateString) => {
    // Handle Indonesian date format like "Kamis, 02 Oktober 2025"
    const months = {
      'Januari': '01', 'Februari': '02', 'Maret': '03', 'April': '04',
      'Mei': '05', 'Juni': '06', 'Juli': '07', 'Agustus': '08',
      'September': '09', 'Oktober': '10', 'November': '11', 'Desember': '12'
    };
    
    // If it's already in YYYY-MM-DD format, return as is
    if (dateString.match(/^\d{4}-\d{2}-\d{2}$/)) {
      return dateString;
    }
    
    // Parse Indonesian format
    const parts = dateString.split(', ');
    if (parts.length === 2) {
      const datePart = parts[1]; // "02 Oktober 2025"
      const [day, monthName, year] = datePart.split(' ');
      const month = months[monthName];
      
      if (month) {
        return `${year}-${month}-${day.padStart(2, '0')}`;
      }
    }
    
    return dateString; // Fallback to original
  };

  const googleCalendarLink = () => {
    const parsedDate = parseIndonesianDate(eventData.date);
    console.log('Original date:', eventData.date, 'Parsed date:', parsedDate);
    
    const startDate = new Date(`${parsedDate}T${eventData.startTime}:00`);
    const endDate = new Date(`${parsedDate}T${eventData.endTime}:00`);

    // Check if dates are valid
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      console.error('Invalid date format:', eventData.date, 'parsed to:', parsedDate);
      return '#';
    }

    const formatDate = (date) => {
      return date.toISOString().replace(/-|:|\.\d+/g, '');
    };

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventData.title)}&dates=${formatDate(startDate)}/${formatDate(endDate)}&details=${encodeURIComponent(eventData.description)}&location=${encodeURIComponent(eventData.location)}&ctz=${eventData.timeZone}`;
  };

  const generateICSContent = () => {
    const parsedDate = parseIndonesianDate(eventData.date);
    console.log('ICS - Original date:', eventData.date, 'Parsed date:', parsedDate);
    
    const startDate = new Date(`${parsedDate}T${eventData.startTime}:00`);
    const endDate = new Date(`${parsedDate}T${eventData.endTime}:00`);

    // Check if dates are valid
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      console.error('Invalid date format:', eventData.date, 'parsed to:', parsedDate);
      return '';
    }

    const formatICSDate = (date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    return `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
URL:${window.location.href}
DTSTART:${formatICSDate(startDate)}
DTEND:${formatICSDate(endDate)}
SUMMARY:${eventData.title}
DESCRIPTION:${eventData.description}
LOCATION:${eventData.location}
END:VEVENT
END:VCALENDAR`;
  };

  const downloadICSFile = () => {
    const icsContent = generateICSContent();
    if (!icsContent) {
      alert('Error: Invalid date format. Please check the event date.');
      return;
    }
    
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${eventData.title.toLowerCase().replace(/ /g, '-')}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowCalendarPopover(false); // Close popover after download
  };

  return (
    <div className="relative">
      <motion.div
        className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold text-gray-800">{eventData.title.split(' - ')[0]}</h3>
          <motion.button
            ref={calendarButtonRef}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-[#5a6946] hover:text-rose-600 transition-colors"
            onClick={() => setShowCalendarPopover(!showCalendarPopover)}
          >
            <CalendarPlus className="w-5 h-5" />
          </motion.button>
        </div>
        <div className="space-y-3 text-gray-600">
          <div className="flex items-center space-x-3">
            <Calendar className="w-5 h-5 text-[#5a6946]" />
            <span>{eventData.date}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Clock className="w-5 h-5 text-[#5a6946]" />
            <span>{eventData.startTime} - {eventData.endTime} WIB</span>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin className="w-5 h-5 text-[#5a6946]" />
            <a href={eventData.maps_url} target="_blank" rel="noopener noreferrer">{eventData.location}</a>
          </div>
        </div>
      </motion.div>

      <Popover
        isOpen={showCalendarPopover}
        onClose={() => setShowCalendarPopover(false)}
        anchorRef={calendarButtonRef}
      >
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold text-gray-800">Add to Calendar</h3>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowCalendarPopover(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="space-y-3">
            <CalendarButton
              icon={(props) => <Chrome {...props} className="w-5 h-5 text-[#5a6946]" />}
              label="Google Calendar"
              onClick={() => {
                const link = googleCalendarLink();
                if (link !== '#') {
                  window.open(link, '_blank');
                  setShowCalendarPopover(false);
                } else {
                  alert('Error: Invalid date format. Please check the event date.');
                }
              }}
            />

            <CalendarButton
              icon={(props) => <Apple {...props} className="w-5 h-5 text-gray-900" />}
              label="Apple Calendar"
              onClick={() => {
                downloadICSFile();
              }}
            />

            <CalendarButton
              icon={(props) => <CalendarIcon {...props} className="w-5 h-5 text-blue-600" />}
              label="Outlook Calendar"
              onClick={() => {
                downloadICSFile();
              }}
            />
          </div>
        </div>
      </Popover>
    </div>
  );
};

// Main EventCards component that handles multiple events
const EventCards = ({ events }) => {
  return (
    <div className="space-y-4">
      {events.map((event, index) => (
        <SingleEventCard key={index} eventData={event} />
      ))}
    </div>
  );
};

export default EventCards;