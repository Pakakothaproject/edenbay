import type { NavLink, Project, Service, Feature, Stat, Testimonial, Career } from './types';
import { BuildingIcon, CogIcon, CubeTransparentIcon, HeartIcon, HomeIcon, IndustryIcon, LeafIcon, PaintBrushIcon, RocketIcon, ShieldCheckIcon, TeamIcon, WrenchIcon, BriefcaseIcon, QuoteIcon, MapPinIcon, ArrowsPointingOutIcon, BuildingOffice2Icon, KeyIcon } from './components/Icons';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Project', path: '/project' },
  { label: 'Testimonials', path: '/testimonials'},
  { label: 'Careers', path: '/careers'},
  { label: 'Contact', path: '/contact' },
];

export const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1974&auto=format&fit=crop',
    title: 'The Future of Urban Living',
    subtitle: 'Redefining Modern Living with Unparalleled Excellence'
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
    title: 'Innovative Design & Construction',
    subtitle: 'Building Tomorrow\'s Landmarks, Today'
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
    title: 'Commitment to Quality',
    subtitle: 'Where Your Vision Meets Our Expertise'
  }
];

export const WHAT_WE_DO_SERVICES: Service[] = [
    { icon: HomeIcon, title: 'Residential Projects', description: 'From cozy homes to luxurious apartments, we build spaces that resonate with comfort and style.', image: 'https://images.unsplash.com/photo-1600585152220-903636baccb4?q=80&w=870&auto=format&fit=crop' },
    { icon: BuildingIcon, title: 'Commercial Projects', description: 'Crafting innovative and functional commercial properties tailored to your business needs.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=870&auto=format&fit=crop' },
    { icon: IndustryIcon, title: 'Industrial Projects', description: 'Developing robust and efficient industrial facilities for optimal productivity.', image: 'https://images.unsplash.com/photo-1581092446347-a5693a8d9a4b?q=80&w=870&auto=format&fit=crop' },
    { icon: WrenchIcon, title: 'Renovation Works', description: 'Transforming existing spaces with modern designs and superior craftsmanship.', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=870&auto=format&fit=crop' },
    { icon: PaintBrushIcon, title: 'Interior Design', description: 'Creating aesthetic and functional interiors that reflect your unique taste and lifestyle.', image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=870&auto=format&fit=crop' },
    { icon: CogIcon, title: 'Construction Management', description: 'Expert oversight ensuring timely completion and adherence to quality standards.', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=870&auto=format&fit=crop' },
];

export const PROJECTS: Project[] = [
  { 
    id: 'mohammadia-housing',
    name: 'Mohammadia Housing', 
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=870&auto=format&fit=crop',
    location: 'Dhaka, Bangladesh',
    description: 'A landmark residential project offering a blend of modern architecture and serene living. Designed for families seeking comfort and convenience, Mohammadia Housing features spacious apartments, lush green landscapes, and state-of-the-art amenities.',
    features: [
      { icon: MapPinIcon, label: 'Location', value: 'Mohammadia, Dhaka' },
      { icon: ArrowsPointingOutIcon, label: 'Project Area', value: '5 Acres' },
      { icon: BuildingOffice2Icon, label: 'Building Type', value: 'Residential Complex' },
      { icon: KeyIcon, label: 'Status', value: 'Completed' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=870&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=870&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=870&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=870&auto=format&fit=crop'
    ]
  },
  { 
    id: 'ashulia-housing',
    name: 'Ashulia Housing', 
    image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?q=80&w=870&auto=format&fit=crop',
    location: 'Ashulia, Savar',
    description: 'Nestled away from the city\'s hustle, Ashulia Housing provides a tranquil retreat with modern facilities. This project focuses on eco-friendly design and community living, making it an ideal choice for nature lovers.',
    features: [
      { icon: MapPinIcon, label: 'Location', value: 'Ashulia, Savar' },
      { icon: ArrowsPointingOutIcon, label: 'Project Area', value: '10 Acres' },
      { icon: BuildingOffice2Icon, label: 'Building Type', value: 'Gated Community' },
      { icon: KeyIcon, label: 'Status', value: 'Completed' },
    ],
    gallery: [
       'https://images.unsplash.com/photo-1598228723793-52759bba239c?q=80&w=870&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1617103995928-2e3a18b0a981?q=80&w=870&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1616137466211-f939a95da823?q=80&w=870&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=870&auto=format&fit=crop'
    ]
  },
  { 
    id: 'shyamoli-housing',
    name: 'Shyamoli Housing', 
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=870&auto=format&fit=crop',
    location: 'Shyamoli, Dhaka',
    description: 'A premium apartment complex in the heart of Dhaka. Shyamoli Housing is designed for a sophisticated urban lifestyle, featuring luxurious interiors, smart home technology, and exclusive resident amenities like a rooftop pool and gym.',
     features: [
      { icon: MapPinIcon, label: 'Location', value: 'Shyamoli, Dhaka' },
      { icon: ArrowsPointingOutIcon, label: 'Project Area', value: '2.5 Acres' },
      { icon: BuildingOffice2Icon, label: 'Building Type', value: 'Luxury Apartments' },
      { icon: KeyIcon, label: 'Status', value: 'Completed' },
    ],
    gallery: [
        'https://images.unsplash.com/photo-1502672260122-78ae21ce9a00?q=80&w=870&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=870&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14aa?q=80&w=871&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1605276374104-5de67d606b8e?q=80&w=870&auto=format&fit=crop'
    ]
  },
  { 
    id: 'nobodoy-housing',
    name: 'Nobodoy Housing', 
    image: 'https://images.unsplash.com/photo-1600566753190-17f0e278a096?q=80&w=870&auto=format&fit=crop',
    location: 'Nobodoy, Mohammadpur',
    description: 'Affordable yet modern living spaces designed for young professionals and small families. Nobodoy Housing offers a vibrant community atmosphere with thoughtfully designed apartments that maximize space and natural light.',
     features: [
      { icon: MapPinIcon, label: 'Location', value: 'Mohammadpur, Dhaka' },
      { icon: ArrowsPointingOutIcon, label: 'Project Area', value: '4 Acres' },
      { icon: BuildingOffice2Icon, label: 'Building Type', value: 'Apartment Complex' },
      { icon: KeyIcon, label: 'Status', value: 'Ongoing' },
    ],
    gallery: [
       'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=874&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=870&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=870&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1594440024329-8e0571183956?q=80&w=870&auto=format&fit=crop'
    ]
  },
  { 
    id: 'keranigonj-housing',
    name: 'Keranigonj Housing', 
    image: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=870&auto=format&fit=crop',
    location: 'Keranigonj, Dhaka',
    description: 'An expansive township project aiming to create a self-sufficient community. This project includes residential plots, apartments, commercial spaces, schools, and parks, offering a complete living experience just outside the capital.',
     features: [
      { icon: MapPinIcon, label: 'Location', value: 'Keranigonj, Dhaka' },
      { icon: ArrowsPointingOutIcon, label: 'Project Area', value: '50 Acres' },
      { icon: BuildingOffice2Icon, label: 'Building Type', value: 'Township' },
      { icon: KeyIcon, label: 'Status', value: 'Phase 1 Completed' },
    ],
    gallery: [
       'https://images.unsplash.com/photo-1576483473138-72b84a1a7c73?q=80&w=870&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=857&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?q=80&w=870&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=870&auto=format&fit=crop'
    ]
  },
  { 
    id: 'bashundhara-housing',
    name: 'Bashundhara Housing', 
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=870&auto=format&fit=crop',
    location: 'Bashundhara R/A, Dhaka',
    description: 'Exclusive residential plots and villas in one of Dhaka\'s most prestigious neighborhoods. This project caters to an elite clientele, offering privacy, security, and world-class infrastructure in a prime location.',
     features: [
      { icon: MapPinIcon, label: 'Location', value: 'Bashundhara R/A' },
      { icon: ArrowsPointingOutIcon, label: 'Project Area', value: '15 Acres' },
      { icon: BuildingOffice2Icon, label: 'Building Type', value: 'Luxury Villas & Plots' },
      { icon: KeyIcon, label: 'Status', value: 'Sold Out' },
    ],
    gallery: [
       'https://images.unsplash.com/photo-1613553423758-d8425113ab46?q=80&w=774&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1600585153333-066a3a445b91?q=80&w=870&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1617806118233-5cf3b4681a8b?q=80&w=870&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1574873215043-44119461592b?q=80&w=870&auto=format&fit=crop'
    ]
  },
];


export const WHY_CHOOSE_US_FEATURES: Feature[] = [
    { icon: ShieldCheckIcon, title: 'Quality Assurance', description: 'Unwavering commitment to the highest standards of construction and materials.' },
    { icon: CubeTransparentIcon, title: 'Innovative Designs', description: 'Creating modern, functional, and aesthetically pleasing architectural marvels.' },
    { icon: RocketIcon, title: 'Timely Completion', description: 'Delivering projects on schedule without compromising on quality.' },
    { icon: HeartIcon, title: 'Customer Satisfaction', description: 'Our clients are at the heart of everything we do, ensuring their complete happiness.' },
    { icon: LeafIcon, title: 'Sustainable Practices', description: 'Committed to eco-friendly construction and sustainable development.' },
    { icon: TeamIcon, title: 'Experienced Team', description: 'A dedicated team of seasoned professionals and industry experts.' },
];

export const STATS: Stat[] = [
    { value: 15, label: "Years of Experience" },
    { value: 250, label: "Projects Completed" },
    { value: 230, label: "Happy Clients" },
    { value: 150, label: "Expert Workers" },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: "Edenbay transformed our vision into a stunning reality. Their commitment to quality and attention to detail is unmatched. We couldn't be happier with our new commercial space.",
        name: "Samantha Doe",
        role: "CEO, Innovate Inc.",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=250&auto=format&fit=crop"
    },
    {
        quote: "The entire process, from design to completion, was seamless. The team was professional, responsive, and delivered our dream home on time and within budget. Highly recommended!",
        name: "John Smith",
        role: "Homeowner",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=250&auto=format&fit=crop"
    },
    {
        quote: "Working with Edenbay was a pleasure. Their expertise in industrial construction is evident in the final product. A truly reliable and skilled partner.",
        name: "Maria Garcia",
        role: "Operations Manager, LogiCorp",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=250&auto=format&fit=crop"
    },
     {
        quote: "Their innovative designs and sustainable practices were key for us. Edenbay delivered a modern, eco-friendly building that has exceeded all our expectations.",
        name: "Chen Wei",
        role: "Director, GreenTech Solutions",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=250&auto=format&fit=crop"
    }
];

export const CAREER_OPENINGS: Career[] = [
    {
        title: "Senior Project Manager",
        location: "Dhaka, Bangladesh",
        type: "Full-time",
        description: "Oversee and manage large-scale construction projects from conception to completion. Requires 10+ years of experience and a PMP certification."
    },
    {
        title: "Architectural Designer",
        location: "Dhaka, Bangladesh",
        type: "Full-time",
        description: "Join our creative team to design innovative and sustainable residential and commercial buildings. Proficiency in AutoCAD, Revit, and SketchUp is a must."
    },
    {
        title: "Site Engineer",
        location: "Chittagong, Bangladesh",
        type: "Full-time",
        description: "Supervise daily on-site activities, ensure quality control, and maintain safety standards. Bachelor's degree in Civil Engineering required."
    },
    {
        title: "Interior Designer",
        location: "Dhaka, Bangladesh",
        type: "Contract",
        description: "We are seeking a creative interior designer on a contract basis for several high-end residential projects. Strong portfolio required."
    }
];