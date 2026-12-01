import { assetUrl } from "@/lib/assets"

export interface ProjectMilestone {
  date: string
  title: string
  description: string
  location?: string
  /** Two-letter flag drawn next to the location pin. Omit for no flag. */
  flag?: "cn" | "us"
  /**
   * When set, the milestone becomes a jump target: clicking it focuses the
   * matching star cluster and scrolls to its photos. Must match a
   * `starClusters[].id` on the same config, otherwise the milestone stays plain.
   */
  clusterId?: string
}

export interface SubProject {
  id: string
  title: string
  summary?: string
  journey?: string
  mediaPrefix?: string
  mediaFilter?: string[]
}

/**
 * One cluster in a star-grouped constellation: photos from a subfolder of the
 * project prefix, shown together and labelled with where and when it happened.
 * `folder` is relative to the project's own R2 prefix, so the parent path is
 * only ever written in one place (the auto-discovered prefix).
 */
export interface ProjectStarCluster {
  id: string
  label: string
  date: string
  /** Short rooftop/setting note shown under the label, e.g. "Steep asphalt-shingle roof". */
  detail?: string
  /** Longer narrative shown as a field note when this cluster is selected in the sky. */
  story?: string
  /** Full R2 prefix if pulling from outside the project's default prefix. */
  prefix?: string
  /** Subfolder relative to the project's own R2 prefix. Omit when the cluster's photos live directly in the project root folder (use mediaFilter to pick them out of the shared folder). */
  folder?: string
  mediaFilter?: string[]
  /** Section heading the cluster is filed under in the constellation tab bar, e.g. "Cruciferous Guild". */
  group?: string
}

export interface CreativeProjectConfig {
  title?: string
  subtitle?: string
  description?: string
  tags?: string[]
  cover?: string
  previewFit?: "cover" | "contain"
  clusterSectionTitle?: string
  clusterSectionSubtitle?: string
  clusterEmptyMessage?: string
  captions?: Record<string, string>
  inspiration?: {
    narrative: string
  }
  mission?: {
    narrative: string
  }
  milestones?: ProjectMilestone[]
  subprojects?: SubProject[]
  starClusters?: ProjectStarCluster[]
}

export const creativeProjectOverrides: Record<string, CreativeProjectConfig> = {
  "highschool-turbine": {
    title: "Wrangling the wind: High-school turbine carving & carbon fiber spins",
    subtitle: "Inner Mongolian breezes, hands-on blade carving, and renewable energy roots",
    tags: ["sustainability", "engineering", "DIY", "renewable energy"],
    description:
      "After witnessing the winds of Inner Mongolia and observing wind and solar technologies begin to gain traction around the world, I undertook my first endeavor: carving and assembling a wind turbine from carbon fiber.",
    inspiration: {
      narrative:
        "Sustainability and resource equity have been the driving forces throughout my life. In high school, after witnessing the winds of Inner Mongolia and observing wind and solar technologies begin to gain traction around the world, I undertook my first endeavor: carving and assembling a wind turbine from carbon fiber.",
    },
    mission: {
      narrative:
        "Engineering became the vehicle through which I could build systems that empower people with access to energy. That first turbine was far from the most efficient given the limited resources available to a high school student at the time, yet it established the foundation upon which my entire career has been built.",
    },
    milestones: [
      {
        date: "High School",
        title: "The Spark",
        description:
          "After witnessing the winds of Inner Mongolia and observing renewable energy technologies gain momentum globally, I embarked upon my first independent endeavor in sustainability.",
        location: "High School, Hong Kong",
        flag: "cn",
      },
      {
        date: "High School",
        title: "The Build",
        description:
          "Designed, carved and assembled a wind turbine from carbon fiber, undertaking the full engineering lifecycle from concept to fabrication.",
        location: "High School, Hong Kong",
        flag: "cn",
      },
      {
        date: "High School",
        title: "What It Meant",
        description:
          "Though limited by the resources available to a high school student, the experience proved foundational. It established the trajectory for a lifelong commitment to building technologies that democratize access to clean energy.",
        location: "High School, Hong Kong",
        flag: "cn",
      },
    ],
  },
  "edible-science-experiments": {
    title: "Kitchen alchemy: Edible science experiments in nutrient density",
    subtitle: "Casein emulsification, sodium citrate chemistry & cruciferous homesteading",
    tags: ["food science", "nutrition", "gastronomy", "DIY"],
    description:
      "Optimizing the Venn diagram of nutrient density and gastronomical bliss points through hands-on kitchen experimentation.",
    inspiration: {
      narrative:
        "Food is both sustenance and art. These experiments explore the intersection of nutritional science and culinary delight, pushing the boundaries of what healthy food can taste like.",
    },
    mission: {
      narrative:
        "Optimizing the Venn diagram of nutrient density and gastronomical bliss points. Every experiment is a step toward food that nourishes the body while delighting the palate.",
    },
    subprojects: [
      {
        id: "protein-cheese",
        title: "Protein Powered Melty Cheese",
        summary: "The science of sodium citrate and fat-free cheese sauces",
        journey:
          "Fat-free cheese refuses to melt smoothly, the casein proteins seize without fat's lubrication. Sodium citrate, made from vinegar and baking soda, changes everything: it emulsifies the proteins, turning a clumpy failure into a rich, creamy, thermoreversible sauce.",
        mediaPrefix: "projects/edible science experiments/",
        mediaFilter: ["cheese", "sodium", "melty", "protein", "DIY melty"],
      },
      {
        id: "cruciferous-homesteading",
        title: "Cruciferous Homesteading",
        summary: "Growing and cooking with cruciferous vegetables",
        mediaPrefix: "projects/edible science experiments/cruciferous-homesteading/",
      },
    ],
  },
  "tunneling-visions-into-graphite-cellulose-and-lignin": {
    title: "Mind meanderings: cultivating visions in graphite, cellulose and lignin",
    subtitle: "Sketchbook studies, process drafts, and cultivating inspirations in graphite",
    tags: ["drawing", "art", "renewable energy", "women empowerment", "fine art"],
    description:
      "The creative process from initial sketchbook drafts to finished works: cultivating inspirations through graphite, cellulose, and lignin to amplify stories of empowerment and resilience.",
    inspiration: {
      narrative:
        "Drawing is a form of tunneling into the subconscious, extracting visions that words cannot capture. Each piece channels the stories of those who inspire change.",
    },
    mission: {
      narrative:
        "Collecting the planet's inspirations and using my pencil to serve as their megaphone. Through graphite, cellulose, and lignin, these drawings amplify voices of empowerment and revolution.",
    },
    milestones: [
      {
        date: "2023",
        title: "Women and Watts",
        description:
          "Inspired by Barefoot Grandmothers, women empowering communities with renewable energy. Graphite on paper, signed 2023.",
        clusterId: "women-and-watts",
      },
      {
        date: "2024",
        title: "Women Fight Back",
        description:
          "Inspired by Sola-Afghanistan and the women who make up half the sky. Graphite on paper, signed 2024.",
        clusterId: "women-fight-back",
      },
    ],
    starClusters: [
      {
        id: "women-and-watts",
        label: "Women and Watts",
        date: "2023",
        detail: "Graphite on paper",
        mediaFilter: ["women and watts"],
      },
      {
        id: "women-fight-back",
        label: "Women Fight Back",
        date: "2024",
        detail: "Graphite on paper",
        mediaFilter: ["women fight back"],
      },
    ],
  },
  "grid-alternatives-habitat-for-humanity": {
    title: "Torquing rails under the sun: Community solar & Habitat builds",
    subtitle: "Three volunteer solar installs, 2007",
    cover: "San Bruno 5-26-07/516832024_0ef56d837c_b.jpg",
    clusterSectionTitle: "The Rooftops",
    clusterSectionSubtitle:
      "Every star is a photo from one of 3 volunteer installs, grouped by location and ordered by date. Jump to a rooftop from a milestone above, select one below to expand it, or click any star to open it.",
    clusterEmptyMessage: "No installation photos yet",
    tags: ["solar", "volunteering", "community solar", "nonprofit", "installation"],
    description:
      "Volunteer solar installations completed with Grid Alternatives and Habitat for Humanity between May and September of 2007: a flat gravel roof in San Bruno, a steep shingle pitch in Yolo County, and a brand new Habitat build in Santa Cruz.",
    inspiration: {
      narrative:
        "Solar is only ever installed on an actual roof, and the roofs that would benefit the most are frequently the last in line. Grid Alternatives and Habitat for Humanity were both working to open that line up, pairing volunteer labor with homes that needed it, and I wanted to learn the trade with my hands rather than from a manual.",
    },
    mission: {
      narrative:
        "These were long days of carrying rails up ladders, torquing mounts in the sun, and landing the final connection in a garage, given freely beside crews of neighbors. Nearly two decades on, every array in this set is still lowering somebody's electric bill, and the habit of building access one rooftop at a time has stayed with me ever since.",
    },
    milestones: [
      {
        date: "May 26, 2007",
        title: "The Flat Roof",
        description:
          "The first install of the set went onto a flat tar-and-gravel roof above a hillside neighborhood. Rails were laid low across the gravel and the modules bolted down row by row, with the crew in matching volunteer shirts by the time the array was producing.",
        location: "San Bruno, California",
        flag: "us",
        clusterId: "san-bruno",
      },
      {
        date: "July 28, 2007",
        title: "The Steep Pitch",
        description:
          "Midsummer moved the work to a steep asphalt-shingle roof in Yolo County, where everyone clipped into fall-arrest harnesses before stepping onto the pitch. Rails were leveled and torqued through the heat, and the inverter came open at the end of the day for commissioning.",
        location: "Yolo County, California",
        flag: "us",
        clusterId: "yolo-county",
      },
      {
        date: "September 8, 2007",
        title: "The New Build",
        description:
          "The final install landed on a freshly shingled Habitat build in Santa Cruz. Modules went up the ladder by hand, and the day closed in the garage with a string inverter, an AC disconnect, and the panel tie-in that put the system into service.",
        location: "Santa Cruz, California",
        flag: "us",
        clusterId: "santa-cruz",
      },
    ],
    starClusters: [
      {
        id: "san-bruno",
        label: "San Bruno",
        date: "May 26, 2007",
        detail: "Flat tar-and-gravel roof",
        folder: "San Bruno 5-26-07",
      },
      {
        id: "yolo-county",
        label: "Yolo County",
        date: "July 28, 2007",
        detail: "Steep asphalt-shingle roof",
        folder: "Yolo County 7-28-07",
      },
      {
        id: "santa-cruz",
        label: "Santa Cruz",
        date: "September 8, 2007",
        detail: "New-build shingle roof",
        folder: "Habitat Santa Cruz 9-8-07",
      },
    ],
  },
  "earning-a-dollar": {
    title: "The football's journey: how to earn a dollar",
    subtitle: "A coastal sandstone scramble and an earned dollar bill, October 2006",
    cover: "dollarstoryline.JPG",
    previewFit: "contain",
    clusterSectionTitle: "The Ascent in Photos",
    clusterSectionSubtitle:
      "Every star marks a photo from the October 7, 2006 coastal cliff climb, ordered from the beach approach to the summit crest and final bounty.",
    clusterEmptyMessage: "No climbing photos loaded",
    tags: ["rock climbing", "coastal scramble", "adventure", "storyboard", "California coast"],
    description:
      "A high-stakes coastal sandstone bluff scramble along the Pacific ocean cliffs in October 2006. Scaling the sheer chimney, scrambling loose pitches, cresting the sunlit summit, and claiming the earned reward: a signed one-dollar bill inscribed '2d, I don't kneed this anymore!'",
    inspiration: {
      narrative:
        "Sometimes the most enduring currency is not what can be spent, but what is earned through grit, friction, and an afternoon scrambling up a crumbling ocean bluff. The dare was simple, the climb was real, and the reward was permanent.",
    },
    mission: {
      narrative:
        "Tracing the vertical line from sea-level sand to the bluff crest. Every handhold tested, every foothold negotiated on loose clay and sandstone, crowned with a sweeping ocean vista and a framed keepsake that made knees and nerves worth it.",
    },
    milestones: [
      {
        date: "Oct 7, 2006 · 6:43 PM",
        title: "The Beach Approach",
        description:
          "Setting out across the broad sandy cove beneath the towering coastal bluffs, scoping out the line of ascent against the sheer cliffs.",
        location: "Coastal Beach, California",
        flag: "us",
        clusterId: "beach-approach",
      },
      {
        date: "Oct 7, 2006 · 6:56 PM",
        title: "Scoping the Base & Footing",
        description:
          "Reaching the foot of the bluff, testing the first footholds on the crumbly sandstone bench and committing to the climb.",
        location: "Bluff Base, California",
        flag: "us",
        clusterId: "base-approach",
      },
      {
        date: "Oct 7, 2006 · 7:14 PM",
        title: "The Chimney Scramble",
        description:
          "Stemming inside the narrow sandstone chimney crevice, wedging hands and shoes between opposing walls to gain elevation in the shadowed slot.",
        location: "Chimney Slot, California",
        flag: "us",
        clusterId: "chimney-scramble",
      },
      {
        date: "Oct 7, 2006 · 7:24 PM",
        title: "The Sheer Pitch & Ridge",
        description:
          "Emerging onto open sandstone faces and knife-edge gullies, picking a careful line as the golden late-afternoon sun lit the rock face.",
        location: "Upper Ridge, California",
        flag: "us",
        clusterId: "sheer-pitch",
      },
      {
        date: "Oct 7, 2006 · 7:30 PM",
        title: "Summit & Pacific Vista",
        description:
          "Pulling up over the final crest to stand triumphant on the summit ridge, smiling against the open sky and ocean horizon.",
        location: "Bluff Summit, California",
        flag: "us",
        clusterId: "summit-vista",
      },
      {
        date: "Oct 28, 2006",
        title: "The Bounty: Dollar Earned",
        description:
          "The wager settled: a Series 2003A Federal Reserve one-dollar bill inscribed '2d, I don't kneed this anymore!', forever commemorated in the 10-panel comic storyboard.",
        location: "California",
        flag: "us",
        clusterId: "the-bounty",
      },
    ],
    starClusters: [
      {
        id: "beach-approach",
        label: "Beach Approach",
        date: "Oct 7, 2006 · 6:43 PM",
        detail: "Sandy cove beneath the cliffs",
        mediaFilter: ["IMG_3016", "IMG_3019"],
      },
      {
        id: "base-approach",
        label: "Base & Footing",
        date: "Oct 7, 2006 · 6:56 PM",
        detail: "Scoping the sandstone line",
        mediaFilter: ["IMG_3026"],
      },
      {
        id: "chimney-scramble",
        label: "Chimney Scramble",
        date: "Oct 7, 2006 · 7:14 PM",
        detail: "Narrow rock crevice & stem",
        mediaFilter: ["IMG_3063", "IMG_3070", "IMG_3073"],
      },
      {
        id: "sheer-pitch",
        label: "Sheer Pitch & Ridge",
        date: "Oct 7, 2006 · 7:24 PM",
        detail: "Loose sandstone & ridge ascent",
        mediaFilter: ["IMG_3076", "IMG_3078", "IMG_3084", "IMG_3088", "IMG_3089"],
      },
      {
        id: "summit-vista",
        label: "Summit Crest",
        date: "Oct 7, 2006 · 7:30 PM",
        detail: "Standing atop the bluffs",
        mediaFilter: ["IMG_3104", "IMG_3106", "IMG_3107"],
      },
      {
        id: "the-bounty",
        label: "The Bounty",
        date: "Oct 28, 2006",
        detail: "Signed $1 bill & comic storyboard",
        mediaFilter: ["dollar"],
      },
    ],
    captions: {
      "IMG_3016.jpg": "The beginning: looking up at the towering coastal sandstone bluffs from the wide sandy beach.",
      "IMG_3019.jpg": "Walking out toward the base of the cliffs to find a route up.",
      "IMG_3026.jpg": "Starting the scramble: hands and sneakers on the lower sandstone bench.",
      "IMG_3063.jpg": "Stemming inside the steep chimney crevice, working upward between sandstone walls.",
      "IMG_3070.jpg": "Finding a foothold in the steep gully as the pitch steepens.",
      "IMG_3073.jpg": "Wedged deep in the chimney, pushing upward with both hands.",
      "IMG_3076.jpg": "Traversing out onto the open sunlit ridge, mindful of loose crumbly sandstone.",
      "IMG_3078.jpg": "Scaling higher up the golden sandstone slope toward the ridgeline.",
      "IMG_3084.jpg": "Gaining height on the exposed bluff face with the deep blue Pacific sky above.",
      "IMG_3088.jpg": "Working through the upper rock bands just below the crest.",
      "IMG_3089.jpg": "Securing handholds on the upper slope, eyes on the summit.",
      "IMG_3104.jpg": "Pulling up over the final lip onto the top ridge.",
      "IMG_3106.jpg": "Standing victorious atop the bluff ridge against the bright blue sky.",
      "IMG_3107.jpg": "Summit victory: standing on the peak, grinning after earning the dollar.",
      "dollar.jpg": "The prize: '2d, I don't kneed this anymore!' signed with ink on a Series 2003A dollar bill.",
      "dollarstoryline.JPG": "The complete comic storyboard: 'how to earn a dollar.' compiling the ascent and the dollar note.",
    },
  },
  "mission-tweedy": {
    title: "Mission impossible: Codename Tweedy",
    subtitle: "A road sign heist, a farewell keepsake, and high school camaraderie, 2002–2005",
    cover: "sign 11_mod.jpg",
    previewFit: "contain",
    clusterSectionTitle: "The Keepsake in Photos",
    clusterSectionSubtitle:
      "Every star marks an artifact from the Tweedy Road mission, from the front street sign to the reverse farewell letters and stop-motion frames.",
    clusterEmptyMessage: "No sign photos loaded",
    tags: ["keepsake", "street art", "Hong Kong", "high school", "nostalgia", "interactive sign"],
    description:
      "The legendary tale of the Tweed Road (陶域道) street sign in Hong Kong. After friends sneakily added a 'y' to christen it 'Tweedy Road' and the city replaced it, a clandestine farewell operation liberated the sign, transforming it into a cherished double-sided memory board signed by lifelong friends.",
    inspiration: {
      narrative:
        "In high school, friendship is lived in the small rebellions, inside jokes, and shared spaces that become sacred. Tweedy Road was our tribute to 2D, a little stroke of ink on a city street that turned the ordinary landscape into a personal landmark.",
    },
    mission: {
      narrative:
        "When the city replaced the altered sign, our friends took matters into their own hands: 'illegal actions have been taken just for you :)'. The liberated sign became a traveling canvas: front side bearing the bold 'Tweedy Road / 陶域道', reverse side covered in handwritten letters, photos, signatures, and reminders that 'dinosaurs crush turtles!'",
    },
    milestones: [
      {
        date: "2002",
        title: "The 'Y' Alteration",
        description:
          "Sneaking a custom 'y' onto the official Tweed Road (陶域道) street sign in Hong Kong to claim it as 'Tweedy Road' for 2D.",
        location: "Tweed Road, Hong Kong",
        flag: "cn",
        clusterId: "the-sign-front",
      },
      {
        date: "June 8, 2005",
        title: "The Swap & The Heist",
        description:
          "The municipal government noticed and replaced the sign with an unaltered one. Before graduation and parting ways, friends staged a playful operation to liberate the sign.",
        location: "Hong Kong",
        flag: "cn",
        clusterId: "the-sign-front",
      },
      {
        date: "June 2005 – Sept 2006",
        title: "The Farewell Keepsake",
        description:
          "The reverse of the sign was covered with Polaroids, sticker photos, inside jokes, and heartfelt farewell messages before Trudie set off for the West Coast.",
        location: "Hong Kong to West Coast",
        flag: "us",
        clusterId: "the-memory-board",
      },
      {
        date: "2005–2006",
        title: "Stop-Motion & Perspectives",
        description:
          "Documented in animated stop-motion frames and perspective angles, immortalizing the sign that traveled across continents.",
        location: "Pacific Crossing",
        flag: "us",
        clusterId: "animations",
      },
    ],
    starClusters: [
      {
        id: "the-sign-front",
        label: "The Street Sign (Front)",
        date: "June 8, 2005",
        detail: "Tweedy Road / 陶域道 & Macro Tiles",
        mediaFilter: ["s1", "s2", "s3", "s4", "s5", "sign 11_mod"],
      },
      {
        id: "the-memory-board",
        label: "Farewell Canvas (Back)",
        date: "June 2005 – Sept 2006",
        detail: "Letters, polaroids & signatures",
        mediaFilter: ["sign 01", "sign 03", "sign 04", "sign 05", "sign 07", "sign 09_mod", "sign 12"],
      },
      {
        id: "animations",
        label: "Stop-Motion & Perspectives",
        date: "2005–2006",
        detail: "Animated perspective & frames",
        mediaFilter: ["gif"],
      },
    ],
    captions: {
      "sign 11_mod.jpg": "The official Tweedy Road / 陶域道 street sign, liberated and photographed on a suitcase.",
      "sign 09_mod.jpg": "The complete reverse side: letters, photos, signatures, and memories from high school friends.",
      "s1.jpg": "Sign closeup: left edge and 'Tw...' / '陶...' character.",
      "s2.jpg": "Sign closeup: 'Tweed...' and traditional Chinese '陶域...' characters.",
      "s3.jpg": "Sign closeup: '...eedy R...' with the fateful 'y' added, and '...域道'.",
      "s4.jpg": "Sign closeup: '...y Road' and '...戈道'.",
      "s5.jpg": "Sign closeup: right corner showing the mounting holes and border.",
      "sign 01.JPG": "Letter from Dina & Susan: 'Hey there Trudz! ... illegal actions have been taken just for you :) ... dinosaurs crush turtles!'",
      "sign 03.JPG": "Handwritten note and confession: 'The y on the previous Tweedy Road yes. That was me!'",
      "sign 04.JPG": "Photo collage of high school friends and inside jokes.",
      "sign 05.JPG": "Notes from friends: 'Take care of yourself, work hard but play hard & sleep hard too!!'",
      "sign 07.JPG": "Friend messages and doodles: 'Turtle track forever... miss u trudz!'",
      "sign 12.JPG": "Signature corner: '2D 10/04/02' and farewell hugz.",
      "sign.gif": "Stop-motion animation showing sequential frames around the sign.",
      "sign-perspective.gif": "Perspective tilt animation highlighting the metallic road sign.",
    },
  },
  "mad-scientists-homesteading-endeavors": {
    title: "Mad scientist's homesteading endeavors: kitchen alchemy, cultivation and forage",
    subtitle: "From casein molecular gastronomy to oyster flushes, Stanford brassicas & moringa",
    // Cover from the mushroom section, the most representative of Trudie's work
    cover: assetUrl("projects/homestead/funghi/sf_magic_gift/housewarming_01.JPG"),
    previewFit: "cover",
    clusterSectionTitle: "The Living Constellation: Plants, Fungi & Alchemy Across Time",
    clusterSectionSubtitle:
      "Every cluster marks an epoch in cultivation and culinary science, mapped by plant type, microclimate, and chronological trajectory. Click any cluster tab to lazily load its galaxy of images.",
    clusterEmptyMessage: "No artifacts loaded for this cluster",
    tags: ["homestead", "food science", "mycelium", "cruciferous", "permaculture", "foraging", "gastronomy", "biochemistry"],
    description:
      "Bridging the laboratory bench and the soil: deconstructing cheese sauces with sodium citrate chelation, fruiting oyster mushroom mycelium on sawdust, tracking brassica ontogeny from Stanford Farm cotyledons to winter rosettes, and cultivating drought-resilient moringa and succulent purslane.",
    inspiration: {
      narrative:
        "Homesteading and culinary experimentation are not escapes from engineering: they are systems thinking in its most intimate, tangible, and delicious medium. Whether observing the mathematical branching of brassica cotyledons at the Stanford farm, nurturing subterranean fungal networks, or balancing ionic calcium charges in a hot emulsion, working with living biology demands humility, precise observation, and constant curiosity.",
    },
    mission: {
      narrative:
        "To deconstruct the boundary between laboratory science, regenerative cultivation, and everyday food. By treating the garden as a distributed ecosystem and the kitchen as an open-source chemistry bench, we cultivate food sovereignty, celebrate nutrient density, and find wonder in the quiet intelligence of plants and fungi.",
    },
    milestones: [
      {
        date: "2012",
        title: "Cotyledon to Canopy: Brassica Genesis",
        description:
          "Germinating broccoli seeds in greenhouse flat trays at the Stanford Campus Farm. Documenting embryonic cotyledon unfolding, first serrated true leaves, root plug development, and bed transplantation.",
        location: "Stanford Campus Farm, Palo Alto, CA",
        flag: "us",
        clusterId: "broccoli-2012",
      },
      {
        date: "2016–2018",
        title: "Forest Floor Forays & Spore Walks",
        description:
          "Wandering damp Northern California coastal conifer and oak understories with a macro lens, hunting wild polypores, turkey tails, and chanterelle mycelial ecologies.",
        location: "Northern California Forests",
        flag: "us",
        clusterId: "northern-forays",
      },
      {
        date: "2018–2019",
        title: "Indoor Mycelial Flushes & Pearl Oysters",
        description:
          "Cultivating fruiting pearl and king oyster mushroom blocks on hydrated sawdust and grain substrates, plus the two-pound wild giant run home from Golden Gate Park.",
        location: "San Francisco Bay Area, CA",
        flag: "us",
        clusterId: "oyster-blocks",
      },
      {
        date: "2018–2024",
        title: "The Cruciferous Architecture: Multi-Year Brassica Guild",
        description:
          "Scaling multi-year edible crop rotations: spiraling axillary buds of Brussels sprouts, crunchy Gai Lan, bulbous purple Kohlrabi, and winter-hardy broccoli rosettes.",
        location: "California Garden Plots",
        flag: "us",
        clusterId: "broccoli-2018-spring",
      },
      {
        date: "2020–2022",
        title: "Moringa Oleifera: Miracle Drumstick Canopy",
        description:
          "Sprouting winged seeds of Moringa oleifera, nurturing delicate pinnate foliage, and harvesting nutrient-dense microgreens and leaves packed with vitamins and complete plant proteins.",
        location: "Sunlit Microclimate, CA",
        flag: "us",
        clusterId: "moringa-canopy",
      },
      {
        date: "2022–2024",
        title: "Flavor Bombs, Purslane & Solitary Bees",
        description:
          "Cultivating wild succulent purslane for omega-3 fatty acids alongside tongue-tingling toothache plants (spilanthol), blistered Japanese Shishitos, alliums, and hosting solitary bees and hoverflies.",
        location: "Companion Beds, CA",
        flag: "us",
        clusterId: "flavor-bombs-alliums",
      },
      {
        date: "2024–2026",
        title: "Casein Chelation & The Secret to Melty Cheese",
        description:
          "Deconstructing the biophysics of cheese sauces: replacing roux and heavy starches with sodium citrate to chelate calcium ions, creating perfectly smooth, high-protein emulsions that never split.",
        location: "Home Food Science Lab",
        flag: "us",
        clusterId: "kitchen-alchemy",
      },
    ],
    starClusters: [
      // ---- HEADLINE HIGHLIGHTS ----
      {
        id: "homestead-highlights",
        label: "🌿 Homestead Highlights",
        date: "2018–2024",
        detail: "Four headline images from the homestead root",
        group: "Homestead Highlights",
        prefix: "projects/homestead/",
        mediaFilter: ["IMG_0007", "IMG_9450", "IMG_9451", "IMG_9452"],
      },
      // ---- CRUCIFEROUS ----
      // Broccoli is one folder but five distinct campaigns; filename prefixes
      // (broccoli_2012_campus_farm, broccoli_2018_spring, ...) split them
      // without touching R2. Photos inside each run are ordered by the
      // growth-stage sequence number in the filename.
      {
        id: "broccoli-2012",
        label: "🥦 Broccoli: Stanford Campus Farm",
        date: "2012",
        detail: "19 frames, cotyledon to established plot",
        group: "The Cruciferous Guild",
        folder: "cruciferous/broccoli",
        mediaFilter: ["broccoli_2012"],
      },
      {
        id: "broccoli-2018-spring",
        label: "🥦 Broccoli: Spring 2018",
        date: "2018",
        detail: "20 frames, seedling to mature foliage",
        group: "The Cruciferous Guild",
        folder: "cruciferous/broccoli",
        mediaFilter: ["broccoli_2018_spring"],
      },
      {
        id: "broccoli-winter-2018-2019",
        label: "🥦 Broccoli: Overwinter 2018–2019",
        date: "2018–2019",
        detail: "5 frames, early growth to frost-sweetened heads",
        group: "The Cruciferous Guild",
        folder: "cruciferous/broccoli",
        mediaFilter: ["broccoli_2018_2019"],
      },
      {
        id: "broccoli-2019-fall",
        label: "🥦 Broccoli: Fall 2019",
        date: "2019",
        detail: "4 frames, vegetative to autumn harvest",
        group: "The Cruciferous Guild",
        folder: "cruciferous/broccoli",
        mediaFilter: ["broccoli_2019_fall"],
      },
      {
        id: "broccoli-2024-spring",
        label: "🥦 Broccoli: Spring 2024",
        date: "2024",
        detail: "4 frames, first sprouts to bolting stem",
        group: "The Cruciferous Guild",
        folder: "cruciferous/broccoli",
        mediaFilter: ["broccoli_2024_spring"],
      },
      {
        id: "brussel-sprouts",
        label: "🌿 Brussels Sprouts",
        date: "2018–2022",
        detail: "Spiraling axillary buds & frost-sweetened heads",
        group: "The Cruciferous Guild",
        folder: "cruciferous/brussel sprouts",
      },
      {
        id: "gai-lan",
        label: "🌱 Gai Lan",
        date: "2019–2022",
        detail: "Chinese broccoli flowering shoots before bolt",
        group: "The Cruciferous Guild",
        folder: "cruciferous/gai lan",
      },
      {
        id: "kohlrabi",
        label: "💜 Kohlrabi",
        date: "2020–2022",
        detail: "Swollen bulbous stems, alien geometry in the garden",
        group: "The Cruciferous Guild",
        folder: "cruciferous/kohlrabi",
      },
      {
        id: "arugula",
        label: "🌿 Arugula",
        date: "2019–2022",
        detail: "Peppery wild-type rosettes & lobed foliage",
        group: "The Cruciferous Guild",
        folder: "cruciferous/arugula",
      },
      // ---- COMPANION PLANTS ----
      {
        id: "moringa-canopy",
        label: "🌳 Moringa Miracle Tree",
        date: "2020–2022",
        detail: "Winged seeds, pinnate foliage & microgreen harvests",
        group: "Companion Plants & Forage",
        folder: "moringa",
      },
      {
        id: "purslane-forage",
        label: "🥗 Purslane & Succulent Forage",
        date: "2022–2024",
        detail: "Omega-3 succulent, wild and cultivated patches",
        group: "Companion Plants & Forage",
        folder: "purslane",
      },
      {
        id: "flavor-bombs-basil",
        label: "🌿 Basil",
        date: "2020–2024",
        detail: "Sweet Genovese foliage in full sun",
        group: "Flavor Bombs & Pollinators",
        folder: "flavor bombs/basil",
      },
      {
        id: "flavor-bombs-alliums",
        label: "🧅 Alliums & Celery",
        date: "2020–2024",
        detail: "Slender scapes, bulbs & crisp celery leaves",
        group: "Flavor Bombs & Pollinators",
        folder: "flavor bombs/alliums and celery",
      },
      {
        id: "flavor-bombs-herbs",
        label: "🌱 Fenugreek, Toothache & Herbs",
        date: "2020–2024",
        detail: "Maple-aromatic fenugreek, spilanthol zing & Mediterranean perennials",
        group: "Flavor Bombs & Pollinators",
        folder: "flavor bombs",
        mediaFilter: ["fenugreek", "toothache", "rosemary"],
      },
      {
        id: "shishito",
        label: "🌶️ Shishito Peppers",
        date: "2020–2024",
        detail: "Glossy pods ready for high-heat blistering",
        group: "Flavor Bombs & Pollinators",
        folder: "shishito",
      },
      {
        id: "pollinees-mutualisms",
        label: "🐝 Mutualist Pollinees",
        date: "2021–2024",
        detail: "Native hoverflies, solitary bees & floral visitors",
        group: "Flavor Bombs & Pollinators",
        folder: "pollinees",
      },
      // ---- FUNGI ----
      {
        id: "northern-forays",
        label: "🍄 Northern Wild Forays",
        date: "2016–2018",
        detail: "Wild polypores & chanterelles in coastal conifer forest",
        group: "Fungi: Daydreams, Pipedreams & Forays",
        folder: "funghi/northern_forays",
      },
      {
        id: "oyster-blocks",
        label: "🧫 Pearl Oyster Blocks",
        date: "2018–2019",
        detail: "Fruiting Pleurotus ostreatus on sawdust substrates",
        group: "Fungi: Daydreams, Pipedreams & Forays",
        folder: "funghi/oyster_blocks",
      },
      {
        id: "king-oyster",
        label: "👑 King Oyster Flushes",
        date: "2018–2019",
        detail: "Pleurotus eryngii, firm meaty stems & silky caps",
        group: "Fungi: Daydreams, Pipedreams & Forays",
        folder: "funghi/king_oyster",
      },
      {
        id: "sf-magic-gift",
        label: "🎁 SF Housewarming Gift",
        date: "2019",
        detail: "A wild giant well over two pounds, carried two miles to the party",
        story: `An unconventional housewarming gift:

Midway through a run in Golden Gate Park, I came across a farmers' market where various trades, crafts, and community groups were exhibiting their work. As someone who has always had an unhealthy fascination with fungi, I naturally gravitated toward the foraging community's stall and began admiring their collection.

Among the assortment sat a gigantic mushroom weighing well over two pounds. It was enormous, slightly past its prime, and destined for retirement. The plan was to take it back into the woods and let it finish its life doing what fungi have done far longer than humans have existed: spreading spores and quietly contributing to the next generation.

An older gentleman spotted it before I did and unsuccessfully attempted to buy one of the oversized specimens. The foragers politely declined. The mushrooms weren't for sale, and in any case were considered too old to be desirable eating.

At this point, they turned their attention toward me.

One of the recurring themes of my life has been that people frequently assume I am much younger than I am. At the time I was already a Ph.D. student, yet the foragers seemed convinced I was approximately half that age. Rather than correcting the misunderstanding, I may have shamelessly leaned into it. Combined with the fact that I was staring at the mushroom collection with the wide-eyed enthusiasm normally reserved for meeting celebrities, I apparently presented a convincing case.

After an extended conversation about foraging, fungi, and the wonders of the fungal kingdom, they decided to gift me one of the giant mushrooms on two conditions. First, I was absolutely not to eat it. Second, they wanted to make sure whoever I lived with also understood I was absolutely not to eat it.

Having secured my prize, I resumed my run.

For the next two miles, I jogged through San Francisco cradling an enormous mushroom in my arms like a particularly delicate infant. This attracted exactly the amount of attention one might expect. Passing runners stared. Cyclists stared. Tourists stared. I imagine more than a few people wondered whether there was a mushroom-related emergency occurring somewhere nearby.

Eventually I arrived at my temporary San Francisco residence, where friends were in the middle of preparing for a housewarming party. I knocked on the door.

When it opened, I was standing there sweaty from a run and proudly presenting a mushroom the size of a small household pet.

The reactions ranged from confusion to disbelief.

Their collective conclusion was that I had somehow wandered into Golden Gate Park and accepted a gigantic mushroom from complete strangers. Which, to be fair, was an entirely accurate assessment of the situation.

Hence the title.

Despite my promises to the foragers, I did eventually nibble a tiny piece after being reassured that it was not poisonous, merely old enough that my digestive system might question my judgment.

The mushroom's final contribution, however, was artistic rather than culinary. I created a giant spore print and left it to develop. When it finally emerged, the resulting pattern looked remarkably like Ben Harper.

Most people get a religious figure in their toast.

I got a reggae-folk musician in a mushroom spore print.

For someone who has long maintained that music is my religion, it felt strangely appropriate.`,
        group: "Fungi: Daydreams, Pipedreams & Forays",
        folder: "funghi/sf_magic_gift",
      },
      // ---- KITCHEN ALCHEMY ----
      {
        id: "kitchen-alchemy",
        label: "🧪 Kitchen Alchemy",
        date: "2024–2026",
        detail: "Sodium citrate chelation, cheese video & food chemistry",
        group: "Kitchen Alchemy",
        prefix: "projects/edible science experiments/",
      },
    ],
    captions: {
      "IMG_0007.JPG": "Homestead snapshot: a moment from the garden's quiet life.",
      "IMG_9450.webp": "Garden life at the homestead, caught in late afternoon light.",
      "IMG_9451.webp": "The homestead at rest: cultivated beds and wild edges.",
      "IMG_9452.webp": "Looking out over the homestead through seasons of growth.",
      "broccoli_2012_campus_farm_01_cotyledon.JPG": "Stanford Campus Farm, 2012: The initial unfolding of embryonic cotyledon leaves from potting mix.",
      "broccoli_2012_campus_farm_04_early_true_leaf.JPG": "First true leaves expanding with distinctive brassica veining.",
      "broccoli_2012_campus_farm_07_true_leaf.JPG": "Emergence of first serrated true leaves showing early brassica venation.",
      "broccoli_2012_campus_farm_10_developing_tray.JPG": "Greenhouse flat tray of seedlings undergoing phototropic leaf alignment.",
      "broccoli_2012_campus_farm_14_transplant_ready.JPG": "Vigorous root plugs hardened off in greenhouse flat trays, ready for open-field transplanting.",
      "broccoli_2012_campus_farm_18_established_plot.JPG": "Field-transplanted brassicas rooted into the Stanford Campus Farm loam.",
      "broccoli_2018_spring_01_seedling.JPG": "Spring 2018 container seedling beginning vigorous vegetative push.",
      "broccoli_2018_spring_10_developing_rosette.JPG": "Spring 2018: A developing Romanesco / broccoli rosette, displaying Fibonacci spiral geometry.",
      "broccoli_2018_spring_15_full_vegetative.JPG": "Full vegetative canopy intercepting sun and powering central stem development.",
      "broccoli_2018_spring_20_mature_foliage.JPG": "Lush waxy glaucous foliage protecting the brassica against moisture loss.",
      "broccoli_2018_2019_winter_05_spring_mature.JPG": "Overwintered broccoli heads concentrating natural sugars and glucosinolates following seasonal frosts.",
      "broccoli_2019_fall_04_mature.JPG": "Autumn harvest: Compact, nutrient-dense broccoli florets ready for the kitchen.",
      "broccoli_2024_spring_01_young_sprouts.JPEG": "2024 Spring broccoli: tender first sprouts emerging in containers.",
      "broccoli_2024_spring_03_bolting_stem.webp": "Late spring bolting stem with glucosinolate-rich secondary florets.",
      "IMG_8501.jpg": "Towering Brussels sprout stalk with tightly coiled axillary leaf buds along the main stem.",
      "IMG_7963.webp": "Axillary Brussels sprout buds swelling at each leaf node.",
      "IMG_7984.webp": "Microclimate frost hardening the sugars inside developing Brussels sprouts.",
      "IMG_1394.JPG": "Gai Lan (Chinese broccoli) showing crisp tender flowering shoots before bolt.",
      "IMG_5856.JPEG": "Vigorous Gai Lan stem harvested at peak tenderness for stir-fries.",
      "IMG_1256.JPG": "Swollen bulbous stem of Kohlrabi rising gracefully above the soil line.",
      "IMG_1832.JPG": "Crisp purple Kohlrabi globe sliced fresh for sweet, turnip-like crunch.",
      "IMG_0927.JPG": "Peppery wild arugula rosettes showing characteristic lobed foliage.",
      "housewarming_01.JPG": "The gift itself: a wild giant over two pounds propped gills-up in the host's bowl, forest soil still clinging to the base of the stem.",
      "housewarming_04.JPG": "Underside portrait: cream-white lamellae rippling out from the thick central stem, past prime and proud of it.",
      "housewarming_06.JPG": "Cap side up: a cracked white pileus mottled with the soil it was pulled from, photographed at the party it crashed.",
      "housewarming_08.JPG": "Macro on the hymenium: crowded, wavy lamellae where the spore print would come from.",
      "IMG_0065.JPG": "Pleurotus ostreatus fruiting block: Mycelium pinning through perforated moisture barriers.",
      "IMG_0104.JPG": "Massive lateral cluster of pearl oyster caps exhibiting rapid primordia expansion.",
      "IMG_0120.JPG": "Dense shelf formation of oyster caps capturing room humidity.",
      "IMG_0159.JPG": "Mature Pleurotus gills dropping white spore prints overnight.",
      "image.jpeg": "King Oyster (Pleurotus eryngii) pinning in culture with thick culinary stems.",
      "image_25.jpeg": "Robust King Oyster fruiting body displaying firm meaty texture.",
      "IMG_9763.jpg": "Northern California woods foray: Wild polypore bracket fungi decomposing fallen deadwood on the forest floor.",
      "IMG_9841.jpg": "Forest floor mycorrhizal ecology: Exploring native fungal fruiting bodies in coastal redwoods.",
      "IMG_E9752.jpg": "Wild forest fungi thriving in damp mossy conifer duff.",
      "IMG_0961.webp": "Moringa oleifera: Germinating the three-winged seed into delicate early sprouts.",
      "IMG_6013.jpg": "Moringa sapling stretching toward morning light on the sunny balcony.",
      "IMG_6285.jpeg": "Sun-drenched Moringa canopy displaying fine feathery tripinnate foliage.",
      "IMG_6951.webp": "Lush tropical green canopy of Moringa thriving through hot midsummer afternoons.",
      "IMG_8440.webp": "Woody stem thickening as Moringa stores water in subterranean tuberous taproots.",
      "IMG_8900.jpg": "Harvest day: Bountiful Moringa leaves packed with complete plant proteins and vitamins.",
      "IMG_9397.webp": "Freshly stripped Moringa leaflets dried for nutrient-dense green powder.",
      "IMG_1064.JPG": "Wild Purslane (Portulaca oleracea): Succulent reddish stems and fleshy leaves packed with alpha-linolenic omega-3s.",
      "IMG_1124.JPG": "Purslane rooting readily from stem cuttings in sunny soil.",
      "IMG_1723.JPG": "Dense mat of Purslane leaves harvested for crisp lemony salads.",
      "toothache plant.JPG": "Toothache Plant (Acmella oleracea): Conical yellow-red flower heads rich in spilanthol, delivering an electric tingling sensation on the tongue.",
      "IMG_7582.webp": "Pungent aromatics: Slender allium scapes and crisp celery leaves for deep culinary base broths.",
      "IMG_6292.jpg": "Sweet Genovese basil flourishing under warm sun, rich in aromatic linalool and eugenol.",
      "fenugreek.JPEG": "Fenugreek microgreens displaying round cotyledons and maple-like aroma.",
      "rosemary, sage, and thyme.JPG": "Resilient Mediterranean perennial guild: Rosemary, Sage, and Thyme thriving on low water.",
      "IMG_0596.JPG": "Japanese Shishito peppers maturing on the vine, ready for high-heat cast iron blistering.",
      "IMG_0763.JPG": "Glossy green Shishito pods harvested for evening cooking.",
      "IMG_0893.JPEG": "Solitary bee pollinating blossoms in the garden, fostering essential micro-ecosystem mutualisms.",
      "IMG_0904.JPEG": "Hoverfly (Syrphidae) visiting composite flowers, serving as both pollinator and aphid predator.",
      "IMG_3155.JPG": "Native pollinator resting on garden foliage between floral foraging runs.",
      "DIY melty cheese infographic.png": "Laboratory Chelation Guide: How sodium citrate displaces calcium bridges in casein to create smooth, non-greasy cheese sauce emulsions.",
      "Cheese_Sauce_Science.pdf": "The Science of Smooth Cheese Sauces: Complete biophysical breakdown of casein micelles, melting points, and emulsion stability.",
      "Secret_to_Melty_Cheese.mp4": "Live Laboratory Demonstration: Transforming stubborn aged cheeses into silky, fluid cheese sauce using food chemistry.",
    },
  },
}

export function getCreativeProjectConfig(id: string): CreativeProjectConfig | undefined {
  if (id === "homestead" || id === "edible-science-experiments") {
    return creativeProjectOverrides["mad-scientists-homesteading-endeavors"]
  }
  return creativeProjectOverrides[id]
}
