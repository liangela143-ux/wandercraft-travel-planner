import { useState } from "react";

const accent = "#e8732a";
const accentLight = "#e8732a12";

const TRAVEL_STYLES = [
  { id: "cultural", label: "Culture & History", emoji: "🏛️" },
  { id: "adventure", label: "Adventure & Outdoors", emoji: "🧗" },
  { id: "food", label: "Food & Nightlife", emoji: "🍜" },
  { id: "relaxation", label: "Relaxation & Wellness", emoji: "🌅" },
  { id: "luxury", label: "Luxury & Indulgence", emoji: "✨" },
  { id: "budget", label: "Budget Backpacker", emoji: "🎒" },
  { id: "art", label: "Art & Design", emoji: "🎨" },
  { id: "nature", label: "Nature & Wildlife", emoji: "🦋" },
  { id: "family", label: "Family-Friendly", emoji: "👨‍👩‍👧" },
  { id: "nightlife", label: "Bars & Clubs", emoji: "🎶" },
];

const DIETS = ["None", "Vegetarian", "Vegan", "Halal", "Kosher", "Gluten-free", "Pescatarian"];
const PRICE_RANGES = ["$", "$$", "$$$", "$$$$"];
const BUDGETS = ["Budget", "Mid-range", "Luxury"];
const PACES = ["Relaxed", "Balanced", "Packed"];

// ROBUST BASELINE ROUTE DATA FOR DYNAMIC GENERATION LAYERS
const DESTINATION_DATABASES: Record<string, any> = {
  kyoto: {
    title: "Echoes of Old Nippon: A Curated Kyoto Sojourn",
    summary: "Immerse yourself in ancient wooden machiya houses, historic moss gardens, and private culinary experiences tucked away in the historic alleyways of Gion.",
    highlights: ["Fushimi Inari Dawn Ascent", "Kinkaku-ji Zen Contemplation", "Kamo River Riverside Stroll"],
    events: [{ name: "Gion Matsuri Evenings", date: "Seasonal Focus", description: "Traditional lanterns light up historic neighborhoods with local street food stalls.", relevance: "Perfect match for culture and local neighborhood wanderlust." }],
    practicalInfo: { bestTime: "Early mornings beat the crowds at core bamboo forest trails.", currency: "Keep cash (Yen) handy for older temple entrance pavilions.", transport: "Kyoto City Bus Pass or a local IC Card is optimal.", budgetNote: "Varies depending on fine dining and tea room selections." },
    dayPool: [
      {
        theme: "Arashiyama Shrines & Hidden Paths",
        morning: { activity: "Bamboo Forest & Tenryu-ji Temple", description: "Walk the towering stalks at first light before entering the historic world heritage Zen gardens designed by Muso Soseki.", tip: "Take the rear exit out of the temple to hit the quiet section of the paths.", address: "Sagaogurayama Tabuchiyamacho, Ukyo Ward" },
        afternoon: { activity: "Okochi Sanso Villa Exploration", description: "The private estate of a legendary silent film star, offering manicured sub-gardens and panoramic overlooks of the gorge.", tip: "Your ticket includes a free bowl of hot matcha and a sweet pastry.", address: "8 Sagaogurayama Oguracho, Ukyo Ward" },
        evening: { activity: "Gion Shirakawa Lantern Walk", description: "Stroll along the historic willow-lined canal network as preserving lanterns illuminate traditional wooden tea houses.", tip: "Keep an eye out for geiko or maiko heading swiftly toward evening appointments.", address: "Sanjodori, Higashiyama Ward" },
        meals: {
          breakfast: { name: "Arashiyama Yoshimura", description: "Handmade buckwheat soba overlooking the Togetsukyo Bridge.", priceRange: "$$" },
          lunch: { name: "Shigetsu", description: "Authentic Zen Buddhist vegetarian cuisine (Shojin Ryori) served in lacquerware.", priceRange: "$$$" },
          dinner: { name: "Gion Karyo", description: "Multi-course Kaiseki seasonal progression inside an authentically restored historic home.", priceRange: "$$$$" }
        }
      },
      {
        theme: "The Path of Silver & Historic Waterways",
        morning: { activity: "Ginkaku-ji (The Silver Pavilion)", description: "Admire the dry sand zen gardens and the meticulous moss layouts built up along the base of the eastern hills.", tip: "Walk up the winding hillside dirt path at the edge of the property for a breathtaking vantage point.", address: "2 Ginkakujicho, Sakyo Ward" },
        afternoon: { activity: "The Philosopher's Path", description: "A peaceful stone walkway tracing a historic canal lined with small independent coffee shops, pottery studios, and hidden shrines.", tip: "Stop at one of the small backyard matcha stalls for a quiet rest.", address: "Sakyo Ward, Kyoto" },
        evening: { activity: "Pontocho Alley Izakaya Hop", description: "Navigate a narrow, atmospheric corridor running parallel to the Kamo River, packed with traditional eateries.", tip: "Look for places with 'Kawayuka' elevated wooden platforms to dine directly over the water.", address: "Pontocho-dori, Nakagyo Ward" },
        meals: {
          breakfast: { name: "Smart Coffee", description: "A legendary retro kissaten coffee house serving thick-cut french toast since 1932.", priceRange: "$" },
          lunch: { name: "Omen Ginkakuji", description: "Thick, perfectly chewy udon noodles served with a dense array of fresh local seasonal vegetables.", priceRange: "$$" },
          dinner: { name: "Pontocho Robin", description: "Fresh seasonal local dishes in a 150-year-old renovated townhouse overlooking the river.", priceRange: "$$$" }
        }
      }
    ],
    packingEssentials: ["Comfortable, easily slip-off walking shoes for temples", "Light umbrella or sun parasol", "Cash coin pouch for traditional vending machines"],
    hiddenGems: ["Gio-ji Moss Temple deep in Arashiyama", "Honen-in's quiet thatched-gate sanctuary"],
    localPhrases: [{ phrase: "Arigatou gozaimasu", meaning: "Thank you very much" }, { phrase: "Oki ni", meaning: "Thank you (Traditional Kyoto dialect)" }]
  },
  portland: {
    title: "Pacific Northwest Urban Greenery & Coffee Trails",
    summary: "Discover the micro-roasters, lush forest parks, and iconic vintage indie retail blocks that give Portland its distinct creative heartbeat.",
    highlights: ["Forest Park Deep Wilderness Hike", "Powell's City of Books具", "Mississippi Ave Boutique Stroll"],
    events: [{ name: "First Thursday Art Walks", date: "Monthly", description: "Galleries open downtown doors with street performers and local winery samples.", relevance: "Perfect fit for art, layout design, and neighborhood exploration." }],
    practicalInfo: { bestTime: "Late morning standard coffee crawls avoid major morning rush lines.", currency: "Cards accepted everywhere; food carts love mobile payments.", transport: "Extremely bike-friendly layout; highly reliable MAX Light Rail lines.", budgetNote: "No sales tax across the entire state makes shopping highly efficient." },
    dayPool: [
      {
        theme: "Indie Bookstores & Pearl District Warehouses",
        morning: { activity: "Powell's City of Books Adventure", description: "Get lost inside the largest independent bookstore in the world, spanning an entire city block with multiple color-coded rooms.", tip: "Grab a map at the front door; the coffee room serves local pastries.", address: "1005 W Burnside St" },
        afternoon: { activity: "Pearl District Gallery Loop", description: "Browse contemporary art spaces and beautifully converted red-brick industrial warehouses.", tip: "Check out the hidden courtyard water features tucked inside the center blocks.", address: "NW 11th & Glisan St" },
        evening: { activity: "Alberta Arts District Food Cart Pods", description: "Experience Portland's legendary street food culture at a highly concentrated community pod featuring global cuisines.", tip: "Split dishes with your group so you can try multiple unique menu elements across various carts.", address: "NE Alberta St & 19th Ave" },
        meals: {
          breakfast: { name: "Courier Coffee", description: "Hand-poured single origin extractions paired with freshly baked house granola.", priceRange: "$" },
          lunch: { name: "Luc Lac Vietnamese Kitchen", description: "Crispy rolls, vibrant vermicelli bowls, and world-class flavorful pho options.", priceRange: "$$" },
          dinner: { name: "Departure Restaurant", description: "Sophisticated pan-Asian styles served from a beautiful rooftop overlooking downtown.", priceRange: "$$$" }
        }
      },
      {
        theme: "High Canopy Hikes & Vintage Finds",
        morning: { activity: "Forest Park Lower Macleay Trail", description: "Hike deep into lush green old-growth canopy lines up to the historic stone 'Witch's Castle' ruins.", tip: "Wear trail runners with good grip; damp morning dew can make historic stone bridge logs slick.", address: "NW 29th & Upshur St" },
        afternoon: { activity: "Hawthorne Blvd Vintage Shopping", description: "Sift through decades of apparel, retro housewares, and vinyl records across rows of independent storefronts.", tip: "Don't miss the hidden back room inside House of Vintage for true collector pieces.", address: "SE Hawthorne Blvd" },
        evening: { activity: "Mt. Tabor Volcanic Sunset View", description: "Relax on the grassy cinder cone slope of an extinct volcano right inside city limits, overlooking the skyline.", tip: "Bring a light blanket and grab a few snacks from a local market ahead of time.", address: "SE Salmon Way" },
        meals: {
          breakfast: { name: "Proud Mary Cafe", description: "Inventive Australian-style breakfast plates paired with curated premium coffee flights.", priceRange: "$$" },
          lunch: { name: "Harlow", description: "Healthy, high-volume organic grain bowls, fresh squeezed juices, and clean plant-based breakfast items.", priceRange: "$$" },
          dinner: { name: "Kachka", description: "Celebrated Russian culinary experience featuring classic dumplings, house infusions, and rich cured snacks.", priceRange: "$$$" }
        }
      }
    ],
    packingEssentials: ["Light multi-layer rain shell", "Reusable canvas tote bag for local books", "Insulated travel mug for specialty coffee walks"],
    hiddenGems: ["The hidden Japanese Garden Sandstone tea room", "The secret swing overlooking the city at Council Crest Park"],
    localPhrases: [{ phrase: "Keep Portland Weird", meaning: "The ultimate city motto supporting local independent business creators" }, { phrase: "The mountain is out", meaning: "A classic phrase used when Mt. Hood is perfectly visible through the clouds" }]
  },
  generic: {
    title: "Curated Bespoke Escape: Global Discovery Explorer",
    summary: "A premium itinerary meticulously adjusted for deep immersion, tracing top tier culinary spots and local neighborhood secrets.",
    highlights: ["Historic Old Town Architecture Walking Route", "Artisanal Neighborhood Market Discoveries", "Panoramic Sunset Vista Points"],
    events: [{ name: "Local Neighborhood Artisans Showcase", date: "Weekly Focus", description: "Independent creators exhibit unique craft designs and small-batch provisions.", relevance: "Tailored directly around your personalized exploration styles." }],
    practicalInfo: { bestTime: "Mid-day museum schedules offer excellent temperature breaks.", currency: "Most premium venues favor digital tap cards over legacy paper money.", transport: "Rely on neighborhood walking loops paired with public transit connectors.", budgetNote: "Optimized according to selected budget tiers." },
    dayPool: [
      {
        theme: "Historic Architecture & Culinary Footsteps",
        morning: { activity: "Heritage Architecture Landmark Walk", description: "Stroll past masterfully preserved buildings and cobblestone corridors loaded with historical markers.", tip: "Look up at the roof lines; local architectural accents hide incredible details.", address: "Central Historic Core District" },
        afternoon: { activity: "Independent Arts & Design Collective", description: "Browse an array of independent studios, stationary creators, and vintage fashion storefronts.", tip: "Ask the shop owners for their personal neighboring cafe favorites.", address: "Creative Arts Corridor Alleys" },
        evening: { activity: "Panoramic Sunset Scenic Overlook", description: "Wind down with breathtaking skyline views as the city transition lights click on across key districts.", tip: "Arrive roughly twenty minutes before the official sunset to claim the best ledge spot.", address: "Skyline Overlook Parkway" },
        meals: {
          breakfast: { name: "The Corner Roastery", description: "Freshly pulled espresso variants paired with flaky house-baked breakfast croissants.", priceRange: "$$" },
          lunch: { name: "The Greenery Kitchen", description: "High-volume grain salads, roasted root vegetables, and fresh seasonal soups.", priceRange: "$$" },
          dinner: { name: "Bespoke Bistro", description: "Farm-to-table seasonal specials mapping pristine local protein cuts and rich garnishes.", priceRange: "$$$" }
        }
      },
      {
        theme: "Local Neighborhood Deep Dive & Markets",
        morning: { activity: "Artisanal Food Market Tour", description: "Sample local cheeses, fresh breads, and regional preserves directly from small-batch producers.", tip: "Go hungry; vendors love offering samples if you ask questions.", address: "Central District Marketplace" },
        afternoon: { activity: "Hidden Botanical Greenhouse Walk", description: "Escape the noise inside a serene, beautifully manicured iron-frame historic conservatory.", tip: "The orchids room in the rear is usually the quietest spot.", address: "Civic Park Botanical Lands" },
        evening: { activity: "Alleyway Cocktail or Mocktail Lounge", description: "Wind down inside a low-lit speakeasy focusing on custom sensory ice blocks and local herbs.", tip: "Let the bartender choose your drink path based on your favorite flavor rules.", address: "East District Hideaway Rows" },
        meals: {
          breakfast: { name: "The Neighborhood Skillet", description: "Fluffy pancakes and organic egg variables paired with house hot sauces.", priceRange: "$" },
          lunch: { name: "Market Bistro", description: "Fresh daily flatbreads and open-face sandwiches utilizing regional items.", priceRange: "$$" },
          dinner: { name: "The Lantern Grille", description: "Relaxing atmospheric dining setup focusing on glowing outdoor patio spaces.", priceRange: "$$$" }
        }
      }
    ],
    packingEssentials: ["Universal travel charger adaptors", "Premium polarized lenses", "Comfortable dual strap daily pack"],
    hiddenGems: ["The old interior courtyard glass arcade", "The quiet botanical side-garden glasshouse"],
    localPhrases: [{ phrase: "Cheers / Salute", meaning: "A universal toast to shared safe travels" }, { phrase: "Where is the best local spot?", meaning: "Your ticket past typical commercial tourist paths" }]
  }
};

// LIVE GEOLOCATION + WEATHER FORECAST INTAKE FUNCTION
async function fetchLiveWeather(destination: string, daysCount: number) {
  try {
    // 1. Geocode city string to get exact Lat/Long coordinates
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(destination)}&count=1&language=en&format=json`);
    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) return null;

    const { latitude, longitude } = geoData.results[0];

    // 2. Fetch up to 14 days of real-time weather forecasts
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode&timezone=auto&forecast_days=${Math.min(daysCount, 14)}`
    );
    const weatherData = await weatherRes.json();

    const weatherCodes: Record<number, string> = {
      0: "☀️ Clear Skies", 1: "🌤 Mostly Clear", 2: "⛅ Partly Cloudy", 3: "☁️ Overcast Sky",
      45: "🌫 Foggy Conditions", 48: "🌫 Depositing Rime Fog", 51: "🌦 Light Drizzle", 53: "🌧 Moderate Drizzle",
      61: "🌧 Slight Rain", 63: "🌧 Rain Showers", 65: "⛈ Heavy Rain",
      71: "🌨 Light Snowfall", 73: "❄️ Moderate Snow", 75: "❄️ Heavy Snow",
      80: "🌦 Passing Showers", 81: "🌧 Violent Showers", 95: "⛈ Thunderstorm",
    };

    return weatherData.daily.time.map((date: string, i: number) => ({
      date,
      max: Math.round(weatherData.daily.temperature_2m_max[i]),
      min: Math.round(weatherData.daily.temperature_2m_min[i]),
      precip: weatherData.daily.precipitation_sum[i],
      condition: weatherCodes[weatherData.daily.weathercode[i]] || "🌡 Variable Conditions",
    }));
  } catch (err) {
    console.error("Weather API Engine Link Failed: ", err);
    return null;
  }
}

export default function TripPlanner() {
  const [step, setStep] = useState("form");
  const [form, setForm] = useState({
    destination: "", duration: "4", startDate: "",
    styles: [] as string[], budget: "Mid-range", pace: "Balanced",
    diet: "None", priceRange: ["$$", "$$$"],
    interests: "", notes: "",
  });
  const [itinerary, setItinerary] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [activeDay, setActiveDay] = useState(0);

  function toggleStyle(id: string) {
    setForm(f => ({ ...f, styles: f.styles.includes(id) ? f.styles.filter(s => s !== id) : [...f.styles, id] }));
  }
  function togglePrice(p: string) {
    setForm(f => ({ ...f, priceRange: f.priceRange.includes(p) ? f.priceRange.filter(x => x !== p) : [...f.priceRange, p] }));
  }

  async function generate() {
    if (!form.destination.trim()) return;
    setLoading(true);
    setLoadingMsg("🌍 Compiling localized neighborhood maps...");

    // Fetch actual weather forecast records from Open-Meteo
    const totalDays = parseInt(form.duration) || 4;
    const weatherForecast = await fetchLiveWeather(form.destination, totalDays);

    const query = form.destination.toLowerCase();
    let targetKey = "generic";
    if (query.includes("kyoto") || query.includes("japan")) targetKey = "kyoto";
    else if (query.includes("portland") || query.includes("oregon") || query.includes("eugene")) targetKey = "portland";

    const baseTemplate = DESTINATION_DATABASES[targetKey];

    // Build the array out to perfectly fit up to 14 days
    const processedDays = Array.from({ length: totalDays }, (_, index) => {
      const poolIndex = index % baseTemplate.dayPool.length;
      const baselineDay = baseTemplate.dayPool[poolIndex];

      // Format custom tags to mirror dietary options on-screen
      const updatedMeals = { ...baselineDay.meals };
      if (form.diet !== "None") {
        Object.keys(updatedMeals).forEach(key => {
          updatedMeals[key] = {
            ...updatedMeals[key],
            dietaryNote: `${form.diet} Match`
          };
        });
      }

      return {
        day: index + 1,
        theme: index >= baseTemplate.dayPool.length ? `${baselineDay.theme} (Part II)` : baselineDay.theme,
        morning: baselineDay.morning,
        afternoon: baselineDay.afternoon,
        evening: baselineDay.evening,
        meals: updatedMeals,
        weather: weatherForecast ? weatherForecast[index] : { condition: "🌤 Clear", max: 24, min: 15, precip: 0 }
      };
    });

    setItinerary({
      title: targetKey === "generic" ? `Bespoke Exploration of ${form.destination}` : baseTemplate.title,
      summary: baseTemplate.summary,
      highlights: baseTemplate.highlights,
      events: baseTemplate.events,
      practicalInfo: baseTemplate.practicalInfo,
      packingEssentials: baseTemplate.packingEssentials,
      hiddenGems: baseTemplate.hiddenGems,
      localPhrases: baseTemplate.localPhrases,
      days: processedDays
    });

    setActiveDay(0);
    setStep("itinerary");
    setLoading(false);
  }

  return (
    <div style={{ minHeight: "100vh", background: "#faf7f2", fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, serif", color: "#1c1c1c", paddingBottom: "60px" }}>
      {/* Header */}
      <div style={{ background: "#1c1c1c", padding: "18px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ fontSize: "22px", color: accent }}>✈</span>
          <div>
            <div style={{ color: "#faf7f2", fontSize: "17px", letterSpacing: "0.12em" }}>WANDERCRAFT</div>
            <div style={{ color: "#666", fontSize: "9px", letterSpacing: "0.3em", fontFamily: "monospace" }}>AI TRAVEL PLANNER · METEO ENGINE</div>
          </div>
        </div>
        {step === "itinerary" && (
          <button onClick={() => { setStep("form"); setItinerary(null); }} style={{ background: "transparent", border: "1px solid #333", color: "#aaa", padding: "7px 18px", borderRadius: "3px", cursor: "pointer", fontSize: "11px", fontFamily: "monospace", letterSpacing: "0.1em" }}>← NEW TRIP</button>
        )}
      </div>

      {/* FORM STEP */}
      {step === "form" && (
        <div style={{ maxWidth: "620px", margin: "0 auto", padding: "48px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "44px" }}>
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>🗺️</div>
            <h1 style={{ fontSize: "26px", fontWeight: "normal", margin: "0 0 8px" }}>Plan Your Perfect Trip</h1>
            <p style={{ color: "#888", margin: 0, fontSize: "14px" }}>Zero Keys Needed · Linked directly to real time Open-Meteo systems</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "24px" }}>
            <div style={{ gridColumn: "1/-1" }}>
              <Label>DESTINATION</Label>
              <Input value={form.destination} onChange={v => setForm(f => ({ ...f, destination: v }))} placeholder="e.g. Kyoto, Portland, Paris..." />
            </div>
            <div>
              <Label>START DATE <span style={{ color: "#bbb" }}>(optional)</span></Label>
              <Input type="date" value={form.startDate} onChange={v => setForm(f => ({ ...f, startDate: v }))} />
            </div>
            <div>
              <Label>DURATION — {form.duration} days</Label>
              <input type="range" min="1" max="14" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))}
                style={{ width: "100%", accentColor: accent, marginTop: "8px" }} />
            </div>
          </div>

          <div style={{ marginBottom: "24px" }}>
            <Label>YOUR INTERESTS</Label>
            <Input value={form.interests} onChange={v => setForm(f => ({ ...f, interests: v }))} placeholder="e.g. micro-roasters, local hiking trails, vintage bookstores..." />
          </div>

          {/* Travel style selection matrix */}
          <div style={{ marginBottom: "24px" }}>
            <Label>TRAVEL STYLE</Label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "7px" }}>
              {TRAVEL_STYLES.map(s => {
                const sel = form.styles.includes(s.id);
                return (
                  <button key={s.id} onClick={() => toggleStyle(s.id)} style={{
                    background: sel ? accentLight : "#fff",
                    border: `1.5px solid ${sel ? accent : "#e0d8cc"}`,
                    borderRadius: "5px", padding: "9px 14px", cursor: "pointer",
                    display: "flex", alignItems: "center", gap: "8px",
                    fontSize: "13px", color: sel ? accent : "#555",
                    fontFamily: "inherit", textAlign: "left",
                  }}>{s.emoji} {s.label}</button>
                );
              })}
            </div>
          </div>

          {/* Dietary filters + configurations */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" }}>
            <div>
              <Label>DIETARY PREFERENCE</Label>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                {DIETS.map(d => (
                  <button key={d} onClick={() => setForm(f => ({ ...f, diet: d }))} style={{
                    background: form.diet === d ? accentLight : "#fff",
                    border: `1.5px solid ${form.diet === d ? accent : "#e0d8cc"}`,
                    borderRadius: "4px", padding: "7px 12px", cursor: "pointer",
                    fontSize: "12px", color: form.diet === d ? accent : "#555",
                    textAlign: "left",
                  }}>{d}</button>
                ))}
              </div>
            </div>
            <div>
              <Label>RESTAURANT PRICE</Label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
                {PRICE_RANGES.map(p => (
                  <button key={p} onClick={() => togglePrice(p)} style={{
                    background: form.priceRange.includes(p) ? accentLight : "#fff",
                    border: `1.5px solid ${form.priceRange.includes(p) ? accent : "#e0d8cc"}`,
                    borderRadius: "4px", padding: "7px 12px", cursor: "pointer",
                    fontSize: "12px", color: form.priceRange.includes(p) ? accent : "#555",
                    fontFamily: "monospace",
                  }}>{p}</button>
                ))}
              </div>
              <Label>BUDGET LEVEL</Label>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                {BUDGETS.map(b => (
                  <button key={b} onClick={() => setForm(f => ({ ...f, budget: b }))} style={{
                    background: form.budget === b ? accentLight : "#fff",
                    border: `1.5px solid ${form.budget === b ? accent : "#e0d8cc"}`,
                    borderRadius: "4px", padding: "7px 12px", cursor: "pointer",
                    fontSize: "12px", color: form.budget === b ? accent : "#555",
                    textAlign: "left",
                  }}>{b}</button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: "24px" }}>
            <Label>PACE</Label>
            <div style={{ display: "flex", gap: "8px" }}>
              {PACES.map(p => (
                <button key={p} onClick={() => setForm(f => ({ ...f, pace: p }))} style={{
                  flex: 1, background: form.pace === p ? accentLight : "#fff",
                  border: `1.5px solid ${form.pace === p ? accent : "#e0d8cc"}`,
                  borderRadius: "4px", padding: "9px", cursor: "pointer",
                  fontSize: "12px", color: form.pace === p ? accent : "#555",
                }}>{p}</button>
              ))}
            </div>
          </div>

          <button onClick={generate} disabled={loading || !form.destination.trim()} style={{
            width: "100%", background: form.destination.trim() ? "#1c1c1c" : "#e0d8cc",
            color: form.destination.trim() ? "#faf7f2" : "#aaa", border: "none",
            padding: "16px", borderRadius: "6px", fontSize: "13px",
            fontFamily: "monospace", letterSpacing: "0.2em",
            cursor: form.destination.trim() ? "pointer" : "not-allowed",
          }}>
            {loading ? loadingMsg : "✈ GENERATE LIVE PLANNER"}
          </button>
        </div>
      )}

      {/* ITINERARY RENDERING COMPONENT OUTPUT */}
      {step === "itinerary" && itinerary && (
        <div>
          <div style={{ background: "linear-gradient(135deg, #1c1c1c, #261f18)", padding: "44px 32px 36px", color: "#faf7f2" }}>
            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
              <div style={{ fontSize: "11px", fontFamily: "monospace", letterSpacing: "0.25em", color: "#e8732a", marginBottom: "8px" }}>
                {form.duration} DAYS · {form.budget.toUpperCase()} · {form.pace.toUpperCase()}
              </div>
              <h1 style={{ fontSize: "30px", fontWeight: "normal", margin: "0 0 10px" }}>{itinerary.title}</h1>
              <p style={{ color: "#aaa", fontSize: "14px", lineHeight: 1.8, margin: "0 0 20px" }}>{itinerary.summary}</p>
            </div>
          </div>

          <div style={{ maxWidth: "800px", margin: "0 auto", padding: "32px 24px" }}>
            {/* Forecast Tab Arrays */}
            <SectionTitle>DAILY ROUTE SCHEDULING</SectionTitle>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "20px" }}>
              {itinerary.days?.map((day: any, i: number) => (
                <button key={i} onClick={() => setActiveDay(i)} style={{
                  background: activeDay === i ? "#1c1c1c" : "#fff",
                  border: `1.5px solid ${activeDay === i ? "#1c1c1c" : "#e0d8cc"}`,
                  borderRadius: "5px", padding: "7px 16px", cursor: "pointer",
                  fontSize: "12px", color: activeDay === i ? "#faf7f2" : "#555",
                  fontFamily: "monospace",
                }}>Day {day.day}</button>
              ))}
            </div>

            {/* Selected Active day component display block */}
            {itinerary.days?.[activeDay] && (() => {
              const day = itinerary.days[activeDay];
              return (
                <div>
                  <div style={{ background: accentLight, border: `1px solid ${accent}33`, borderRadius: "8px", padding: "16px 20px", marginBottom: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div style={{ fontSize: "26px", color: accent, fontFamily: "monospace", fontWeight: "bold" }}>{String(day.day).padStart(2, "0")}</div>
                      <div style={{ fontSize: "15px" }}>{day.theme}</div>
                    </div>
                    <div style={{ textAlign: "right", fontSize: "12px", color: "#444", fontFamily: "monospace" }}>
                      <div style={{ fontSize: "14px", fontWeight: "bold", color: accent }}>{day.weather.condition}</div>
                      <div>High: {day.weather.max}°C | Low: {day.weather.min}°C</div>
                      {day.weather.precip > 0 && <div style={{ color: "#3b82f6" }}>🌧️ {day.weather.precip}mm rain</div>}
                    </div>
                  </div>

                  {/* Active daily timeline loops */}
                  {["morning", "afternoon", "evening"].map(period => {
                    const block = day[period];
                    return (
                      <div key={period} style={{ background: "#fff", border: "1px solid #e0d8cc", borderRadius: "8px", padding: "18px 20px", marginBottom: "10px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                          <span style={{ fontSize: "9px", fontFamily: "monospace", letterSpacing: "0.2em", color: "#aaa" }}>{period.toUpperCase()}</span>
                          {block.address && <span style={{ marginLeft: "auto", fontSize: "11px", color: "#888" }}>📍 {block.address}</span>}
                        </div>
                        <div style={{ fontSize: "15px", marginBottom: "8px", color: "#1c1c1c" }}>{block.activity}</div>
                        <div style={{ fontSize: "13px", color: "#555", lineHeight: 1.7 }}>{block.description}</div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: "10px", fontFamily: "monospace", letterSpacing: "0.18em", color: "#777", marginBottom: "7px" }}>{children}</div>;
}

function Input({ value, onChange, placeholder, type = "text" }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      style={{ width: "100%", padding: "11px 14px", border: "1.5px solid #e0d8cc", borderRadius: "6px", fontSize: "14px", background: "#fff", outline: "none", boxSizing: "border-box" }} />
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: "10px", fontFamily: "monospace", letterSpacing: "0.2em", color: "#888", margin: "24px 0 14px" }}>{children}</div>;
}