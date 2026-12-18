const logEntries = [
  {
    slug: "touchdesigner-london",
    year: "2025",
    context: "Presentation · TouchDesigner London Summer 2025",
    title: "Projection Simulator with TouchDesigner",
    summary:
      "An invited presentation at Derivative’s first organised TouchDesigner meetup in London, demonstrating a custom projection mapping simulator built for pre-visualisation and live show planning.",
    paragraphs: [
      "Invited as one of five 30-minute presenters at Derivative’s first organised <a href='https://derivative.ca/event/touchdesigner-event-london-summer-2025/71917' target='_blank' rel='noopener noreferrer'>TouchDesigner Event</a> in London, I presented <em>Projection Simulator with TouchDesigner</em>—a standalone pre-visualisation and prototyping tool built entirely inside TouchDesigner.",
      "Developed for the Ministry of Culture, Sports and Tourism of South Korea, the simulator allows artists, designers, and technicians to test complex projection environments before anything is physically rigged on site. It brings together a timeline editor, cue sheet management, audio and transition tools, and a dedicated lighting module—complete with fixture inventories, channel dimmers, and keyframe animation—so teams can iterate freely without needing access to the physical venue.",
      "During the live walkthrough, I demonstrated how the system previews projection coverage, scale, and lighting cues across orthographic, top-down, and audience-perspective views in real time. I also unpacked the practical challenges of building a full show-control interface from the ground up inside a node-based environment, focusing on how to keep a technically dense pipeline intuitive enough for creative flow."
    ],
    inlineImages: {
      0: "tdlondon-1.webp",
    },
    images: ["tdlondon-2.webp", "tdlondon-nana.webp"],
  },
  {
    slug: "drawing-performance",
    year: "2024 / 2025",
    context: "R&D · Collaboration",
    title: "Movement and Creative Technology: Drawing Performance Project",
    summary:
      "A series of cross-disciplinary R&D collaborations with visual artist Lucy Algar and choreographer Sung Im Her, translating live drawing, dance, and sound into real-time generative visuals.",
    paragraphs: [
      "Over several experimental sessions, I collaborated with visual artist and scenographer <a href='https://www.lucyalgar.com/' target='_blank' rel='noopener noreferrer'>Lucy Algar</a>, choreographer and dancer <a href='https://www.sungimher.com/' target='_blank' rel='noopener noreferrer'>Sung Im Her</a>, and sound designer <a href='https://llorencbas.com/' target='_blank' rel='noopener noreferrer'>Llorenç Bas</a> to explore how physical gesture, live mark-making, and real-time digital systems can respond to one another.",
      "Rather than working toward a fixed stage production, these sessions functioned as open-ended artistic R&D—linking live drawing, electronic sound synthesis, and improvised movement across both indoor and outdoor settings. Using real-time visual processing, I translated body movements alongside the live audio and drawing feeds into reactive particle systems and painterly digital forms.",
      "Working outside of commercial briefs gave us space to test the friction between analogue expression and computational tools—treating the software not as a backdrop, but as an active, responsive partner in a live improvisation."
    ],
    inlineVideos: {
      0: "batd-dance-collab-2.mp4",
    },
    videos: ["batd-dance-collab-3.mp4"],
  },
  {
    slug: "abtt-theatre",
    year: "2025",
    context: "Workshop",
    title: "ABTT Theatre Show 2025 presentation: Real-Time 3D Workflows for Theatre",
    summary:
      "A live demonstration at the ABTT Theatre Show exploring how mobile 3D scanning and Unreal Engine can streamline pre-visualisation and spatial planning for theatre.",
    paragraphs: [
  "Representing BA Theatre Design at Wimbledon College of Arts, I led a live demonstration at the 2025 ABTT(Association of British Theatre Technicians) Theatre Show at Alexandra Palace, titled <em>3D Scanning for Theatre: From Mobile to Unreal Engine</em>. The session looked at how accessible, mobile-first 3D capture tools can bridge physical stagecraft and real-time digital workflows without requiring specialist studio rigs.",
  "I walked attendees through the end-to-end pipeline using Polycam, covering both iOS LiDAR scanning and standard photogrammetry to capture props, performers, and interior or exterior spaces. After a hands-on scanning exercise focused on capture technique—coverage angles, image counts, and avoiding overlap—we looked at cleaning up models and exporting them as meshes, point clouds, and 2D floor plans.",
  "From there, the demonstration moved into Unreal Engine to show how scanned real-world assets hold up in live production contexts, including projection mapping onto sculpted scenic elements and checking rigging clearances and lighting levels. The aim was to show how a single shared 3D scan can serve an entire production team: directors pre-visualising blocking and mood, set designers testing scale and materials, lighting designers plotting rigging and shadow angles before load-in, and engineers mapping out cabling routes and loading points using integrated measurements.",
  "Contributing to UAL’s presence at an event that draws over 3,000 technical theatre specialists and practitioners each year, the session showcased how the college is integrating accessible, real-time digital workflows into its performance design teaching."
    ],
    images: ["abtt-pass.webp"],
  },
  {
    slug: "sedition",
    year: "2023-",
    context: "Artist profile · Interview",
    title: "Represented by Sedition",
    summary:
      "An artist profile and interview with Sedition, following the release of a series of independent visual studies.",
    vimeoId: "684259667?h=7bce861b6c",
    paragraphs: [
    "Alongside my commercial and live production work, I released a small selection of independent digital studies on <a href='https://seditionart.com/users/237803' target='_blank' rel='noopener noreferrer'>Sedition</a>, a curated global platform for limited-edition digital art.",
    "To accompany the release, Sedition recorded a video interview looking at the ideas and technical processes behind the works, and how my background in real-time visuals and stage technology informs smaller, self-initiated pieces. You can view the listed editions on <a href='https://seditionart.com/users/237803' target='_blank' rel='noopener noreferrer'>my Sedition profile</a>, or watch the full interview below."
    ],
  },
];

export default logEntries;
