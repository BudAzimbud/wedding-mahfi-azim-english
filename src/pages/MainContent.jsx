import Hero from '@/pages/Hero'
import Events from '@/pages/Events'
import Location from '@/pages/Location';
import Wishes from '@/pages/Wishes';
import Gifts from '@/pages/Gifts';
import Footer from './Footer';
import Gallery from './Gallery';
import Registry from './Registry';

// Main Invitation Content
export default function MainContent() {
    return (
        <div>
            <Hero />
            <Events />
            <Location />
            <Gifts />
            <Gallery />
            <Wishes />
            <Footer />
        </div>
    )
}