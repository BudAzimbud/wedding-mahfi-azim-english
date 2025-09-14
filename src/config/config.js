const config = {
  data: {
    // Main invitation title that appears on the page
    title: "Wedding Mahfi & Azim",
    // Opening message/description of the invitation
    description:
      "Kami akan menikah dan mengundang Anda untuk turut merayakan momen istimewa ini.", // Nanti ini dibikin random
    // Groom's name
    groomName: "Azim",
    // Bride's name
    brideName: "Mahfi",
    // Groom's parents names
    parentGroom: "Bapak Groom & Ibu Groom",
    // Bride's parents names
    parentBride: "Bapak Bride & Ibu Bride",
    // Wedding date (format: YYYY-MM-DD)
    date: "2025-10-02",
    // Google Maps link for location (short clickable link)
    maps_url: "https://maps.app.goo.gl/d3cwKEmk2z8T82V7A ",
    // Google Maps embed code to display map on website
    // How to get: open Google Maps → select location → Share → Embed → copy link
    maps_embed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.704625151964!2d107.51109207573941!3d-6.925867467792529!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e50077692517%3A0x3d77988d844afad6!2sRAJUTAN%20RIB%20(BUR)%20MAS%20TURINO!5e0!3m2!1sid!2sid!4v1757680040824!5m2!1sid!2sid",
    // Event time (free format, example: "10:00 - 12:00 WIB")
    time: "08:00 - Selesai",
    // Venue/building name
    location: "Kediaman Mempelai Wanita",
    // Full address of the wedding venue
    address: "Jl. Pasir Honje Kidul no.79 Desa Selacau, Batujajar, Kabupaten Bandung Barat",
    // Image that appears when link is shared on social media
    ogImage: "/images/og-image.jpg",
    // Icon that appears in browser tab
    favicon: "/images/Mahfiatun & Azim.png",
    // List of event agenda/schedule
    agenda: [
      {
        // First event name
        title: "Akad Nikah",
        // Event date (format: YYYY-MM-DD)
        date: "Kamis, 02 Oktober 2025",
        // Start time (format: HH:MM)
        startTime: "08:00",
        // End time (format: HH:MM)
        endTime: "11:00",
        // Event venue
        location: "Kediaman Mempelai Wanita",
        // Full address
        address: "Jl. Pasir Honje Kidul no.79 Desa Selacau, Batujajar, Kabupaten Bandung Barat",
        maps_url: " https://maps.app.goo.gl/d3cwKEmk2z8T82V7A"
      },
      {
        // Second event name
        title: "Resepsi Nikah",
        date: "Kamis, 02 Oktober 2025",
        startTime: "12:00",
        endTime: "15:00",
        // Event venue
        location: "Kediaman Mempelai Wanita",
        // Full address
        address: "Jl. Pasir Honje Kidul no.79 Desa Selacau, Batujajar, Kabupaten Bandung Barat",
        maps_url: " https://maps.app.goo.gl/d3cwKEmk2z8T82V7A"
      }
      // You can add more agenda items with the same format
    ],

    // Background music settings
    audio: {
      // Music file (choose one or replace with your own file)
      src: "/audio/wedding.mp3", // or /audio/nature-sound.mp3
      // Music title to display
      title: "Olski - Duduk Berdua", // or Nature Sound
      // Whether music plays automatically when website opens
      autoplay: true,
      // Whether music repeats continuously
      loop: true
    },

    // List of bank accounts for digital envelope/gifts
    banks: [
      {
        bank: "Bank Central Asia",
        accountNumber: "2820529408",
        accountName: "MAHFIATUN HASANAH",
      }, {
        bank: "Bank Mandiri",
        accountNumber: "1320022344007",
        accountName: "MAHFIATUN HASANAH",
      },
      // You can add more banks with the same format
    ]
  }
};

export default config;