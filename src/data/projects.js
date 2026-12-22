const campusEnergy = {
    id: 'campus-energy-intelligence',
    title: 'Campus Energy Intelligence',
    tagline: 'Campus Nexus · Lovely Professional University',
    description: 'Explore a 3D model of LPU and compare electricity use across 59 campus locations. Select a building to see its power demand, follow the animated current paths or open the meter table to find the highest loads. The demo uses simulated readings that refresh every five seconds.',
    tags: ['Next.js', 'TypeScript', 'Three.js', 'Python', 'FastAPI', 'LightGBM'],
    highlights: [
        'Switch between current, voltage, power and daily energy on the full-screen map.',
        'Follow an eight-stop guided tour or explore classroom views in Admissions and Block 34.',
        'Search the meter table and jump to buildings with known map locations.',
        'The repository also includes the forecasting and anomaly detection work behind the project.'
    ],
    link: 'https://campus-energy-intelligence-beta.vercel.app/',
    liveLabel: 'Live demo on Vercel',
    github: 'https://github.com/Amit0730/campus-energy-intelligence-and-anomaly-detection',
    gallery: [
        { src: `${import.meta.env.BASE_URL}images/projects/portfolio-campus.jpg`, caption: 'LPU campus with simulated current by building' },
        { src: `${import.meta.env.BASE_URL}images/projects/portfolio-tour.jpg`, caption: 'Guided tour of Admissions, Block 30' },
        { src: `${import.meta.env.BASE_URL}images/projects/portfolio-meters.jpg`, caption: 'Block meters ranked by power demand' }
    ]
};

export const projectsData = [
    {
        id: 'expensy',
        title: 'Expensy',
        description: 'A privacy-first, offline-first personal financial management suite engineered for instant transaction tracking, deterministic mathematical budgeting, and AI-powered intelligence. Features a realistic 3D shallow-water physics engine responding to real-world phone tilt and touch ripples, global custom gallery photo wallpapers behind frosted glassmorphic cards, on-device Google ML Kit OCR receipt scanning with Gemini Vision fallback, certified CFP-grade AI Advisor chat, voice expense logging, Safe-to-Spend™ daily spend pacing, live multi-asset Total Net Worth tracking, split bills & dodge groups with UPI settlement, 8 radical UI design languages (Neomorphism, Glassmorphism, Claymorphism, etc.), and encrypted multi-device Google Firebase synchronization.',
        tags: ['Next.js 14', 'Capacitor', 'Android Native', '3D Physics', 'Firebase', 'Google ML Kit', 'Gemini AI', 'Razorpay UPI'],
        link: '#',
        apkLink: `${import.meta.env.BASE_URL}apks/Expensy_v1.2.5.apk`,
        version: '1.2.5',
        gallery: []
    },
    {
        id: 'pavis',
        title: 'PAVIS',
        tagline: 'Intelligent Windows Security & System Health Monitor',
        logo: `${import.meta.env.BASE_URL}logos/pavis.png`,
        description: 'A local-first Windows security, antivirus orchestration, and system health monitoring desktop application. Runs 12 diagnostic modules (CPU, RAM, Storage, GPU, Battery, Temperature, Windows, Drivers, Security, Network, Startup, History) with Win32 API fallbacks and honest partial-coverage reporting, integrates a background Microsoft Defender full-scan worker, investigates boot-duration anomalies via median/MAD baselines, stores scan history in local SQLite, includes a dark cybersecurity dashboard with system tray launcher, and supports optional loopback-only local Qwen3 AI troubleshooting.',
        highlights: [
            '12 health & diagnostic modules with PowerShell/CIM probes and native Win32 API fallbacks, plus a fast launch-time Quick check.',
            'Isolated Microsoft Defender full-scan worker (below-normal priority, lock-file guard, delayed sign-in scheduling, completion timestamp & detection history checks).',
            '4-stage Startup & Resource Investigation pipeline (Collect → Learn → Investigate → Verify) using median + MAD baselines.',
            'Local SQLite scan history with configurable retention (1–10,000 scans), repeat-finding detection, and duration trend chart.',
            'Plain-language troubleshooting steps with toggleable raw JSON technical evidence and dark/light themes.',
            'Standalone deterministic security agent module (SHA-256 hashing, Shannon entropy, EICAR & script heuristics, reversible quarantine, HMAC-SHA256 loopback mesh) with optional local Qwen3 AI advice.',
            '64-bit C#/.NET launcher with single-instance mutex, system tray icon, and per-user Windows Startup automation.'
        ],
        tags: ['Python 3.12', 'Windows', 'Microsoft Defender', 'PowerShell / Win32', 'SQLite', 'Local Qwen3 AI', 'C# Launcher', 'System Tray'],
        link: 'https://github.com/Amit0730/PAVIS',
        github: 'https://github.com/Amit0730/PAVIS',
        downloadLink: 'https://github.com/Amit0730/PAVIS/releases/download/v1.0.0/PAVIS-v1.0.0-win64.exe',
        downloadLabel: 'Download for Windows',
        version: '1.0.0',
        downloadNote: 'Standalone native Windows x64 executable (11.04 MB, no Python required). Compiled with Nuitka — full source code available on GitHub.',
        gallery: [
            `${import.meta.env.BASE_URL}images/projects/pavis-diagnostics.png`,
            `${import.meta.env.BASE_URL}images/projects/pavis-antivirus.png`,
            `${import.meta.env.BASE_URL}images/projects/pavis-investigation.png`,
            `${import.meta.env.BASE_URL}images/projects/pavis-history.png`,
            `${import.meta.env.BASE_URL}images/projects/pavis-settings.png`
        ]
    },
    campusEnergy,
    {
        id: 'smart-management-system',
        title: 'Smart Management System',
        description: 'A modern, dark-themed hospital and healthcare management system (MediCore). Features interactive patient records, doctor scheduling, department tracking, pharmacy management, and real-time medical dashboard metrics.',
        tags: ['Tailwind CSS', 'JavaScript', 'Live Demo', 'Hospital System'],
        link: 'https://amit0730.github.io/Smart-Management-System/',
        gallery: []
    }
];

export const allWorkspaceProjects = [
    {
        id: 'expensy',
        title: 'Expensy',
        folder: 'ISA / expensy',
        category: 'Mobile & FinTech',
        condition: 'Working',
        description: 'Privacy-first offline personal financial suite with 3D water physics, receipt OCR scanning, certified CFP-grade AI Advisor, and encrypted Firebase sync.',
        tags: ['Next.js 14', 'Capacitor', 'Android Native', '3D Physics', 'Firebase', 'Gemini AI'],
        link: '/project/expensy',
        isInternalRoute: true,
        featured: true
    },
    {
        id: 'pavis',
        title: 'PAVIS',
        folder: 'PAVIS',
        category: 'Security & Systems',
        condition: 'Working',
        logo: `${import.meta.env.BASE_URL}logos/pavis.png`,
        description: 'Local-first Windows security, Microsoft Defender full-scan orchestration, and 12-module system health monitor with SQLite history, startup baselines, system tray launcher, and optional local Qwen3 AI advice.',
        tags: ['Python 3.12', 'Windows', 'Microsoft Defender', 'SQLite', 'Win32 API', 'Local Qwen3 AI'],
        link: '/project/pavis',
        isInternalRoute: true,
        github: 'https://github.com/Amit0730/PAVIS',
        downloadLink: 'https://github.com/Amit0730/PAVIS/releases/download/v1.0.0/PAVIS-v1.0.0-win64.exe',
        downloadLabel: 'Download for Windows',
        featured: true
    },
    {
        id: 'aesthetic-clock',
        title: 'Aesthetic Clock',
        folder: 'ISA / clock-app',
        category: 'Productivity & AI',
        condition: 'Working',
        description: 'A premium, full-screen aesthetic clock experience. It features glassmorphism UI, hidden productivity tools (Timer & Alarm), and a "Study Focus" mode that uses completely local, offline AI (MediaPipe Face Landmarker) to track eye movement and wake the user up via alarm if they fall asleep.',
        tags: ['React', 'Vite', 'MediaPipe AI', 'Glassmorphism'],
        link: '/project/aesthetic-clock',
        isInternalRoute: true,
        liveLink: `${import.meta.env.BASE_URL}aesthetic-time/index.html`,
        apkLink: `${import.meta.env.BASE_URL}apks/clock-app-debug.apk`,
        github: 'https://github.com/Amit0730/clock-app',
        gallery: [],
        featured: false
    },
    {
        ...campusEnergy,
        folder: 'supervised learning',
        category: 'AI & Machine Learning',
        condition: 'Working',
        link: '/project/campus-energy-intelligence',
        liveLink: campusEnergy.link,
        isInternalRoute: true,
        featured: true
    },
    {
        id: 'smart-management-system',
        title: 'Smart Management System',
        folder: 'Smart-Management-System',
        category: 'Web Systems',
        condition: 'Working',
        description: 'Modern hospital and clinic management dashboard (MediCore) with patient records, doctor scheduling, and real-time metrics.',
        tags: ['Tailwind CSS', 'JavaScript', 'Live Demo', 'Hospital System'],
        link: 'https://amit0730.github.io/Smart-Management-System/',
        featured: true
    },
    {
        id: 'dbscan-disaster-hotspots',
        title: 'Disaster Response Hotspot Clustering (SIH26030)',
        folder: 'unsupervised learning',
        category: 'AI & Machine Learning',
        condition: 'Currently Working',
        description: 'Geodesic Haversine DBSCAN spatial clustering platform analyzing drone thermal anomalies and visual probabilities for tactical search & rescue.',
        tags: ['React 19', 'FastAPI', 'DBSCAN', 'Leaflet GIS', 'Scikit-Learn'],
        link: '#',
        github: 'https://github.com/Amit0730/dbscan-disaster-hotspot-intelligence',
        featured: false
    },
    {
        id: 'cam-recognizer',
        title: 'Cam Recognizer Desktop',
        folder: 'cam-recognizer',
        category: 'AI & Computer Vision',
        condition: 'Currently Working',
        description: 'AI-powered desktop vision application running local TensorFlow.js COCO-SSD object recognition models inside an Electron wrapper.',
        tags: ['TensorFlow.js', 'COCO-SSD', 'Electron', 'Vite'],
        link: '#',
        featured: false
    },
    {
        id: 'heat-cam',
        title: 'Heat Cam',
        folder: 'heat-cam',
        category: 'Mobile Apps',
        condition: 'Currently Working',
        description: 'Mobile thermal imaging simulation and visual camera filter application engineered with Capacitor and native Android support.',
        tags: ['Capacitor', 'Android Native', 'Vite', 'Lucide'],
        link: '#',
        featured: false
    },
    {
        id: 'habytix',
        title: 'Habytix',
        folder: 'ISA / Habytix',
        category: 'Mobile & Productivity',
        condition: 'Currently Working',
        description: 'Modern cross-platform habit tracker and goal progress manager engineered with Next.js 15, React 19, and Capacitor.',
        tags: ['Next.js 15', 'React 19', 'Capacitor', 'Tailwind CSS v4', 'TypeScript'],
        link: '#',
        featured: false
    },
    {
        id: 'audixa',
        title: 'Audixa - AI Music Experience',
        folder: 'ISA / Audixa',
        category: 'Media & Web',
        condition: 'Currently Working',
        description: 'Immersive AI audio experience and music streaming player platform built with Node.js, Express, and interactive audio controls.',
        tags: ['Node.js', 'Express', 'AI Audio', 'JavaScript'],
        link: '#',
        featured: false
    },
    {
        id: 'boredo',
        title: 'Boredo Gaming Hub',
        folder: 'ISA / boredo',
        category: 'Games & Web',
        condition: 'Currently Working',
        description: 'Premium offline arcade gaming collection featuring Dino Run, Fruit Slicer, Neon Snake, and Candy Match in glassmorphic UI.',
        tags: ['Next.js', 'React', 'Capacitor', 'Canvas Games'],
        link: '#',
        featured: false
    },
    {
        id: 'linko',
        title: 'Linko Cross-Device Sync',
        folder: 'ISA / linko',
        category: 'Networking & Tools',
        condition: 'Currently Working',
        description: 'High-speed local peer-to-peer cross-device file sharing and clipboard synchronization suite.',
        tags: ['Next.js', 'Android', 'WebRTC', 'Local P2P'],
        link: '#',
        featured: false
    },
    {
        id: 'isa-vpn',
        title: 'ISA-VPN',
        folder: 'ISA / ISA-VPN',
        category: 'Networking & Security',
        condition: 'Currently Working',
        description: 'Secure encrypted proxy and networking tunnel prototype designed for private traffic routing.',
        tags: ['Python', 'Encrypted Proxy', 'Tunneling'],
        link: '#',
        featured: false
    },
    {
        id: 'books-ppt',
        title: "Book's PPT Suite",
        folder: "ISA / Book's Ppt",
        category: 'Tools & Web',
        condition: 'Currently Working',
        description: 'Interactive slide presentation and educational material viewer optimized for mobile and desktop screens.',
        tags: ['HTML5', 'Android Native', 'Presentation Engine'],
        link: '#',
        featured: false
    },
    {
        id: 'amit0730-profile',
        title: 'Amit0730 Developer Profile',
        folder: 'ISA / Amit0730-profile',
        category: 'Profile & Portfolio',
        condition: 'Working',
        description: 'Comprehensive developer showcase featuring dynamic GitHub analytics, technology matrix, and repository badges.',
        tags: ['Markdown', 'GitHub Actions', 'SVG Badges'],
        link: 'https://github.com/Amit0730',
        featured: false
    },
    {
        id: 'amit-cv',
        title: 'Amit-CV Portfolio & CV',
        folder: 'ISA / amit-cv',
        category: 'Web Systems',
        condition: 'Working',
        description: 'Production developer portfolio featuring interactive laser borders, cursor spotlight shaders, and integrated CV document viewer.',
        tags: ['React', 'Vite', 'Framer Motion', 'Lucide React'],
        link: 'https://amit0730.github.io/amit-cv/',
        featured: false
    }
];
