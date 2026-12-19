/* eslint-disable no-unused-vars */
/* eslint-disable no-template-curly-in-string */
import { Transition } from "@headlessui/react";
import react,{Children, useState} from "react";

const WHATSAPP_NUMBER="07027096078";

const destination=[
   "maasaimara",
   "amboseli national park",
   "tsavo national park",
   "lake nakuru national park",
   "lake naivasha",
   "samburu national reserve",
   "mount kenya",
   "serengeti national park",
   "zanzibar",
   "diani beach",
   "others",
];

const packages=[
    "wildlife safari",
    "family safari",
    "beach safari",
    "private safari",
    "Not sure Yet",
];

export default function Booking(){
    const [form, setForm]=useState({
        firstName:"",
        lastName:"",
        email:"",
        phone:"",
        destination:"",
        package:"",
        departureDate:"",
        returnDate:"",
        adults:"2",
        Children:"0",
        accommodation:"Mid_range",
        budget:"",
        message:"",
    });

    const [submitted, setSubmitted]=useState(false);
    const today=new Date().tolocaleDateString("en-CA");

    const updateField= (e) =>{
        const {name, value }=e.target;

        setForm((previous) => ({
            ...previous,
            [name]:value,
        }));

        setSubmitted(false);
    };

    const handlesubmit = (e) =>{
        e.preventDefault();


        if(
            form.returnDate<form.departureDate ||
            form.departureDate < today
        ){
            alert("Please select valid travel dates,");
            return;
        }


    const BookingMessage=`
    BIG PAW ADVENTURE SAFARIS
    NEW SAFRI BOOKING Request


    PERSONAL INFORMATION
    Name:${form.firstName} ${form.lastName}
    Email:${form.email}
    phone:${form.phone}

    SAFARI DETAILS
    Destinations:${form.destination}
    Safari Type:${form.package}
    Departure Date:${form.departureDate}
    Return Date:${form.returnDate}
    
    TRAVELLERS
    Adults:${form.adults}
    Children:${form.Children}

    PREFERENCES
    Acommodation: ${form.accommodation}
    Budget: ${form.budget || "No addition requests"}

    SPECIAL REQUESTS
    ${form.message||"No additional requests"}

    please assist me with safari booking.
    Thank you!
    `.trim();

    const whatsappURL=

    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(BookingMessage )}`;

    setSubmitted(true);
    window.open(whatsappURL,"_blank","noopener,noreferrer");
    };

    const inputstyle=
    " w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-800 outline-none transition focus:border-[#A77B42] focus:ring-2{#A77B42}/10;             "

    const labelStyle=
    "mb-2 block text-sm font-semibold text-gray-700";

    return(
        <main className="min-h-screen bg-[#FAF8F5] text-gray-800">
            <section className="relative overflow-hidden bg-[#25000F] px-5 py-20 text-white md:py-28">
                <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#A77B42]/15 blur-3xl"/>

                <div className="relative mx-auto max-w-5xl text-center">
                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-[#D6B477]">
                        Big Paw Adventure
                    </p>

                <h1 className="font-serif text-4xl font-semibold leading-tight md:text-6xl">
                    Your African Adventure
                    <span className="block text-[#D6B477]">
                        Begins Here
                    </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
                    Tell us about your dream safari. Our team will help you create a Personalised journey 
                    through the breathtaking landscapes and wildlife of kenya.                    
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs font-medium tracking-wide text-white/70">
                    <span> Tailor-made Experiences</span>
                    <span>Expert Safari Planning</span>
                    <span> Uforgettable Memories</span>                    
                    </div> </div>
                    </section>
                    
   {/* BOOKING FORM */} 
   <section className="px-4 py-14 md:px-6 md:py-20">

    <div className="mx-auto max-w-5xl">

        <div className="mb-auto text-center">
            <p className="mb-3 text-[#A77B42]">
            Plan Your Journey
         </p>

         <h2 className="font-serif text-3xl font-semibold text-[#25000F] md:text-4xl">
            Safari Booking Request
         </h2>

         <p className="mt-3 text-sm text-gray-500">
            Share your travel details below and let us take care of the planning
         </p>
        </div>

        <form
        onSubmit={handlesubmit}
        className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-[#25000F]/5">
       
       <div className="mb-7 flex items-center gap-100 p-6 md:p-10">
        <div className="mb-7 flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25000F] text-lg text-[#D6B477]">
                01
            </div>
        
        <div>
            <h3 className="font-serif text-xl font-semibold text-[#25000F]">
                personal Information
            </h3>
            <p className="text-xs text-gray-500">
                How can we get in touch with you?
            </p>
        </div>
     </div>

     <div className="grid gap-5 md:grid-cols-2">
        <div>
            <label className={labelStyle}>firstName * </label>
            <input
            className={inputstyle}
            name="FirstName"
            value={form.firstName}
            onChange={updateField}
            placeholder="Enter First name"
            required
            />
        </div>

        <div>
            <label className={labelStyle}> Last Name * </label>
            <input
            className={inputstyle}
            name="FirstName"
            value={form.firstName}
            onChange={updateField}
            placeholder="Enter Last name"
            required
            />
        </div>


        <div>
            <label className={labelStyle}> Email Address * </label>
            <input
            className={inputstyle}
            type="email"
            name="emal"
            value={form.email}
            onChange={updateField}
            placeholder="your@email.com"
            required
            />
        </div>

        <div>
            <label className={labelStyle}>phone/ whatsapp * </label>
            <input
            className={inputstyle}
            type="tel"
            name="phone"
            value={form.phone}
            onChange={updateField}
            placeholder="+254...."
            required
            />
        </div>
        </div>
        </div>

        <div className="border-b border-gray-100 p-6 md:p-10">
            <div className="mb-7 flex items-center gap-4">
             <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25000] text-[#D6B477]">
                02
             </div>

             <div>
                <h3 className="font-serif text-xl font-semibold text-[#25000]">
                    Your Safari Experience
                </h3>
                <p className="text-xs text-gray-500">
                    Where would you love to explore?
                </p>
             </div>
            </div>

        <div className="grid gap-5 md:grid-cols-2">

            <div>
                <label className={labelStyle }>Destination</label>
                <select
                className={inputstyle}
                name="destination"
                value={form.destination}
                onChange={updateField}
                required
                >
                    <option value="">select destination</option>
                    {destination.map((destination)=> (
                        <option key={destination} value={destination}>
                            {destination}
                            </option>
                ))}                
                </select>
                </div> 

        <div>    
        <label className={labelStyle}>Safari Type</label>
        <select
        className={inputstyle}
        name="package"
        value={form.package}
        onChange={updateField}
        required
        >

            <option value="">Choose safari Experience</option>
            {packages.map((item) =>(
             <option key={item}value={item}>
                {item}
             </option>           
        ))}
        </select>
            </div>
        
        <div>
            <label className={labelStyle}>Departure Date</label>
            <input
            className={inputstyle}
            type="date"
            name="returnDate"
            min={form.departureDate || today}
            value={form.returnDate}
            onChange={updateField}
            required
            />
            </div>
            </div> </div>

        <div className="border-b border-gray-100 p-6 md:p-10">

         <div className="mb-7 flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25000F] text-lg text-[#D6B477]">       
           03
           </div>

        <div>
            <h3 className="font-serif text-xl font-semibold text-[#25000F]">
                Travellers & Acommodation
            </h3>
            <p className="text-xs text-gray-500">
                Tell us who is joining the Adventure.
            </p>
        </div>            
            </div> 

        <div className="grid gap-5 md:grid-cols-2">
            <div>
                <label className={labelStyle}>Number of Adults</label>
                <select
                className={inputstyle}
                name="adults"
                value={form.adults}
                onChange={updateField}
                required
                >
                {[1,2,3,4,5,6,7,8,9,10,"10+"].map((n) =>(
                    <option key={n}value={n}></option>
                ))}                   
                </select>
                </div>
            <div>
                <label className={labelStyle}>Number of Children</label>
            <select
            className="inputstyle"
            name="children"
            value={form.Children}
            onChange={updateField}
        >
        {Array.from({length: 11 },  (_,i)=>i).map((n) => (
            <option key={n}value={n}>{n}</option>
        ))}
        </select>
            </div>

         <di>
            <label className={labelStyle}>Acommodation preference</label>

        <select
        className={inputstyle}
        name="accomodation" 
        value={form.accommodation}
        onChange={updateField}
        >
        <option>Budget</option>
        <option>Mid_range</option>
        <option>Luxury</option>
        <option>Luxury/premium</option>
        <option>Open to recommendation</option>
        </select>   
         </di>   

         <div>
        <label className={labelStyle}>Estimated Budget</label>
        <select
           className={inputstyle}
           name="budget"
           value={form.budget}
           onChange={updateField}
          >
            <option value="">select budget</option>
            <option>Below $500 per person</option>
            <option>$500-$1000 per person</option>
            <option>$1000-$2000 per person</option>
            <option>$2000-$3500+ per person</option>
            <option>Flexible / Not sure</option>
          </select>
         </div>
        </div>
        </div>

        <div className="p-6 md:p-10">
        <div className="mb-7 flex items-center gap-4">
        <div className="mb-7 flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25000F] text-lg text-[#D6B477]">
            04
        </div>

        <div>
            <h3 className="font-serif text-xl font-semibold text-[#25000F]">
                additional Information
            </h3>
            <p className="text-xs text-gray-500">
                Make your safari uniquely yours.
            </p>
        </div>
            </div>

        <div>
            <label className={labelStyle}>
                Special Request/additional Details
            </label>

        <textarea
        className={'${inputstyle} min-h-[130px] resize-y'}
        name="message"
        value={form.message}
        onChange={updateField}
        placeholder="Tell us about your interest, preferred activities, special occasions or any other requirements..."
        />
        </div>

        <div className="mt-8 rounded-2xl bg-[#FAF8F5] p-5">
            <p className="text-sm leading-7 text-gray-600">
                <strong className="text-[#25000F]">
                    What happens next
                </strong>
                <br/>
            Once you submit your request, whatsapp will open with your booking details ready to send to our team. 
            We will then contact you to discuss your safari.  
            </p>
        </div>

        <button
        type="submit"
        className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#25000F] px-6 py-5 text-sm font-bold uppercase tracking-[0.15cm] text-white shadow-lg transsition duration-300 hover:bg-[#3D1020] hover:shadow-xl">
            <span className="text-xl"></span>
            Send Booking Request
            <span className="text-xl"></span>
        </button>

        {submitted && (
        <p className="mt-4 text-center text-sm text-green-700">
            Your whatsapp booking message is ready. Please send it in whatsapp to complete your request
        </p>
        )}

        <p className="mt-5 text-center text-xs text-gray-400">
            By submitting this form, you agree to be contacted regarding your Safari enquiry.
        </p>
           </div>
        </div>
        </form>
         </div>    
    </section>  


    <section className="bg-[#225000] px-5 py-14 text-center text-white">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3cm] text-[#D6B477]">
            Big Paw Adventures Safari
        </p>
    <h2 className="font-serif text-3xl font-semibold">
        We Dont Count Moments.
    <span className="block text-[#D6B477]">
        We Make Moments Count.
        </span>    
    </h2>

    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65">
      let us help you discover the magic of africa thriugh extraordinary landscapes,unforgatable
      wildlife encounters and Personalised safari Experiences.    
    </p>

    <a
      href={'https://wa.me/${WHATSAPP_NUMBER}'}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#D6B477]/60 px-8 py-4 text-xs font-bold
      uppercase tracking-widest text-[#D6B477] transition hover:bg-[#D6B477] hover:text-[#25000F]">
        Contact Our Team
        </a>  

 </section>
</main>
    );
}
        