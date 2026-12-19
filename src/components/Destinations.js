/* eslint-disable no-unused-vars */
import { Description } from "@headlessui/react";
import react from "react";
import{link} from "react-router-dom";


import amboseli from "../assets/amboseli.jpg";
import Wilderbeast from "../assets/Wilderbeast.jpg";
import serengeti from "../assets/serengeti.jpg";
import serengeti3 from "../assets/serengeti3.jpg";
import nakuru from "../assets/nakuru.jpg";
import nakuru4 from "../assets/nakuru4.jpg";
import kili1 from "../assets/kili1.jpg";
import kenya1 from "../assets/kenya1.jpg";
import ngorongori1 from "../assets/ngorongoro1.jpg";
import mara1 from "../assets/mara1.jpg";
import samburu from "../assets/samburu.jpg";
import west from "../assets/west.jpg";
import diani1 from "../assets/diani1.jpg";
import zanzibar4 from "../assets/zanzibar4.jpg";
import image16 from "../assets/image16.jpg";
import image17 from "../assets/image17.jpg";
import cruiser2 from "../assets/cruiser2.jpg";
import climbingkenya from "../assets/climbingkenya.jpg";
import { Section } from "lucide-react";
import React from "react";




const destinations = [
  {
    name: "Maasai Mara",
    country: "Kenya",
    category: "Wildlife Safari",
    description:
      "Experience the breathtaking landscapes of the Maasai Mara, home to the Big Five and the spectacular Great Wildebeest Migration.",
    highlights: ["Big Five sightings", "Great Migration", "Hot air balloon safaris"],
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
    duration: "3–5 Days",
  },
  {
    name: "Amboseli National Park",
    country: "Kenya",
    category: "Wildlife & Photography",
    description:
      "Discover large elephant herds roaming beneath the magnificent backdrop of Mount Kilimanjaro.",
    highlights: ["Elephant encounters", "Mount Kilimanjaro views", "Photography"],
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85",
    duration: "2–3 Days",
  },
  {
    name: "Tsavo National Parks",
    country: "Kenya",
    category: "Adventure Safari",
    description:
      "Explore the vast wilderness of Tsavo East and Tsavo West, famous for dramatic landscapes and diverse wildlife.",
    highlights: ["Red elephants", "Mzima Springs", "Wildlife game drives"],
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1200&q=85",
    duration: "3–4 Days",
  },
  {
    name: "Lake Nakuru",
    country: "Kenya",
    category: "Birdwatching & Wildlife",
    description:
      "Enjoy beautiful lake scenery, rich birdlife and opportunities to spot rhinos, giraffes and other wildlife.",
    highlights: ["Rhino sanctuary", "Birdwatching", "Lake viewpoints"],
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    duration: "1–2 Days",
  },
  {
    name: "Samburu National Reserve",
    country: "Kenya",
    category: "Exclusive Wildlife",
    description:
      "Discover northern Kenya's unique wilderness and encounter rare wildlife species found in the Samburu ecosystem.",
    highlights: ["Special Five", "Ewaso Nyiro River", "Cultural experiences"],
    image:
      "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1200&q=85",
    duration: "3–4 Days",
  },
  {
    name: "Serengeti National Park",
    country: "Tanzania",
    category: "Wildlife Safari",
    description:
      "Witness the endless plains of the Serengeti, renowned for exceptional wildlife encounters and the Great Migration.",
    highlights: ["Great Migration", "Big Five", "Endless plains"],
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=85",
    duration: "4–6 Days",
  },
  {
    name: "Zanzibar",
    country: "Tanzania",
    category: "Beach Holiday",
    description:
      "Relax on beautiful white-sand beaches, explore Stone Town and enjoy the turquoise waters of the Indian Ocean.",
    highlights: ["White-sand beaches", "Stone Town", "Marine activities"],
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85",
    duration: "3–5 Days",
  },
  {
    name: "Diani Beach",
    country: "Kenya",
    category: "Coastal Escape",
    description:
      "Enjoy a tropical coastal getaway with palm-lined beaches, warm ocean waters and unforgettable seaside experiences.",
    highlights: ["Beach relaxation", "Snorkelling", "Water activities"],
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=85",
    duration: "3–5 Days",
  },
  {
    name: "Mount Kenya",
    country: "Kenya",
    category: "Mountain Trekking",
    description:
      "Challenge yourself with an unforgettable mountain adventure through alpine landscapes and spectacular scenery.",
    highlights: ["Mountain trekking", "Alpine scenery", "Nature experiences"],
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    duration: "4–6 Days",
  },
  {
    name: "Mount Kilimanjaro",
    country: "Tanzania",
    category: "Mountain Trekking",
    description:
      "Take on Africa's highest mountain and experience an incredible journey through changing ecological zones.",
    highlights: ["Summit adventure", "Mountain scenery", "Guided trekking"],
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1200&q=85",
    duration: "5–9 Days",
  },
  {
    name: "Lake Naivasha",
    country: "Kenya",
    category: "Nature Escape",
    description:
      "Enjoy a peaceful lakeside escape with boat rides, birdwatching and opportunities to explore nearby wildlife areas.",
    highlights: ["Boat rides", "Birdwatching", "Crescent Island"],
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    duration: "1–2 Days",
  },
];

const categories = [
  "All Destinations",
  "Wildlife Safari",
  "Beach Holiday",
  "Mountain Trekking",
  "Nature Escape",
];

export default function Destination() {
  const [activeCategory, setActiveCategory] = React.useState("All Destinations");
  const [search, setSearch] = React.useState("");

  const filteredDestinations = destinations.filter((destination) => {
    const matchesCategory =
      activeCategory === "All Destinations" ||
      destination.category === activeCategory;

    const matchesSearch =
      destination.name.toLowerCase().includes(search.toLowerCase()) ||
      destination.country.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#29211f]">
      {/* HERO */}
      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#25000F]">
        <img
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=90"
          alt="African wildlife safari landscape"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#160009]/95 via-[#25000F]/70 to-[#25000F]/15" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 md:px-10">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.4em] text-[#D6B477]">
              Explore East Africa
            </p>

            <h1 className="font-serif text-5xl leading-tight text-white md:text-7xl">
              Discover Places.
              <br />
              <span className="italic text-[#D6B477]">
                Create Memories.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">
              From extraordinary wildlife encounters to peaceful coastal
              escapes, discover destinations that make every journey special.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <link
                to="/booking"
                className="bg-[#D6B477] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#25000F] transition hover:bg-white"
              >
                Plan Your Safari
              </link>

              <a
                href="#destinations"
                className="border border-white/60 px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-[#25000F]"
              >
                Explore Destinations
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden bg-[#D6B477] px-10 py-6 text-[#25000F] md:block">
          <p className="text-xs uppercase tracking-[0.25em]">Your journey</p>
          <p className="mt-1 font-serif text-2xl italic">
            Begins here.
          </p>
        </div>
      </section>


      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#A78345]">
              Where will you go?
            </p>

            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#25000F] md:text-5xl">
              Extraordinary destinations,
              <br />
              unforgettable journeys.
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-8 text-gray-600 md:justify-self-end">
            Discover the beauty of Kenya and East Africa through carefully
            planned safari adventures, wildlife experiences, mountain
            expeditions and relaxing beach holidays.
          </p>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="mx-auto max-w-7xl px-6 pb-24 md:px-10">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A78345]">
              Explore our collection
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#25000F] md:text-4xl">
              Explore Destinations
            </h2>
          </div>

          <div className="w-full lg:max-w-xs">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search a destination..."
              className="w-full border border-gray-300 bg-white px-5 py-4 text-sm outline-none transition focus:border-[#A78345]"
            />
          </div>
        </div>

        {/* FILTERS */}
        <div className="mb-10 flex gap-3 overflow-x-auto pb-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 border px-5 py-3 text-xs font-semibold uppercase tracking-wider transition ${
                activeCategory === category
                  ? "border-[#25000F] bg-[#25000F] text-white"
                  : "border-gray-300 bg-white text-gray-600 hover:border-[#A78345] hover:text-[#25000F]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* CARDS */}
        {filteredDestinations.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDestinations.map((destination) => (
              <article
                key={destination.name}
                className="group overflow-hidden border border-gray-200 bg-white transition duration-500 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-[270px] overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />

                  <span className="absolute left-5 top-5 bg-[#D6B477] px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#25000F]">
                    {destination.country}
                  </span>

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8C98E]">
                      {destination.category}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl text-white">
                      {destination.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm leading-7 text-gray-600">
                    {destination.description}
                  </p>

                  <div className="mt-5 border-t border-gray-100 pt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A78345]">
                      Experience highlights
                    </p>

                    <ul className="mt-3 space-y-2">
                      {destination.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-3 text-xs text-gray-600"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B38B4E]" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400">
                        Suggested duration
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#25000F]">
                        {destination.duration}
                      </p>
                    </div>

                    <link
                      to={`/booking?destination=${encodeURIComponent(destination.name)}`}
                      className="bg-[#25000F] px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-white transition hover:bg-[#A78345]"
                    >
                      Enquire
                    </link>
                  </div>
                </div>
              </article>
               ))}
            </div>
        ):(
     <div className="py-20 text-center">
        <h3 className="font-serif text-2xl text-[#25000F]">
            No destinations found
        </h3>
        <p className="mt-3 text-sm text-gray-500">
            Try another search or select a different category.
        </p>
        <button
        onClick={() => {
            setSearch("");
            setActiveCategory("All Destinations");
        }}
        className="mt-6 bg-[#25000F] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white">
            View All Destination
        </button>
     </div>  
        )}
        </section>     

    <section className="relative overflow-hidden bg-[#25000F]">
        <div className="absolute inset-0 opacity-20 ">
            <img

        src={nakuru}   
        alt=""
        className="h-full w-full object-cover"/>
        </div>
     
     <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:items-center md:px-10">
        <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3cm] text-[#D6B477]">
                Your adventure, your way
            </p>

     <h2 className="mt-4 font-serif text-4xl leading-tight text-white md:text-5xl">
        Your dream Safari
        <br/>
        Starts with a plan
     </h2>

     <p className="mt-5 text-sm leading-7 text-white/70">
       Let us help you creste a Personalised journey around your interests, schedule and travel preferences.
     </p>
     </div>

     <link
      to="/booking"
      className="shrink-0 bg-[#D6B477] px-9 py-5 text-xs font-bold uppercase tracking-[0.2cm] text-[#25000F] transition hover:bg-white">
        Customise your safari

      </link>
     </div> 
    </section>
 </main>
  );
}