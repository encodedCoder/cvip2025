# CVIP 2025 - Conference Website

A modern, responsive website for the Computer Vision and Image Processing (CVIP) 2025 conference hosted by IIT Ropar. Built with React and Vite for optimal performance and developer experience.

## 🚀 Technologies Used

- **React** - Frontend framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **React Icons** - Icon library
- **Lucide React** - Additional icons

## 📁 Project Structure

```
├── .cmd
├── .gitignore
├── eslint.config.js
├── index.html
├── index-old.html
├── package.json
├── README.md
├── temp5.txt
├── vite.config.js
├── public/
│   ├── apple-icon.png
│   ├── cvip2025-logo.png
│   ├── favicon.ico
│   ├── icon0.svg
│   ├── icon1.png
│   ├── iitropar-logo.jpg
│   ├── manifest.json
│   ├── tih-logo.png
│   ├── web-app-manifest-192x192.png
│   ├── web-app-manifest-512x512.png
│   ├── co-organizer/
│   │   └── tih-logo.png
│   ├── committee/           # Committee member photos
│   │   ├── abhinav-kumar.jpg
│   │   ├── DrAmiteshSinghRajput.jpg
│   │   ├── DrHarkeeratKaur.jpg
│   │   ├── Puneet_img1.jpg
│   │   ├── santoshvipparthi.jpg
│   │   ├── international/   # International advisory members
│   │   ├── national/        # National advisory members
│   │   └── publicity_chairs/
│   ├── iitropar-pics/       # Campus images
│   ├── keynotes/            # Keynote speaker images
│   ├── paper-templates/     # Paper submission templates
│   ├── sponsors/            # Sponsor logos
│   └── venue/               # Venue and tourist place images
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── components/
    │   ├── Footer.jsx
    │   ├── Header.jsx
    │   ├── HeroSection.jsx
    │   ├── Navbar.jsx
    │   ├── DatesTable.jsx
    │   ├── committee/
    │   │   ├── MemberCard.jsx
    │   │   └── MembersGrid.jsx
    │   ├── home/
    │   │   ├── AboutIITRopar.jsx
    │   │   ├── ConferenceDetails.jsx
    │   │   ├── ConferenceInfo.jsx
    │   │   ├── EventCountDown.jsx
    │   │   ├── NotificationsList.jsx
    │   │   ├── Sponsors.jsx
    │   │   ├── SponsorsSection.jsx
    │   │   ├── SpeakersSection.jsx
    │   │   └── carousel/
    │   │       ├── Carousel.jsx
    │   │       ├── CarouselItem.jsx
    │   │       └── ScrollButton.jsx
    │   ├── imp-dates/
    │   │   └── AdditionalInfo.jsx
    │   ├── sponsorship/
    │   │   └── SponsorshipTable.jsx
    │   ├── submissions/
    │   │   └── CallForPapersTopics.jsx
    │   └── venue/
    │       ├── AboutInstitute.jsx
    │       ├── ImageSlider.jsx
    │       ├── Map.jsx
    │       ├── NearbyTouristPlaces.jsx
    │       └── TouristPlace.jsx
    ├── data/
    │   └── dates.json          # Important dates configuration
    └── pages/
        ├── NotFound.jsx
        ├── committee/
        │   ├── AdvisoryCommittee.jsx
        │   ├── AdvisoryCommittee-old.jsx
        │   ├── OrganizingCommittee.jsx
        │   ├── SteeringCommittee.jsx
        │   └── tmp_pg.jsx
        ├── home/
        │   └── Home.jsx
        ├── imp-dates/
        │   └── ImpDates.jsx
        ├── key-notes/
        │   └── Keynotes.jsx
        ├── registrations/
        │   ├── Registrations.jsx
        │   └── oldReg.jsx
        ├── sponsorship/
        │   └── Sponsorship.jsx
        ├── submissions/
        │   ├── AuthorGuidelines.jsx
        │   └── CallForPapers.jsx
        └── venue/
            ├── Accomodation.jsx
            ├── ConferenceVenue.jsx
            ├── HowToReach.jsx
            └── TouristPlaceNearby.jsx
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd cvip2025-iitropar
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🌟 Key Features

- **Responsive Design** - Optimized for all device sizes
- **Modern UI/UX** - Clean and professional interface with Tailwind CSS
- **Smooth Animations** - Powered by Framer Motion
- **SEO Optimized** - Meta tags and structured data
- **Fast Loading** - Optimized with Vite build system
- **Dynamic Content** - Interactive carousels, countdown timers, and animations
- **Mobile Navigation** - Responsive navigation with dropdown menus

## 📋 Main Sections

### Public Pages

- **Home** - Conference overview, important dates, and announcements
- **Important Dates** - Key deadlines and conference timeline
- **Keynote Speakers** - Featured speakers and their profiles
- **Submissions** - Author guidelines and paper templates
- **Committee** - Organizing, advisory, and steering committees
- **Venue & Travel** - Location, accommodation, and travel information
- **Sponsorships** - Sponsorship opportunities and packages
- **Registrations** - Fee structure and registration process

### Key Components

- **Interactive Carousel** - Hero section with conference highlights
- **Committee Cards** - Professional member profiles with links
- **Countdown Timer** - Live countdown to conference dates
- **Responsive Tables** - Important dates and registration fees
- **Google Maps Integration** - Interactive venue location
- **Tourist Places Guide** - Nearby attractions and places to visit

## 🔗 External Integrations

- **Microsoft CMT** - Paper submission portal
- **Springer CCIS** - Proceedings publication
- **Google Analytics** - Website analytics (ID: G-YEZS6GF8R7)
- **Google Maps** - Venue location and directions
- **Social Media Links** - IIT Ropar official social media accounts

## 🎨 Styling & Design

- **Tailwind CSS** - Utility-first CSS framework
- **Custom Animations** - Framer Motion animations throughout
- **Responsive Grid Layouts** - Flexible layouts for all screen sizes
- **Professional Color Scheme** - Red and gray color palette
- **Shadow Effects** - Modern card-based design with shadows

## 📞 Contact & Links

- **Conference Website** - Hosted at IIT Ropar
- **Technical Support** - Web development team
- **Conference Inquiries** - CVIP 2025 organizing committee
- **IIT Ropar Official** - [https://www.iitrpr.ac.in/](https://www.iitrpr.ac.in/)

## 🏛️ About the Conference

CVIP 2025 is the 10th International Conference on Computer Vision and Image Processing, scheduled for December 10-13, 2025, at IIT Ropar, Punjab, India. The conference focuses on cutting-edge research in computer vision, image processing, and deep learning applications.

## 📱 Social Media

- Instagram: [iit_ropar_official](https://www.instagram.com/iit_ropar_official/)
- Facebook: [iitrpr](https://www.facebook.com/iitrpr)
- Twitter: [iitrpr](https://twitter.com/iitrpr)
- LinkedIn: [iitrpr](https://www.linkedin.com/school/iitropar/)
