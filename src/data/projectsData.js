// Automatically loads every image/video inside src/assets/images/
const assetModules = import.meta.glob(
  "../assets/images/*.{webp,png,jpg,jpeg,gif,mp4}",
  { eager: true, import: "default" }
);

const getAsset = (filename) => {
  const path = `../assets/images/${filename}`;
  return assetModules[path] || "";
};

const projectsData = [
  {
    id: "01",
    slug: "gtavi",
    hoverTitle: "GTA VI",
    fullTitle: "Grand Theft Auto VI: The Festival",
    year: "2026",
    category: "Live visuals / Media systems",
    cover: getAsset("01-gta-cardib.webp"),
    coverVideo: getAsset("gta-previz2.mp4"),
    media: [],
    // Add extra subpage-only filenames (e.g. "01-detail.jpg", "01-video.mp4") or Vimeo/YouTube embed URLs below:
    blocks: [
      {
        type: "text",
        label: "Brief",
        body: "Celebrating the launch of the long-awaited GTA VI, over 15,000 fans gathered at Mana Wynwood to soak up the sun-drenched energhy of Vice City in this 10-hour music festival. Featuring artists such as Cardi B and Travis Scott, the visual world spanned a main artist stage, a secondary DJ stage for changeovers, and a wrap-around architectural LED ticker. ",
      },
      {
        type: "media",
        items: [
          { src: "gta-previz1.mp4", kind: "video" },
          { src: "gta-previztravis.mp4", kind: "video" },
        ],
      },
      {
        type: "text",
        label: "Method",
        body: "Rather than creating a visual copy of Vice City, motifs like neon lights, waves and palm trees were used as motifs to translate the glamour and dynamism into a live, physical environment. Using TouchDesigner and Notch for beat-reactive masks and control over  975 lighting fixtures including 306 VDO Sceptron halos, kinetic lighting pods and a 4,074-pixel wrap-around LED ticker, each stage was designed to enhance the unique energy of the individual artist.",
      },
      {
        type: "media",
        items: [
          { src: "gta-travisscott.jpg", kind: "image" },
          ]
      },
      {
        type: "media",
        items: [
          { src: "gta-previzjustice.mp4", kind: "video" },
          { src: "gta-justice.mp4", kind: "video" },
        ],
      },
    ]
  },
  {
    id: "02",
    slug: "stranger-things",
    hoverTitle: "STRANGER THINGS",
    fullTitle: "Stranger Things: One Last Adventure Fan Activation",
    year: "2025",
    category: "Immersive experience / Brand activation",
    cover: getAsset("02-strangerthings-onelastadventure.webp"),
    coverVideo: getAsset("strangerthings-cover.mp4"),
    media: [],
    blocks: [
      {
        type: "text",
        label: "Brief",
        body: "Trinity Buoy Wharf transformed into an immersive theme park. Hosting 2,500 superfans who celebrated the final chapter of the iconic Netflix show, Stranger Things, holographic projections and physical sets brought scenes and characters to life.",
      },
      {
        type: "media",
        items: [
          { src: "strangerthings-vecna2.mp4", kind: "video" },
          { src: "strangerthings-audience1.mp4", kind: "video" },
        ],
      },
      {
        type: "text",
        label: "Method",
        body: "The installation paired a 7 × 4.5 m Hologauze mesh with double-stacked 4K rear projection and redundant master/slave playback using 50m HDMI and CAT6 signal path servers to maintain crisp visibility outdoors.",
      },
      {
        type: "media",
        items: [
          {
            src: "strangerthings-diagram.jpg",
            kind: "image",
            alt: "Media system architecture diagram for outdoor holographic visual activation",
          },
          {
            src: "strangerthings-wide.jpg",
            kind: "image",
            alt: "Crowds stand with phhones raised to film a holographic projection of a monster lit in birght red hues.",
          },
        ],
      },
    ],
  },
  /* --- READY SLOT FOR PROJECT 03 (Uncomment when image is uploaded) ---
  {
    id: "03",
    slug: "meta",
    hoverTitle: "Project 03 Title",
    fullTitle: "Project 03 Elaborated Title",
    year: "2025",
    category: "Category",
    cover: getAsset("03-filename.webp"),
    description: ["Project description coming soon."],
    media: [],
  },
  --------------------------------------------------------------------- */
  {
    id: "04",
    slug: "hyperdrive",
    hoverTitle: "SEOUL LIGHT FESTIVAL",
    fullTitle: "2023 Seoul Light Festival: Hyperdrive",
    year: "2023",
    category: "Immersive experience / Public art",
    cover: getAsset("04-hyperdrive.webp"),
    media: [],
    blocks: [
      {
        type: "text",
        label: "BRIEF",
        body: "An international collaboration for the 2023 Seoul Light Festival. Designed to transform the city's nightscape, the temporary pavilion invited visitors into an architectural corridor of synchronized light and motion.",
      },
      {
        type: "media",
        items: [
          { src: "hyperdrive-video2.mp4", kind: "video" },
          ]
      },
      {
        type: "split",
        reverse: true,
        label: "About Seoul Light Festival",
        body: "Starting from 2019, Seoul Light Festival has introduced the public to the art of new media and light instllations across the city's iconic architectures and riverfronts.",
        media: [ { src: "hyperdrive-image3.jpg", kind: "image", alt: "A crowd surrounded by lights and laser effects at an outdoor venue." },
                { src:  "hyperdrive-image2.jpg", kind: "image", alt: "A large-scale scaffolding installed in a park" },
                ],
      },
      {
        type: "text",
        label: "Method",
        body: "The project spanned visual scenario design, spatial simulation, and server-side show control, balancing dense arrays of moving-head fixtures with multi-angle laser rigging. Technical development included architectural layout modeling and system validation to ensure the choreography held up across the full footprint of the 10 x 20m space.",
      },
      {
        type: "media",
        items: [
          { src: "hyperdrive-td.mp4", kind: "video" },
          { src: "hyperdrive-image1.jpg", kind: "image" },
          ],
      },
      {
        type: "media",
        items: [
          { src: "hyperdrive-video1.mp4", kind: "video"},
          ],
      },
      ],
  },
  {
    id: "05",
    slug: "boss-one",
    hoverTitle: "BOSS ONE X LIGHTROOM LONDON",
    fullTitle: "Boss ONE Launch Party at Lightroom London",
    year: "2025",
    category: "Live visuals / Brand activation",
    cover: getAsset("05-hugoboss.webp"),
    coverVideo: getAsset("boss-beckham.mp4"),
    media: [],
     blocks: [
      {
        type: "media",
        items: [
          { src: "boss-intro.mp4", kind: "video" },
        ],
      },
        {
        type: "split",
        label: "Brief",
        body: "Taking place in Lightroom London, a 360-degree monochrome visual world translated the effortless flair of Boss into a visual narrative. Guests including Boss ONE ambassador David Beckham were invited to an immersive evening blending art, fashion, light and motion. ",
        media: { src: "boss-still.jpg", kind: "image", alt: "A large wrap-around projection in a dark venue with a bar in the foreground." },
      },
      {
        type: "text",
        label: "Method",
        body: "Custom spatial projections were authored at 8K per wall to turn Lightroom's vast architectural canvas into a shifting, optical-illusion environment. Visual sequences were paced across three distinct chapters, moving from restrained, minimal brand imagery into reactive, music-driven perspective shifts for the live DJ performances.",
      },
       {
         type: "media",
         items: [
           { src: "boss-lines1.mp4", kind: "video" },
           { src: "boss-still1.jpg", kind: "image", alt: "A large room with walls and floor covered in projected red, white, and black stripes, featuring a central bar and lounge furniture.", caption: "Image:", captionLink: {label: "Hugo Boss", url: "https://group.hugoboss.com/en/newsroom/stories/boss-one-bodywear"}, },
           ],
       },
       ],
  },
 
  {
    id: "06",
    slug: "art-basel-awards",
    hoverTitle: "ART BASEL AWARDS",
    fullTitle: "Art Basel Awards 2025",
    year: "2025",
    category: "Live visuals / Media systems",
    cover: getAsset("06-aba-miami.webp"),
    coverVideo: getAsset("aba-miami-cover.mp4"),
    media: [],
     blocks: [
      {
        type: "text",
        label: "Brief",
        body: "Live show visuals and lighting design for the Art Basel Awards, held at Frank Gehry's New World Center on the eve of Art Basel Miami. Honoring twelve awardees, the evening unfolded across four chapters—arrival, ceremony, performance, and afterparty—guided by a visual arc inspired by the rising sun.",
      },
       {
        type: "media",
        items: [
          {
            src: "aba-miami-previz.mp4",
            kind: "video",
          },
        ],
      },
       {
        type: "text",
        label: "Method",
        body: "Lighting cues and projection mapping were pre-visualized in Depence and executed via grandMA and Millumin across three 1920 × 1080px projection sails in the Performan Hall. Live visual maps of each honouree created with Notch VFX were harmonised with the natural acoustics of the space, forming a seamless audio-visual experience transitioning from cool silver to warm orange as the names were announced. ",
       },
       {
  type: "media",
  items: [
    { src: "aba-miami-texture1.mp4", kind: "video", aspect: "1 / 1" }, // rounded square
    { src: "aba-miami-texture2.mp4", kind: "video", aspect: "4 / 5" }, // taller portrait
  ],
},
       ]
  },
  {
    id: "07",
    slug: "spotify-hq",
    hoverTitle: "SPOTIFY HQ AMSTERDAM",
    fullTitle: "Spotify HQ Amsterdam Welcome Space",
    year: "2026",
    category: "Immersive experience",
    cover: getAsset("spotify-render1.mp4"),
    coverVideo: getAsset("spotify-render2.mp4"),
    media: [],
    blocks: [
      {
        type: "text",
        label: "Brief",
        body: "A permanent architectural LED installation for the entrance lobby of Spotify's Amsterdam headquarters, designed to act as a calm, psychological transition between the street and the workspace.",
      },
       {
         type: "media",
         items: [
           { src: "spotify-pan.mp4", kind: "video" },
           { src: "spotify-zoomout.mp4", kind: "video" }
           ],
       },
      {
        type: "split",
        label: "Method",
        body: "Custom generative software built in TouchDesigner drives colour-gradient narratives tailored to morning, day, evening, and night, paired with MadMapper to receive lighting control protocol to animate LEDs across the ceiling and dual walls behind a soft diffuser. The system runs autonomously on dual redundant Mac Minis with automated daily power schedules and a simplified GUI allowing staff to switch modes or trigger emergency overrides.",
        media: { src: "spotify-wiring-diagram-full.png", kind: "image", alt: "A diagram detailing wiring system for LED panels" },
      },
      {
        type: "media",
        items: [
          { src: "spotify-greenblue2.jpg", kind: "image", alt: "All-around led panel tunnel in green with blue circle in the centre of the ceiling"},
          { src: "spotify-previz1.mp4", kind: "video", aspect: "4023 / 2708"},
          { src: "spotify-greenblue.jpg", kind: "image", alt: "All-around led panel tunnel in blue with green circle in the centre of the ceiling"},
            ],
          },
  ]
  },
  {
    id: "08",
    slug: "nissan",
    hoverTitle: "NISSAN E-POWER",
    fullTitle: "Nissan E-Power Milestone",
    year: "2024",
    category: "Immersive experience / Brand activation",
    cover: getAsset("08-nissan.webp"),
    media: [],
    blocks: [
      {
        type: "media",
        items: [ 
          { src: "https://www.youtube.com/embed/iYU1eD-AXMA?rel=0", alt: "Nissan e-POWER 100K behind-the-scenes film showing projection mapping onto the Qashqai and X-Trail."},
            ],
      },
      {
        type: "text",
        label: "Brief",
        body: "A celebratory projection-mapping showcase marking Nissan's 100,000-unit e-POWER milestone across Europe. Designed to visualize the brand's electrified drivetrain, the installation turned the Qashqai and X-Trail vehicles themselves into dynamic, illuminated sculptures.",
      },
      {
        type: "media",
        items: [
          { src: "nissan-1.jpg", type: "image", alt: "Inner workings of an automobile projected onto a car in a dark room." },
          { src: "nissan-2.jpg", type: "image", alt: "Inner workings of an automobile projected onto a car in a dark room." },
          { src: "nissan-4.jpg", type: "image", alt: "Inner workings of an automobile projected onto a car in a dark room." },
          ],
      },
      {
        type: "text",
        label: "Method",
        body: "Abstract, particle-based projection visuals were precisely mapped onto the bodywork of both vehicles to express the flow of electric charge and kinetic energy. The system synchronised high-brightness projection with the contours of the cars, creating a tactile interplay between physical automotive form and generative light.",
      },
      {
        type: "media",
        items: [
          { src: "nissan-diagram.jpg", type: "image", alt: "Media system diagram for lighting, PC server and projectors." },
          { src: "https://www.youtube.com/embed/vOqAQeIGPaY?rel=0", alt: "Nissan e-POWER 100,000 sales milestone projection mapping making film." },
          ],
      },
  ]
  },
  {
    id: "09",
    slug: "james",
    hoverTitle: "JAMES WORLD TOUR",
    fullTitle: "James World Tour",
    year: "2024 / 2025",
    category: "Live visuals / Media systems",
    cover: getAsset("james-2026-manchester2.jpg"),
    coverVideo: getAsset("james-mobilegod.mp4"),
    media: [],
    blocks: [
      {
        type: "text",
        label: "Brief",
        body: "Live touring visuals for British rock band James across ten arena shows, two warm-up dates, and major festival stages including Glastonbury and Rock in Rio, reaching over half a million fans. Embracing AI and cutting-edge lighting technologies for a powerful, graphics-focused storytelling, the tours highlighted James' ever-evolving music.",
      },
      {
        type: "media",
        items: [
          { src: "james-mobilegod.mp4", kind: "video" },
        ],
      },
      {
        type: "media",
        items: [
          {src: "james-2026-manchester.jpg", kind: "image" },
          ]
      },
      {
        type: "text",
        label: "Method",
        body: "Twenty bespoke cyclical visual pieces were developed to mirror the lyrics and mood of the setlist, complemented by TouchDesigner real-time camera treatments—such as gradually morphing the band and crowd into robotic forms during Mobile Gods. The rig also introduced lasers to a James production for the first time, using translucent scrim panels that remained invisible until caught by a beam.",
      },
      {
        type: "media",
        items: [
          { src: "09-james.webp", kind: "image", alt: "Band plays on stage against a large screen showing visual effects superimposed on live audience memebers."},
          { src: "james-aicontrol.jpg", kind: "image", alt: "Digital interface detailing UI elements to control visual effects."},
          ],
      },
      {
        type: "media",
        items: [
          {
            src: "james-audience.jpg",
            kind: "image",
            alt: "Band plays to a large crowd in an indoors venue.",
          },
        ],
      },
    ],
  },
  {
    id: "10",
    slug: "the-ks-leeds",
    hoverTitle: "The K's TOUR",
    fullTitle: "The K's National Tour",
    year: "2026",
    category: "Live visuals / Media systems",
    cover: getAsset("10-theks-leeds.webp"),
    media: [],
    blocks: [
      {
        type: "split",
        wideMedia: true,
        label: "Brief",
        body: "A live visual system created for indie rock band The K's touring performances, bringing high-impact, reactive graphics uniquely designed to complement lyrics for each set.",
        media: { src: "ks-video-live1.mp4", kind: "video"},
      },
      {
        type: "media",
        items: [
          { src: "ks-video-visuals2.mp4", kind: "video"},
          { src: "ks-still-bw.jpg", kind: "image", alt: "Singer stands on stage during live performance." },
          ],
      },
      {
        type: "text",
        label: "Method",
        body: "TouchDesigner was used to engineer scalable live visual playback and real-time cueing across arena and festival stages, adapting aspect ratios, LED wall/projection feeds, and show control workflows between tour stops.",
      },
      {
        type: "media",
        items: [
          { src: "ks-video-hometown.mp4", kind: "video" },
          ],
      },
      {
        type: "media",
        items: [
          { src: "ks-video-beforefloor.mp4", kind: "video" },
          ],
      },
  ],
  },
 {
    id: "11",
    slug: "cultvr",
    hoverTitle: "CULT VR",
    fullTitle: "Resonance at Cult VR: Presenting a Visual Portrait of Brainwaves",
    year: "2025",
    category: "Immersive experience / Public art",
    cover: getAsset("11-eeg.webp"),
    coverVideo: getAsset("eeg-vertical1.mp4"),
    hero: getAsset("eeg-lily.mp4"),
    media: [],
    blocks: [
      {
    type: "split",
    mediaLayout: "row",
    label: "Brief",
    body: "Resonance was a 45-minute live audiovisual performance at CultVR Lab in Cardiff exploring how human perception and culture filter sensory experience. Five audience participants took participated, turning their real-time cognitive states into an evolving dome-wide visual narrative.",
    media: [
      { src: "eeg-vertical2.mp4", kind: "video" },
      { src: "eeg-vertical1.mp4", kind: "video" },
      ],
      },
      { type: "media",
       items: [ 
         { src: "eeg-forms.jpg", kind: "image", alt: "Abstract digital forms generated from brain wave signals." },
         ],
      },
      {
        type: "text",
        label: "Method",
        body: "Live EEG headsets streamed Alpha, Beta, Theta, and Delta brainwave frequencies into a real-time generative visual system, mapping distinct mental states—from reflective Theta drift to alert Beta focus—into pattern, pulse, motion, and intensity. Guided by spoken prompts moving from inward reflection to collective awareness, each chapter emerged directly from the participants' live neural activity to paint a portrait of their emotions.",
      },
      { type: "media",
       items: [
       { src: "eeg-headset.mp4", kind: "video"},
         { src: "eeg-td.mp4", kind: "video"},
         ],
      },
      { type: "media",
       items: [
         { src: "eeg-dome.mp4", kind: "video" },
         ],
      },
    ],
  },
  {
    id: "12",
    slug: "espolon",
    hoverTitle: "ESPOLÒN TEQUILA",
    fullTitle: "Espolòn Tequila Halloween Activation",
    year: "2026",
    category: "Brand activation / Digital experience",
    cover: getAsset("12-espolon.webp"),
    media: [],
   blocks: [
      {
        type: "split",
        label: "Brief",
        body: "A playful, interactive Halloween activation pop-up for Espolòn Tequila that transformed guests into living calavera-inspired illustrations.",
        media: {
          src: "espolon-app1.mp4",
          kind: "video",
          alt: "Espolòn app vertical walkthrough",
        },
      },
      {
        type: "media",
        items: [
          {
            src: "espolon-app2.mp4",
            kind: "video",
            alt: "Espolòn app interaction",
          },
          {
            src: "espolon-eyes1.webp",
            kind: "image",
            alt: "Photo app with calavera filter",
          },
          {
            src: "espolon-eyes2.webp",
            kind: "image",
            alt: "Photo app with calavera filter",
          },
        ],
      },
      {
        type: "text",
        label: "Method",
        body: "A standalone macOS application was engineered to run a real-time AI face-tracking and mask-mapping pipeline capable of handling up to three guests simultaneously. Designed for unattended operation, the booth launches automatically, captures and archives guest portraits, and includes a hidden admin menu for on-site email customisation and system control.",
      },
    ],
  },
  {
    id: "13",
    slug: "sxsw-london",
    hoverTitle: "ECHO X SXSW LONDON",
    fullTitle: "Connecting Gesture and Nature at SXSW London",
    year: "2025",
    category: "Public art / Immersive experience",
    cover: getAsset("13-sxsw.webp"),
    media: [],
   blocks: [
      {
        type: "text",
        label: "Brief",
        body: "An interactive installation presented at SXSW London 2025, Echo invited visitors to slow down and experience a tangible, real-time link between human gestures and the wider planet through a custom built wind sensor and weather data API.",
      },
     { type: "media",
      items: [
        { src : "sxsw-video.mp4", kind: "video" },
        ],
     },
      {
        type: "split",
        label: "Method",
        body: "A 3D-printed dandelion housing a precision anemometer read breath velocity via an Arduino and Node.js backend, matching the reading to live global GPS coordinates through a public weather API. The returned location and climate data prompted AI-generated imagery and poetry, which were fed through TouchDesigner into Notch VFX to render reactive 4K particle and lighting visuals on a 3 × 2.4 m LED display.",
        media: { src: "sxsw-render.mp4", kind: "video" },
      },
     {
       type: "media",
       items: [
         { src: "sxsw-petal2.jpg", kind: "image", alt: "3d printing individual petals for a wind sensor."},
         { src: "sxsw-petal3.jpg", kind: "image", alt: "3d printed petals arranged to form a flower."},
         { src: "sxsw-petalfinish.jpg", kind: "image", alt: "3d printed flower installed in front of a screen showing an abstract landscape."},
         ],
     },
     { type: "media",
      items: [
        { src: "sxsw-windtext2.mp4", kind: "video" },
         { src: "sxsw-windtext.jpg", kind: "image", alt: "GPS coordinates, wind speed in mph and poetic description of the location relevant to background landscape."},
        ],
     },
    ],
  },
  {
    id: "14",
    slug: "manchester-airport",
    hoverTitle: "MANCHESTER AIRPORT",
    fullTitle: "Manchester Airport Escape Lounges Flight in Light",
    year: "2026",
    category: "Public art",
    cover: getAsset("14-manchesterairport.webp"),
    blocks: [
      {
        type: "text",
        label: "Brief",
        body: "A permanent curved LED installation inside Manchester Airport's VIP Escape Lounge, created to soften the pace of travel with a calm, shifting composition of light and motion. Inspired by Manchester's industrial heritage and global connections, the visuals subtly evoke aircraft contrails, canal ripples, and rising steam.",
      },
      { 
        type: "media",
        items: [
          { src: "manchester-lounge2.mp4", kind: "video" },
          ],
      },
      {
        type: "text",
        label: "Method",
        body: "Animations built in TouchDesigner are mapped via MadMapper to a curved LED wall and back-bar array, running autonomously on a rack-mounted Mac Studio with automated daily power cycles. To guarantee long-term reliability without depending on the airport's Wi-Fi gateway, the lighting network was re-engineered from Art-Net unicast to broadcast—ensuring uninterrupted, flicker-free playback across all controllers.",
      },
      { type: "media",
       items: [
         { src: "manchester-led1.webp", kind: "image", alt: "Curved LED wall in airport lounge.", caption: "Image:", captionLink: {label: "Escape Lounges", url: "https://escapelounges.com/uk/airport-lounges/manchester/terminal-2/executive/artists/"}, },
         ],
      },
      { type: "media",
       items: [
         { src: "manchester-diagram.jpeg", kind: "image", alt: "Media system diagram for curved LED wall." },
         { src: "manchester-lounge1.jpg", kind: "image", alt: "Curved LED wall in airport lounge." },
         ],
      },
      { type: "media",
       items: [
         { src: "manchester-lounge1.mp4", kind: "video" },
         ],
      },
    ],
  },
  {
    id: "15",
    slug: "harrods-windows",
    hoverTitle: "HARRODS CHRISTMAS WINDOWS",
    fullTitle: "Harrods Christmas Windows 2023",
    year: "2023",
    category: "Public art / Brand activation",
    cover: getAsset("15-harrods.webp"),
    media: [],
    blocks: [
      {
        type: "text",
        label: "Brief",
        body: "Festive architectural lighting and animated LED displays for Harrods' iconic Christmas windows in London, alongside a bespoke 9 m Valentino Christmas tree glowing in signature Valentino Pink. Each window required its own tailored rhythm to complement the luxury brand inside while contributing to a cohesive facade.",
      },
      { type: "media",
        items: [
      { src: "harrods-pamella.mp4", kind: "video" },
        ],
      },
      { type: "media",
       items: [
         { src: "harrods-window3.jpg", kind: "image", alt: "Harrods window display featuring gift boxes lit with LED." },
         ],
      },
      {
        type: "split",
        label: "Method",
        body: "Custom LED strip choreography and pixel-mapped animations were programmed across individual window displays and the 9 m tree structure. Lighting sequences—including sweeping bottom-to-top ascents and layered shimmer patterns—were tuned for high visual clarity from street level throughout the winter season.",
        media: { src: "harrods-tree.mp4", kind: "video" },
      },
      { 
        type: "media",
        items: [
          { src: "harrods-making3.jpeg", kind: "image", alt: "LED parts in a box.", aspect: "9/16"},
          { src: "harrods-making1.mp4", kind: "video", alt: "LED parts arranged in a sprial shape.", aspect: "9/16" },
           { src: "harrods-spiral.mp4", kind: "video", aspect: "9/16" },
           ],
      },
      {
        type: "media",
        items: [
          { src: "harrods-tree1.jpg", kind: "image", alt: "Valentino tree lit up in pink." },
          ],
      },
    ],
  },
  {
    id: "16",
    slug: "lapland",
    hoverTitle: "LAPLAND UK",
    fullTitle: "Lapland UK: Magical Winter",
    year: "2024 / 2025",
    category: "Immersive Environment / Theatre design",
    cover: getAsset("16-lapland.webp"),
    coverVideo: getAsset("lapland-pinecone-branches.mp4"),
    media: [],
    blocks: [
      {
        type: "text",
        label: "Brief",
        body: "Theatrical projection visuals for Lapland UK, an immersive winter experience designed to create unforgettable, storybook moments for children and families. Centered around a dramatic arched portal, the visuals framed live performances as guests crossed into the magical world.",
      },
      {
        type: "media",
        items: [
          { src: "lapland-pinecone.mp4", kind: "video" },
          { src: "lapland-branchglow.mp4", kind: "video" },
          { src: "lapland-pinecone-branches.mp4", kind: "video" },
          ],
      },
      { type: "media",
       items: [
         { src: "lapland-td.mp4", kind: "video" },
         ],
      },
      {
        type: "split",
        label: "Method",
        body: "Bespoke door animations and spatial projection simulations were developed to sit seamlessly alongside physical set pieces, animatronics, and atmospheric fog effects. Timing and visual density were carefully calibrated so the projections enhanced the live performers without overpowering the tactile magic of the room.",
        media: { src: "lapland-diagram.jpeg", kind: "image", alt: "Projection simulation with rigging detail." },
      },
      { type: "media",
        items: [
          { src: "lapland-door1.jpg", kind: "image", alt: "Projection simulation for arched door." },
          { src: "lapland-door2.jpg", kind: "image", alt: "Projection simulation for arched door." },
          { src: "lapland-door3.jpg", kind: "image", alt: "Projection simulation for arched door." },
          ],
      },
    ],
  },
  {
    id: "17",
    slug: "boiler-room",
    hoverTitle: "BOILER ROOM",
    fullTitle: "BOILER ROOM VJ",
    year: "2023 / 2024 / 2025",
    category: "Live visuals / Media systems",
    cover: getAsset("17-boiler-clubshy.webp"),
    hero: getAsset("boiler-logo.jpg"),
    media: [],
      blocks: [
        { type: "media",
        items: [
          { src: "boiler-burgess-lineup.jpg", kind: "image", alt: "Lineup poster for Boiler Room featuring DJ EZ and Jyoty."},
          { src: "boiler-nottingham-lineup.jpg", kind: "image", alt: "Lineup poster for Boiler Room collaboration with Coach featuring Clubshy."},
          { src: "boiler-clubshy-lineup.jpg", kind: "image", alt: "Lineup poster for Boiler Room featuring Overmono and Giggs."},
          ],
      },
        {
        type: "text",
        label: "Brief",
        body: "A continuing collaboration with Boiler Room, brininging live visuals, LED, and laser productions to music fans. Each event demands a distinct visual identity tailored to the venue's architecture and the energy of the lineup.",
      },
        { type: "media",
         items: [
           { src: "boiler-clubshyvisual.mp4", kind: "video" },
           { src: "boiler-nottingham.mp4", kind: "video" },
           ],
        },
      {
        type: "text",
        label: "Method",
        body: "Across multiple formats and crowd scales, bespoke media server systems, visual content, and live laser/LED control are designed to respond directly to each performer's set. From intimate club spaces to large-scale outdoor festival stages, media setup utilises TouchDesigner's flexibility.",
      },
        { type: "media",
         items: [
           { src: "boiler-td.mp4", kind: "video" },
           ],
        },
    ],
  },
{
    id: "18",
    slug: "jo-malone",
    hoverTitle: "JO MALONE LONDON",
    fullTitle: "Jo Malone Christmas Windows 2025",
    year: "2025",
    category: "Brand activation",
    cover: getAsset("18-jomalone.webp"),
    hero: getAsset("jomalone-day2.jpg"),
    media: [],
    blocks: [
      {
        type: "text",
        label: "Brief",
        body: "A warm, festive window installation for Jo Malone London's Regent Street flagship store, framing the holiday displays with a glowing architectural LED arch. The design balanced classic luxury retail elegance with subtle, eye-catching motion for passing shoppers.",
      },
      {
        type: "media",
        items: [
          {
            src: "jomalone-day.jpg",
            kind: "image",
            alt: "Passersby in front of Jo Malone London flagship store Christmas windows.",
          },
        ],
      },
      {
        type: "split",
        mediaLayout: "row",
        label: "Method",
        body: "A custom-wired arch housing 160 warm cabochon LED bulbs was driven by a compact playback computer, four decoder units, and dedicated power supplies. Lighting animations programmed to deliver smooth, inviting warmth across both daytime and evening viewing conditions.",
        media: [
          {
            src: "jomalone-panels.jpg",
            kind: "image",
            aspect: "9 / 16",
            alt: "LED wiring detail behind panels.",
          },
          { src: "jomalone-making2.mp4", kind: "video", aspect: "9 / 16" },
        ],
      },
      { type: "media",
       items: [
         { src: "jomalone-night.mp4", kind: "video"},
         ],
      },
    ],
  },
  {
    id: "19",
    slug: "selfridges",
    hoverTitle: "Selfridges X Charlotte Tilbury",
    fullTitle: "Animatronics for Charlotte Tilbury Pop Up at Selfridges",
    year: "2023",
    category: "Brand activation / Public Art",
    cover: getAsset("19-charlottetilbury.webp"), 
     media: [],
      blocks: [
      {
        type: "media",
        items: [ 
          { src: "https://www.youtube.com/embed/ZMKd1qv90C0?rel=0", alt: "Charlotte Tilbury and Disney100 collaboration at Selfridges: promotion film." },
            ],
        },
      {
        type: "text",
        label: "Brief",
        body: "An interactive, kinetic pop-up installation at Selfridges celebrating the collaboration between Charlotte Tilbury and Disney's 100th anniversary. Designed to draw footfall and spark playful engagement, the centrepiece invited shoppers to step into a fun, prize-giving beauty experience.",
      },
      { type: "media",
         items: [
           { src: "charlottetilbury-img1.jpg", kind: "image", alt: "A glowing “Make Your Beauty Dreams Come True” arch frames a giant lotion pot in a department store display, creating a playful, glamorous mood."},
           { src: "charlottetilbury-coin.mp4", kind: "video" },
       ],
      },
      {
        type: "text",
        label: "Method",
        body: "Centered around a suspended, oversized Magic Cream pot framed by illuminated arches, the installation paired coin-triggered mechanical activation with synchronized audio and lighting cues. Dropping a gold token initiated a theatrical reveal sequence, turning a retail touchpoint into a memorable, shareable moment.",
      },
       { type: "media",
         items: [
           { src: "charlottetilbury-window.jpg", kind: "image", alt: "Shoppers browse a bright beauty store behind glass; glowing gold arches, elegant displays and warm lighting create a lively atmosphere." },
       ],
      },
    ],
  },
  {
    id: "20",
    slug: "ice-spice",
    hoverTitle: "SPOTIFY X ICE SPICE",
    fullTitle: "Spotify After Party with Ice Spice",
    year: "2023",
    category: "Brand activation / Immersive experience",
    cover: getAsset("20-icespice.webp"),
    hero: getAsset("icespice-logo-visual.webp"),
    media: [],
      blocks: [
      {
        type: "text",
        label: "Brief",
        body: "A Y2K-inspired visual environment for Spotify's 2023 Ice Spice afterparty, combining stage-style LED architecture with an interactive photo-op space. Built around a glowing hexagonal structure and dual LED pillars, the setup gave guests a high-energy, social-ready backdrop throughout the night.",
      },
        { type: "media",
         items: [
           { src: "icespice-logo-visual.webp", kind: "image", alt: "Variations of logo layout for an immersive LED installation."},
           ],
        },
      {
        type: "text",
        label: "Method",
        body: "Ten to twenty bespoke VJ loops were created for the hexagonal booth and flanking LED pillars, paired with a TouchDesigner-driven interactive system integrating infrared sensors and a live camera feed with real-time visual effects.",
      },
        { type: "media",
         items: [
           { src: "icespice-img1.jpg", kind: "image", alt: "Ice Spice stands inside a 360-degree LED installation." },
           { src: "icespice-img3.jpeg", kind: "image", alt: "A woman posing inside a 360-degree LED installation." },
           { src: "icespice-img2.jpeg", kind: "image", alt: "Two women posing inside a 360-degree LED installation.", caption: "Images:", captionLink: {label: "That Grape Juice", url: "https://thatgrapejuice.net/2023/07/ice-spice-heats-london-town-spotify-afterparty/"}, },
           ],
        },
    ],
  },
  {
    id: "21",
    slug: "printworks",
    hoverTitle: "PRINTWORKS X TRICK",
    fullTitle: "VJ at Printworks featuring Patrick Topping from Trick Label",
    year: "2023",
    category: "Live visuals / Media systems",
    cover: getAsset("21-printworks.webp"),
    coverVideo: getAsset("printworks-video2.mp4"),
    hero: getAsset("printworks-wide1.jpg"),
    media: [],
     blocks: [
      {
        type: "text",
        label: "Brief",
        body: "Live laser design and show control for Patrick Topping's Trick label takeover at London's iconic Printworks venue. Set within the cavernous Press Halls beneath cloud-shaped overhead rigging, the production amplified the raw, high-energy atmosphere of the night.",
      },
       {
        type: "media",
        layout: "stackLeft",
        items: [
          { src: "printworks-wide2.jpg", kind: "image", alt: "A crowd at a concert holds up phones toward a stage featuring a large screen with a lightning bolt graphic and orange laser lights."},
          { src: "printworks-wide1.jpg", kind: "image", alt: "A crowd at a concert holds up phones toward a stage featuring a large screen with a lightning bolt graphic and blue lights." },
          { src: "printworks-vertical.jpg", kind: "image", alt: "A dense concert crowd faces a tall LED screen flashing neon pink, blue, and white graphics in a dark, purple-lit venue, creating an energetic mood." },
          ],
        },
      {
        type: "text",
        label: "Method",
        body: "Precision laser choreography was programmed and operated live in TouchDesigner to cut through the industrial architecture and interact with the suspended cloud structures. The visual pacing tracked the build-ups and drops of the lineup, turning the scale of the hall into a responsive light instrument.",
      },
       { type: "media",
        items: [
          { src: "printworks-insta.mp4", kind: "video", aspect: "9/16"},
          ],
       },
    ],
  },
];

export { getAsset };
export default projectsData;
