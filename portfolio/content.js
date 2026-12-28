// Everything you might want to edit lives here.

// The billboard: two headlines to A/B test
const HEADLINES = {
  A: ["Curious by nature, strategic by design.", "I’m a digital marketer who likes finding out what makes people stop, care and come back."],
  B: ["Customer first, always. Everything else, I test.", "I like to know what really works. So yes, of course this is an A/B test, and you didn’t even need to accept cookies."]
};

// The stars in the lightbulb constellation: [left %, top %, title, text]
// They sit on the bulb's outline, clockwise from the top. Change the words freely, but keep the positions.
const STARS = [
  [50, 5, "Trying new things", "“Never done it before” is usually why I say yes."],
  [75.5, 15.5, "Travel", "Bengaluru, Lille, Lyon, Helsinki. The next stop is always being planned."],
  [86, 41, "Dancing", "If there’s a song, there’s a good chance I’m already moving."],
  [66, 69, "Plants", "Like audiences, they grow when you pay attention."],
  [62, 88, "Postcards", "I collect one from the places I travel to. Send me yours below."],
  [38, 88, "People", "I can relate to almost anybody. Try me."],
  [34, 69, "Reading", "Always up for a good book. Recommendations welcome."],
  [14, 41, "Adventure", "The unplanned parts usually make the best stories."],
  [24.5, 15.5, "Music", "It’s on while I work, while I cook and while I think."]
];

const DRIVE = "https://drive.google.com/drive/folders/", BN = "https://en.bandainamcoent.eu/";
// Add pictures to any project's pop-up with  gallery: [["images/file.jpg", "description", "caption", "optional link"]]
const WORK = [
  { id: "dh", place: "Bengaluru", name: "Deccan Herald & Prajavani Premium", role: "Executive, Subscriptions & Marketing", when: "Jun 2026 to now", win: "19× campaign value to message cost",
    hook: "Getting readers to stay", image: "images/work/premium-every-read.jpg", alt: "Deccan Herald Premium creative: Make every read count",
    why: "Getting someone to subscribe is only the hello. I work on everything that comes after it.",
    points: ["Sent seven WhatsApp campaigns to readers whose payments had failed. The purchases recorded were worth 19 times what the messages cost.", "Worked on 87 email and WhatsApp campaigns from September to December 2026, with 375 recorded purchases. About 92% came through WhatsApp.", "Built the welcome journey for new subscribers. It has its own window, next door.", "Contributed to the July 2026 Premium rebrand and subscription launch."],
    gallery: [
      ["images/work/premium-article-ai.jpg", "Opinion article card: Purusha, prakriti and the limits of AI consciousness", "WhatsApp article push"],
      ["images/work/premium-article-waste.jpg", "Opinion article card: Bengaluru’s waste management system assumes women are always home", "WhatsApp article push"],
      ["images/work/premium-diwali.jpg", "Prajavani Deepavali offer in Kannada, with a lit diya and marigolds", "Deepavali offer, Prajavani"],
      ["images/work/premium-trial.jpg", "Start your 3-day free trial of Deccan Herald Premium", "Free trial"],
      ["images/work/premium-two-ways.jpg", "The whole DH. Two ways to save, with one-year and two-year plans", "Yearly plans, Deccan Herald"],
      ["images/work/premium-half-price.jpg", "The whole Prajavani experience at half price, in Kannada", "“The whole Prajavani, at half price”"]] },
  { id: "onboarding", place: "Bengaluru", name: "Case study: DH & PV Premium onboarding", role: "Journey, messages, creatives and automation", when: "Deccan Herald & Prajavani", win: "Up to 70% read on WhatsApp",
    hook: "A welcome that runs itself", image: "images/onboarding.svg", alt: "Illustration of a path with three message stops, ending in a tick",
    why: "We didn’t have the budget for the tool. So I built one.",
    points: ["The goal: welcome every new Premium subscriber over email and WhatsApp, with a message every two days for their first week.", "The problem: marketing automation tools were beyond our budget, so I looked for another way to do the same job.", "The answer: an automation built with Google Sheets and Apps Script. I did everything except the link that brings subscriber data into the sheet.", "What came next: similar automations for expiring plans, failed payments and reader engagement."],
    steps: [["Someone subscribes", "Their details reach a Google Sheet through Cloudflare. This link is the one part I didn’t build."], ["One reader, one record", "My script merges repeated phone numbers and emails, so nobody is welcomed twice."], ["The journey begins", "The sheet works out where each reader is in their first week."], ["The right message goes out", "It’s sent by email and WhatsApp, in English or Kannada."], ["I keep watch", "A dashboard shows where everyone is in their welcome."]],
    // Results in %: [label, Deccan Herald, Prajavani]
    results: { title: "Same journey, two habits", note: "Prajavani readers read about twice as much on WhatsApp. Deccan Herald readers opened and clicked more email.",
      panels: [["Read on WhatsApp", [["1. The editor’s letter", 38, 70], ["2. Features and benefits", 35, 65], ["3. Best practices", 30, 64]]], ["Email", [["Opened", 35.9, 22.5], ["Clicked", 7, 3]]]] },
    gallery: [
      ["images/work/onboard-letter-dh.jpg", "The editor’s letter to new Deccan Herald Premium subscribers", "1. The editor’s letter, Deccan Herald"],
      ["images/work/premium-unlocked.jpg", "Your Premium, unlocked: three benefits of Deccan Herald Premium", "2. Features and benefits, Deccan Herald"],
      ["images/work/premium-guide.jpg", "The reader’s guide: Make every read count, with six reading tips", "3. Best practices, Deccan Herald"],
      ["images/work/onboard-letter-pv.jpg", "The editor’s letter to Prajavani Premium subscribers, in Kannada", "1. The editor’s letter, Prajavani"],
      ["images/work/premium-kannada.jpg", "The three benefits of Prajavani Premium, in Kannada", "2. Features and benefits, Prajavani"],
      ["images/work/onboard-guide-pv.jpg", "The reader’s guide for Prajavani, in Kannada, with six reading tips", "3. Best practices, Prajavani"]] },
  { id: "epaper", place: "Bengaluru", name: "DH & PV ePaper", role: "Digital Marketing Trainee, then Executive", when: "Oct 2025 to Jun 2026", win: "There from launch day",
    hook: "Launching a newspaper, again", image: "images/work/epaper-chairs.jpg", alt: "Deccan Herald e-paper ad: Chairs change. Stories don’t wait.",
    why: "The newspaper already had its readers. The e-paper had to give them a new habit.",
    points: ["Set up email and WhatsApp communication for the December 2025 e-paper launch.", "Wrote campaigns in English and Kannada, for two brands with very different readers.", "Set up daily sync scripts and social media dashboards.", "Studied what earned on Facebook and recommended what to do more of."],
    gallery: [
      ["images/work/epaper-chairs.jpg", "Cartoon of a politician bowing on a red carpet before an empty chair: Chairs change. Stories don’t wait.", "Topical ad, Karnataka politics"],
      ["images/work/epaper-8am.jpg", "The 8:00 AM test: which person are you, A or B?", "The 8 AM test"],
      ["images/work/epaper-phone.jpg", "Your phone already knows how you spend your day, beside a screen-time report", "Screen time versus news time"],
      ["images/work/epaper-direction.jpg", "Cartoon of a man holding up an umbrella: The direction is changing", "Topical ad, a season of change"],
      ["images/work/epaper-breakfast.jpg", "Kannada ad with idli, vada, filter coffee and the e-paper on a phone", "“Idli, vada, filter coffee and the morning news, always together”"],
      ["images/work/epaper-notifications.jpg", "Kannada ad showing a phone crowded with notifications", "“Don’t waste time. Know the news.”"],
      ["images/work/epaper-your-city.jpg", "A man reading the e-paper over filter coffee: Your city, your stories", "Your city, your stories"],
      ["images/work/epaper-delayed.jpg", "The smart decision you delayed: it’s time to finish what you started", "For readers who almost subscribed"],
      ["images/work/epaper-anywhere.jpg", "Stay connected with Karnataka, anytime, anywhere, with Vidhana Soudha behind", "The new e-paper"]] },
  { id: "bandai", place: "Lyon", name: "Bandai Namco Europe", role: "Assistant Web Marketing Intern", when: "Jan to Jul 2025", win: "120K+ monthly impressions",
    hook: "Helping fans find their heroes", image: "images/work/bandai-tamagotchi.jpg", alt: "Tamagotchi Plaza artwork from the page on Bandai Namco Europe’s website",
    why: "Fans know these characters inside out, so the pages had to be easy to find and worth finding.",
    points: ["Built SEO-led pages for Tamagotchi, Digimon, Dragon Ball, Bleach and My Hero Ultra Rumble, with 70–75% engagement rates.", "Ran a CRM-led giveaway with 700+ sign-ups.", "Resolved 98% of missing translations with a multilingual tracker.", "Worked daily with creative, product, Japan and US teams."],
    gallery: [
      ["images/work/bandai-tama.jpg", "The Tamagotchi Plaza page on Bandai Namco Europe’s website", "Tamagotchi Plaza", BN + "tamagotchi/tamagotchi-plaza"],
      ["images/work/bandai-digimon.jpg", "The Digimon Story Time Stranger page on Bandai Namco Europe’s website", "Digimon Story Time Stranger", BN + "digimon/digimon-story-time-stranger/characters"],
      ["images/work/bandai-dbz.jpg", "The Dragon Ball Z Kakarot Daima page on Bandai Namco Europe’s website", "Dragon Ball Z Kakarot Daima", BN + "dragon-ball/dragon-ball-z-kakarot-daima"],
      ["images/work/bandai-bleach.jpg", "The Bleach Rebirth of Souls page on Bandai Namco Europe’s website", "Bleach Rebirth of Souls", BN + "bleach/bleach-rebirth-of-souls"],
      ["images/work/bandai-mh9.jpg", "The My Hero Ultra Rumble, Season 9 page on Bandai Namco Europe’s website", "My Hero Ultra Rumble, Season 9", BN + "my-hero-academia/my-hero-ultra-rumble/season-9"],
      ["images/work/bandai-mh10.jpg", "The My Hero Ultra Rumble, Season 10 page on Bandai Namco Europe’s website", "My Hero Ultra Rumble, Season 10", BN + "my-hero-ultra-rumble-season-10"],
      ["images/work/bandai-mh11.jpg", "The My Hero Ultra Rumble, Season 11 page on Bandai Namco Europe’s website", "My Hero Ultra Rumble, Season 11", BN + "my-hero-ultra-rumble-season-11"],
      ["images/work/bandai-mh12.jpg", "The My Hero Ultra Rumble, Season 12 page on Bandai Namco Europe’s website", "My Hero Ultra Rumble, Season 12", BN + "my-hero-ultra-rumble-season-12"]] },
  { id: "pitches", place: "Bengaluru", name: "Deccan Herald & Prajavani", role: "Events, pitches and brochures", when: "Alongside subscriptions", win: "From weddings to classrooms",
    hook: "Events and pitches that read the room", image: "images/work/pitch-next-batch.jpg", alt: "Creative for coaching institutes: Your next batch deserves more than just notes",
    why: "A wedding sponsor, a coaching institute and a journalism student don’t want the same story. So I don’t tell them the same one.",
    points: ["Worked on Maduve Habba, a Kannada wedding project, from print and stories to the sponsor report.", "Built a pitch for exam coaching institutes around surveys of about 100 aspirants and nine institutes.", "Created a brochure that brings Deccan Herald Premium to journalism students."],
    gallery: [
      ["images/work/pitch-next-batch.jpg", "Your next batch deserves more than just notes, for KPSC and UPSC coaching institutes", "For coaching institutes, first headline"],
      ["images/work/pitch-stronger-prep.jpg", "Stronger prep starts with smarter reading, for coaching institutes", "Same idea, second headline"],
      ["images/work/pitch-power-batch.jpg", "Power your next batch with Prajavani, for coaching institutes", "Same idea, third headline"],
      ["images/work/pitch-kpsc.jpg", "Get your next KPSC batch ready, with print and digital subscriptions", "Print and digital, for classrooms"],
      ["images/work/pitch-journalism.jpg", "Cover page of the Journalism Pro brochure for students", "Journalism Pro brochure"]] },
  { id: "monika", place: "The studio", name: "Monika Fine Arts Studio", role: "Freelance branding & marketing", when: "Apr 2024 to now", win: "An identity for an artist",
    hook: "Turning an artist into a brand", image: "images/monika-pichwai.jpg", alt: "Women’s Day Pichwai art workshop poster",
    why: "The art already had a voice. The brand needed to sound like it.",
    points: ["Designed the logo, banners, business cards, bookmarks and event posters.", "Run social media and marketing for offline exhibitions.", "Helped bring the Chitrotsav children’s art exhibition to life."],
    links: [["See more on Drive", DRIVE + "1yeXkN3wG6tD-EONaqJpfkSXSgn8jv53E"]],
    gallery: [
      ["images/work/monika-chitrotsav.jpg", "Chitrotsav poster, a celebration of art and colour, with children painting", "Chitrotsav poster"],
      ["images/work/monika-invitation.jpg", "Chitrotsav invitation for parents", "Invitation for parents"],
      ["images/work/monika-certificate.jpg", "Chitrotsav certificate of participation", "Certificate for the little artists"],
      ["images/work/monika-bookmark-1.jpg", "Bookmark with a painting of red chillies and a mortar: Keep creating", "Bookmark"],
      ["images/work/monika-bookmark-2.jpg", "Bookmark with a painting of a sculpted hand: Keep creating", "Bookmark"],
      ["images/work/monika-emblem.jpg", "Round emblem for Arts by Monika Gupta", "Studio emblem"],
      ["images/work/monika-pichwai.jpg", "Women’s Day Pichwai art workshop poster", "Pichwai workshop"],
      ["images/work/monika-pen-ink.jpg", "Pen and ink workshop poster", "Pen and ink workshop"],
      ["images/work/monika-logo.jpg", "Arts by Monika Gupta, Fine Arts Studio logo", "Studio logo"]] },
  { id: "blooms", place: "The flower shop", name: "Blooms & Beyond", role: "Freelance digital marketing", when: "Apr to Sep 2024", win: "+150% reach, +124% interactions",
    hook: "Buy yourself the flowers", image: "images/blooms-reasons.jpg", alt: "Carousel cover: 4 reasons why you should buy yourself flowers",
    why: "Flowers don’t need an occasion, and the content didn’t wait for one either.",
    points: ["Shaped the florist’s visual style and tone of voice.", "Created social content and WhatsApp campaigns.", "Tracked what worked and did more of it."],
    links: [["See the creatives", DRIVE + "1LWw5_lYQtIMGSmXFtMHWau6kCS8QeIwU"]] },
  { id: "altifi", place: "Bengaluru", name: "Altifi by Northern Arc", role: "Marketing & Corporate Communications Intern", when: "Sep to Dec 2024", win: "Around 600 new followers",
    hook: "Introducing a brand-new brand", image: "images/altifi-logo.svg", alt: "Altifi by Northern Arc logo", logo: true,
    why: "A new finance product has to earn trust before it earns clicks.",
    points: ["Managed Instagram, YouTube and LinkedIn content with partner agencies.", "Wrote SEO briefs and captions, and ran event campaigns.", "Benchmarked competitors to recommend website improvements."] },
  { id: "aiesec", place: "Bengaluru", name: "AIESEC in Bangalore", role: "Marketing & Sales Intern", when: "Jan to Jul 2021", win: "+15% client acquisition",
    hook: "Where it all started", image: "images/aiesec-logo.png", alt: "AIESEC logo", logo: true,
    why: "Cold calls taught me the most useful marketing skill there is: listening.",
    points: ["Generated leads through calls, emails and LinkedIn.", "Collaborated with AIESEC teams in Sri Lanka and Egypt.", "Raised engagement by 35% with multi-channel campaigns."] }
];
