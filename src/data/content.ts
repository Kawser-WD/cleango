export const navLinks = [
  { label: "Over ons", href: "#about" },
  { label: "Diensten", href: "#services" },
  { label: "Prijzen", href: "#pricing" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;

export const stats = [
  {
    value: "98%",
    label: "Tevreden klanten voor woningen en bedrijfspanden.",
  },
  {
    value: "250+",
    label: "Tevreden klanten die ons hun ruimte toevertrouwen.",
  },
  {
    value: "99%",
    label: "Op tijd aanwezig bij geplande afspraken.",
  },
  {
    value: "10+",
    label: "Jaren professionele ervaring waarop u kunt rekenen.",
  },
] as const;

export const aboutFeatures = [
  "Snelheid",
  "Kwaliteit",
  "Ervaring",
  "Transparantie",
] as const;

export const whyChoose = [
  {
    title: "Snel en efficiënt",
    description:
      "Wij werken snel, zorgvuldig en volgens afspraak, zonder in te leveren op kwaliteit.",
    icon: "fast",
    tone: "dark",
    column: "left",
  },
  {
    title: "Ervaren vakmensen",
    description:
      "Ons team beschikt over de ervaring en expertise om elke opdracht professioneel uit te voeren.",
    icon: "feature",
    tone: "light",
    column: "right",
  },
  {
    title: "Oog voor elk detail",
    description:
      "Van leeghaling tot schoonmaak en ramenwas; wij zorgen voor een perfect afgewerkt resultaat.",
    icon: "leaf",
    tone: "light",
    column: "left",
  },
  {
    title: "Eerlijke tarieven",
    description:
      "Duidelijke prijzen zonder verrassingen, met een uitstekende prijs-kwaliteitverhouding.",
    icon: "price",
    tone: "dark",
    column: "right",
  },
] as const;

export const services = [
  {
    id: "01",
    title: "Professionele leeghalingen",
    description:
      "Wij maken woningen, appartementen, kantoren en bedrijfspanden volledig leeg. Snel, zorgvuldig en volledig volgens afspraak.",
  },
  {
    id: "02",
    title: "Professionele schoonmaak",
    description:
      "Van een grondige eindschoonmaak tot periodiek onderhoud: wij zorgen voor een frisse, hygiënische en instapklare ruimte.",
  },
  {
    id: "03",
    title: "Ramenwassen",
    description:
      "Streeploos schone ramen voor woningen, appartementen en bedrijven. Wij zorgen voor een helder resultaat, binnen én buiten.",
  },
  {
    id: "04",
    title: "Containerpark aan huis",
    description:
      "Geen tijd of geschikt vervoer? Wij laden uw afval zorgvuldig in en brengen het naar het containerpark, snel, eenvoudig en zonder zorgen.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Vraag uw offerte aan",
    description:
      "Neem contact met ons op en vertel ons wat er moet gebeuren. Wij bezorgen u snel een duidelijke en vrijblijvende offerte.",
    icon: "calender",
  },
  {
    step: "02",
    title: "Wij voeren de werken uit",
    description:
      "Ons ervaren team voert uw leeghaling, schoonmaak of ramenwas professioneel en volgens afspraak uit.",
    icon: "eraser",
  },
  {
    step: "03",
    title: "Instapklaar opgeleverd",
    description:
      "Na afloop laten wij de ruimte netjes, proper en volledig instapklaar achter.",
    icon: "home",
  },
] as const;

export const pricingCards = [
  {
    title: "Appartement Leeghaling",
    description:
      "Ideaal voor appartementen en studio's. Snel, zorgvuldig en professioneel uitgevoerd.",
    price: "€700 - €1700",
    note: "Excl. BTW",
    tone: "light",
    features: [
      "Parkeervergunning",
      "Verplaatsingskosten",
      "Verhuislift indien nodig",
      "Afvalverwerking",
    ],
  },
  {
    title: "Huis Leeghaling",
    description:
      "Voor woningen van elke grootte, netjes en volledig leeg opgeleverd.",
    price: "€1300 - €2300",
    note: "Excl. BTW",
    tone: "dark",
    features: [
      "Volledige leeghaling",
      "Schoonmaak mogelijk",
      "Verhuislift indien nodig",
      "Afvalverwerking",
    ],
  },
  {
    title: "Containerpark aan huis",
    description:
      "Wij halen uw afval op en brengen het veilig naar het containerpark. Snel, eenvoudig en zonder zorgen.",
    price: "Vanaf €150",
    note: "Excl. BTW",
    tone: "light",
    features: [
      "Ophalen aan huis",
      "Laden en afvoeren",
      "Containerparkservice",
      "Snelle uitvoering",
    ],
  },
  {
    title: "Aanvullende diensten",
    description: "Breid uw opdracht uit met onze extra diensten.",
    price: "Offerte op maat",
    note: "Excl. BTW",
    tone: "dark",
    features: [
      "Professionele schoonmaak na leeghaling",
      "Kleine afbraak- en demontagewerken",
      "Verwijderen van vloerbekleding",
      "Tuinopruiming & groenafval afvoeren",
    ],
  },
] as const;

export const testimonials = [
  {
    quote:
      "CleanGo heeft onze woning snel en professioneel leeggehaald. Alles werd netjes achtergelaten en de communicatie verliep vlot van offerte tot oplevering. Een aanrader!",
    highlights: ["professioneel", "Een aanrader!"] as const,
    name: "Goossens A.",
    role: "Woning eigenaar",
  },
  {
    quote:
      "CleanGo transformeerde ons kantoor in één bezoek. Elke werkplek was proper, gemeenschappelijke zones perfect onderhouden en alles voelde fris. Een aanrader!",
    highlights: ["proper", "Een aanrader!"] as const,
    name: "Levi A.",
    role: "Office Manager",
  },
] as const;

export const marqueeItems = [
  "Leeghalingen",
  "Schoonmaak",
  "Ramenwas",
  "Containerpark aan huis",
] as const;

export const faqs = [
  {
    q: "Moet ik aanwezig zijn tijdens de leeghaling?",
    a: "Niet verplicht. Veel klanten geven ons toegang via sleutelkluis of zijn aanwezig bij aankomst. We stemmen dit vooraf met u af.",
  },
  {
    q: "Wat gebeurt er met de afgevoerde goederen?",
    a: "Bruikbare goederen worden waar mogelijk hergebruikt of gedoneerd. De rest voeren we correct af via erkende kanalen en containerparken.",
  },
  {
    q: "Voeren jullie ook spoedopdrachten uit?",
    a: "Ja. Bij spoedopdrachten bekijken we zo snel mogelijk de beschikbaarheid en plannen we een passende datum in.",
  },
  {
    q: "Hoe wordt de prijs van een leeghaling bepaald?",
    a: "De prijs hangt af van volume, toegankelijkheid, verdieping, liftgebruik en eventuele bijkomende diensten. U ontvangt altijd een duidelijke offerte vooraf.",
  },
  {
    q: "Kan ik ook een schoonmaak of ramenwas bijboeken?",
    a: "Absoluut. U kunt schoonmaak, ramenwas of andere diensten eenvoudig bijboeken zodat alles in één keer geregeld is.",
  },
] as const;

export const contactInfo = {
  phone: "+32 474 934 400",
  phoneAlt: "+32 485 964 434",
  email: "info@cleango.be",
  website: "www.cleango.be",
  location: "Knokke - Brugge - Antwerpen",
  hours: "Maandag tot zaterdag: 9u - 17u",
  closed: "Zondag gesloten",
} as const;

export const contactServices = [
  "Leeghalingen",
  "Professionele schoonmaak",
  "Ramenwas",
  "Containerpark aan huis",
] as const;

export const footerLocations = [
  "Brugge",
  "Knokke-Heist",
  "Oostende",
  "Blankenberge",
  "De Haan",
  "Jabbeke",
  "Gistel",
  "Torhout",
  "Diksmuide",
  "Veurne",
  "Nieuwpoort",
  "Middelkerke",
  "Ieper",
  "Roeselare",
  "Tielt",
  "Kortrijk",
  "Waregem",
  "Gent",
  "Eeklo",
  "Deinze",
  "Antwerpen",
] as const;

export const footerWebsiteLinks = [
  { label: "Over ons", href: "#about" },
  { label: "Werkwijze", href: "#process" },
  { label: "Veelgestelde vragen", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const footerServiceLinks = [
  { label: "Leeghalingen", href: "#services" },
  { label: "Professionele schoonmaak", href: "#services" },
  { label: "Ramenwas", href: "#services" },
  { label: "Containerpark aan huis", href: "#services" },
] as const;
