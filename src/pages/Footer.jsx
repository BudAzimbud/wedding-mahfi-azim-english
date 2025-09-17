import { Heart } from 'lucide-react';

export default function Footer() {
	return (
		<footer className="w-full  py-4 px-2 flex flex-col items-center justify-center z-30">
			<div className="flex flex-col items-center justify-center gap-1 text-center">
				<span className="text-xs text-gray-500 tracking-wide">&copy; {new Date().getFullYear()} Azim &amp; Mahfiatun</span>
				<div className="flex items-center gap-1 text-xs text-gray-500">
					<span>Made with</span>
					<Heart className="w-4 h-4 text-rose-500 animate-pulse mx-1" fill="#f43f5e" />
					<span>by</span>
					<a
						href="https://porto-azim.vercel.app/portfolio"
						target="_blank"
						rel="noopener noreferrer"
						className="font-bold text-[#5a6946] hover:underline hover:text-rose-600 transition"
					>
						Azim
					</a>
				</div>
			</div>
		</footer>
	);
}
