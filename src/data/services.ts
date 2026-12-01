export interface ServiceItem {
  slug: string;
  href: string;
  title: string;
  titleBn: string;
  shortDesc: string;
  shortDescBn: string;
  icon: "camera" | "wifi" | "server" | "mic" | "wrench" | "shield";
  productImage?: string;
  productImageAlt?: string;
  highlights: string[];
  highlightsBn: string[];
  useCases: string[];
  useCasesBn: string[];
  faq: { q: string; a: string }[];
  faqBn: { q: string; a: string }[];
}

export const services: ServiceItem[] = [
  {
    slug: "cctv-camera-solutions",
    href: "/cctv-camera-solutions",
    title: "CCTV Camera Solutions",
    titleBn: "সিসিটিভি ক্যামেরা সল্যুশন",
    shortDesc:
      "Complete indoor and outdoor surveillance camera setups tailored for homes, shops, mosques, schools, and commercial premises in Faridganj.",
    shortDescBn:
      "ফরিদগঞ্জের বাসাবাড়ি, দোকান, মসজিদ, স্কুল ও ব্যবসা প্রতিষ্ঠানের জন্য ইনডোর ও আউটডোর সিসিটিভি ক্যামেরা সল্যুশন।",
    icon: "camera",
    productImage: "/images/products/wiz-color-audio-camera.png",
    productImageAlt: "2MP WIZ Color Audio Bullet Camera supplied by Bright Tech & Security",
    highlights: [
      "Site-appropriate indoor dome and weather-resistant bullet camera planning",
      "Night-vision coverage assessment for entrances, alleys, and perimeter gates",
      "Mobile app remote viewing setup for homeowners and expatriate families",
      "Clean, concealed cabling and organized power distribution",
    ],
    highlightsBn: [
      "বাসা ও দোকানের উপযোগী ইনডোর ডোম ও আউটডোর ওয়েদারপ্রুফ বুলেট ক্যামেরা পরিকল্পনা",
      "গেট, গলি ও বাউন্ডারির জন্য নাইট-ভিশন ও কালার অডিও কভারেজ যাচাই",
      "প্রবাসী ও ব্যস্ত মালিকদের জন্য মোবাইলে লাইভ দেখার অ্যাপ সেটআপ",
      "পরিচ্ছন্ন পিভিসি পাইপ/ক্লিপ ক্যাবলিং এবং সুরক্ষিত পাওয়ার ডিস্ট্রিবিউশন",
    ],
    useCases: [
      "Residential homes & multi-story buildings",
      "Retail shops, pharmacies & bazaar storefronts",
      "Mosques, madrasas & local schools",
      "Warehouses, clinics & commercial offices",
    ],
    useCasesBn: [
      "বাসাবাড়ি ও বহুতল ভবন",
      "দোকান, ফার্মেসি ও বাজারের শোরুম",
      "মসজিদ, মাদরাসা ও স্কুল-কলেজ",
      "গুদাম, ক্লিনিক ও বাণিজ্যিক অফিস",
    ],
    faq: [
      {
        q: "How do I know how many CCTV cameras my home or shop needs?",
        a: "We recommend starting with a security system consultation so we can assess entry points, blind spots, and lighting conditions before suggesting a camera count.",
      },
      {
        q: "Can I view my cameras from abroad or Dhaka on my phone?",
        a: "Yes. When connected to local internet/Wi-Fi, modern DVR and NVR systems support mobile app viewing from anywhere.",
      },
    ],
    faqBn: [
      {
        q: "আমার বাসা বা দোকানে কয়টি ক্যামেরা লাগবে তা কীভাবে বুঝব?",
        a: "আমরা প্রথমে সাইট ভিজিট বা পরামর্শের মাধ্যমে প্রবেশপথ, ব্লাইন্ড স্পট ও আলোর অবস্থা দেখে সঠিক ক্যামেরা সংখ্যা ও পজিশন নির্ধারণ করে দিই।",
      },
      {
        q: "বিদেশ বা ঢাকা থেকে কি মোবাইলে ক্যামেরা দেখা যাবে?",
        a: "হ্যাঁ। বাসায় বা দোকানে ইন্টারনেট (Wi-Fi/ব্রডব্যান্ড) থাকলে আধুনিক DVR ও NVR সিস্টেমের মাধ্যমে বিশ্বের যেকোনো জায়গা থেকে লাইভ ও রেকর্ড করা ভিডিও দেখা যায়।",
      },
    ],
  },
  {
    slug: "ip-camera-solutions",
    href: "/ip-camera-solutions",
    title: "IP Camera Solutions",
    titleBn: "আইপি ক্যামেরা সল্যুশন",
    shortDesc:
      "High-definition network IP surveillance with PoE cabling, crisp digital clarity, and scalable coverage for growing premises.",
    shortDescBn:
      "সুস্পষ্ট ডিজিটাল ভিডিও, PoE ক্যাবলিং এবং আধুনিক নেটওয়ার্ক সাপোর্টসহ আইপি ক্যামেরা সিস্টেম।",
    icon: "wifi",
    highlights: [
      "Single-cable PoE (Power over Ethernet) architecture for cleaner installation",
      "High-resolution digital imaging for sharper facial and license-plate detail",
      "Scalable network design for multi-floor buildings and commercial complexes",
      "Smart motion-zone configuration and NVR integration",
    ],
    highlightsBn: [
      "একটি মাত্র PoE (Power over Ethernet) ক্যাবলে পাওয়ার ও ডেটা—পরিচ্ছন্ন ইনস্টলেশন",
      "চেহারা ও গাড়ির নম্বর স্পষ্টভাবে চেনার জন্য হাই-রেজোলিউশন ডিজিটাল ভিডিও",
      "বহুতল ভবন ও মার্কেটের জন্য সহজে সম্প্রসারণযোগ্য নেটওয়ার্ক ডিজাইন",
      "স্মার্ট মোশন-ডিটেকশন জোন ও NVR ইন্টিগ্রেশন",
    ],
    useCases: [
      "Commercial offices & clinics",
      "Multi-unit residential buildings",
      "Showrooms, jewelry stores & pharmacies",
      "Educational campuses",
    ],
    useCasesBn: [
      "বাণিজ্যিক অফিস ও ক্লিনিক",
      "বহুতল আবাসিক ভবন",
      "শোরুম, জুয়েলারি ও ফার্মেসি",
      "শিক্ষা প্রতিষ্ঠান ও ক্যাম্পাস",
    ],
    faq: [
      {
        q: "What is the main difference between IP cameras and standard analog HD cameras?",
        a: "IP cameras transmit digital video over network cables (often with PoE), offering higher scalability and sharper detail, while analog HD cameras connect via coaxial cable to a DVR.",
      },
      {
        q: "Do IP cameras require internet to record locally?",
        a: "No. An IP camera system connected to an NVR records locally on the hard drive even without internet; internet is only needed for remote mobile viewing.",
      },
    ],
    faqBn: [
      {
        q: "IP ক্যামেরা ও সাধারণ এনালগ HD ক্যামেরার মধ্যে পার্থক্য কী?",
        a: "IP ক্যামেরা নেটওয়ার্ক ক্যাবলের (PoE) মাধ্যমে ডিজিটাল ভিডিও পাঠায় এবং বেশি স্পষ্ট ছবি ও স্কেলেবিলিটি দেয়; আর এনালগ HD ক্যামেরা কো-অ্যাক্সিয়াল ক্যাবলে DVR-এ যুক্ত হয়।",
      },
      {
        q: "লোকাল রেকর্ডিংয়ের জন্য কি সবসময় ইন্টারনেট লাগে?",
        a: "না। NVR ও হার্ডডিস্ক থাকলে ইন্টারনেট ছাড়াই লোকাল রেকর্ডিং চলতে থাকে। শুধু মোবাইল থেকে দূরবর্তী লাইভ দেখার জন্য ইন্টারনেট প্রয়োজন।",
      },
    ],
  },
  {
    slug: "dvr-and-nvr-systems",
    href: "/dvr-and-nvr-systems",
    title: "DVR and NVR Systems",
    titleBn: "ডিভিআর ও এনভিআর সিস্টেম",
    shortDesc:
      "Reliable video recording units, surveillance-grade storage sizing, and organized rack or cabinet setup for continuous footage retention.",
    shortDescBn:
      "নিরবচ্ছিন্ন ভিডিও সংরক্ষণের জন্য নির্ভরযোগ্য ডিভিআর ও এনভিআর সেটআপ এবং স্টোরেজ পরিকল্পনা।",
    icon: "server",
    productImage: "/images/products/two-way-talk-4-channel-dvr.webp",
    productImageAlt: "Two-Way Talk 4-Channel DVR unit supplied by Bright Tech & Security",
    highlights: [
      "DVR setup for coaxial HD systems and NVR setup for IP camera networks",
      "Storage retention planning based on camera count and recording schedule",
      "UPS/power backup compatibility guidance to reduce recording gaps",
      "Playback training and mobile app configuration for owners",
    ],
    highlightsBn: [
      "HD ক্যামেরার জন্য DVR এবং IP ক্যামেরা নেটওয়ার্কের জন্য NVR সেটআপ",
      "ক্যামেরা সংখ্যা ও দিনের হিসাব অনুযায়ী সঠিক সার্ভেইলেন্স হার্ডডিস্ক পরিকল্পনা",
      "বিদ্যুৎ চলে গেলেও রেকর্ডিং চালু রাখতে UPS/IPS ব্যাকআপ গাইডলাইন",
      "পুরনো ফুটেজ প্লেব্যাক ও মোবাইল অ্যাপ ব্যবহারের হাতে-কলমে প্রশিক্ষণ",
    ],
    useCases: [
      "4, 8, or 16+ channel shop & office recording",
      "24/7 perimeter recording with motion alerts",
      "Upgrading legacy recorders to modern mobile-ready units",
    ],
    useCasesBn: [
      "৪, ৮ বা ১৬+ চ্যানেল দোকান ও অফিস রেকর্ডিং",
      "মোশন অ্যালার্টসহ ২৪/৭ গেট ও বাউন্ডারি মনিটরিং",
      "পুরনো রেকর্ডার পরিবর্তন করে আধুনিক মোবাইল-সাপোর্টেড ইউনিটে আপগ্রেড",
    ],
    faq: [
      {
        q: "Should I choose a DVR or an NVR?",
        a: "Choose a DVR if you are using or upgrading coaxial analog HD cameras, and an NVR if you are deploying network IP cameras.",
      },
      {
        q: "How many days of footage can a system store?",
        a: "Retention depends on hard drive capacity, camera count, resolution, and whether recording is continuous or motion-triggered. We calculate this during consultation.",
      },
    ],
    faqBn: [
      {
        q: "আমার জন্য DVR ভালো হবে নাকি NVR?",
        a: "আপনি যদি এনালগ HD ক্যামেরা ব্যবহার করেন তবে DVR, আর নেটওয়ার্ক IP ক্যামেরা ব্যবহার করলে NVR বেছে নিতে হবে।",
      },
      {
        q: "একটি হার্ডডিস্কে কত দিনের ভিডিও সেভ থাকে?",
        a: "এটি হার্ডডিস্কের সাইজ (যেমন 500GB, 1TB, 2TB), ক্যামেরার সংখ্যা ও রেজোলিউশনের ওপর নির্ভর করে। কনসাল্টেশনের সময় আমরা সঠিক হিসাব জানিয়ে দিই।",
      },
    ],
  },
  {
    slug: "two-way-talk-cameras",
    href: "/two-way-talk-cameras",
    title: "Two-Way Talk Cameras",
    titleBn: "টু-ওয়ে টক ক্যামেরা",
    shortDesc:
      "Interactive smart cameras with built-in microphone and speaker so you can listen and speak directly through your smartphone.",
    shortDescBn:
      "বিল্ট-ইন মাইক্রোফোন ও স্পিকারযুক্ত স্মার্ট ক্যামেরা—মোবাইল থেকেই সরাসরি কথা বলুন ও শুনুন।",
    icon: "mic",
    productImage: "/images/products/two-way-talk-camera.png",
    productImageAlt: "Two-Way Talk smart security camera supplied by Bright Tech & Security",
    highlights: [
      "Real-time two-way audio communication from your mobile app",
      "Ideal for front gates, shop counters, elderly care, and home entrances",
      "Quick Wi-Fi or wired setup with motion notifications",
      "Simple app walkthrough so family members can use it easily",
    ],
    highlightsBn: [
      "মোবাইল অ্যাপ থেকেই সরাসরি কথা বলা ও শোনার রিয়েল-টাইম টু-ওয়ে অডিও",
      "বাসার মূল গেট, দোকানের কাউন্টার ও প্রবীণদের খোঁজখবর রাখার জন্য আদর্শ",
      "সহজ Wi-Fi বা ক্যাবল সেটআপ ও তাৎক্ষণিক মোশন নোটিফিকেশন",
      "পরিবারের সবাই যেন সহজে চালাতে পারেন সেজন্য সহজ অ্যাপ প্রশিক্ষণ",
    ],
    useCases: [
      "Home main gates & apartment doors",
      "Expatriate families checking in with home",
      "Small shop counters & reception desks",
    ],
    useCasesBn: [
      "বাসার মেইন গেট ও ফ্ল্যাটের দরজা",
      "প্রবাস থেকে পরিবারের সাথে সরাসরি যোগাযোগ",
      "ছোট দোকানের কাউন্টার ও রিসেপশন ডেস্ক",
    ],
    faq: [
      {
        q: "Can I talk to someone at my gate using my phone?",
        a: "Yes. Two-way talk cameras include a built-in microphone and speaker so you can hear and speak through the companion mobile app.",
      },
      {
        q: "Do two-way talk cameras need Wi-Fi?",
        a: "Most smart two-way talk cameras connect via Wi-Fi (or Ethernet where supported) to enable live audio and remote notifications.",
      },
    ],
    faqBn: [
      {
        q: "ফোন থেকেই কি গেটের সামনে দাঁড়ানো ব্যক্তির সাথে কথা বলা যাবে?",
        a: "হ্যাঁ। টু-ওয়ে টক ক্যামেরায় বিল্ট-ইন মাইক্রোফোন ও স্পিকার থাকায় অ্যাপের মাধ্যমে দুই দিক থেকেই স্পষ্ট কথা বলা ও শোনা যায়।",
      },
      {
        q: "টু-ওয়ে টক ক্যামেরার জন্য কি Wi-Fi দরকার?",
        a: "দূর থেকে লাইভ অডিও ও নোটিফিকেশন পেতে সাধারণত Wi-Fi বা ব্রডব্যান্ড ইন্টারনেট সংযোগ প্রয়োজন হয়।",
      },
    ],
  },
  {
    slug: "cctv-installation-services",
    href: "/cctv-installation-services",
    title: "CCTV Installation Services",
    titleBn: "সিসিটিভি ইনস্টলেশন সার্ভিস",
    shortDesc:
      "End-to-end local installation in Faridganj and Chandpur—from camera placement planning and neat wiring to mobile app handover.",
    shortDescBn:
      "ফরিদগঞ্জ ও চাঁদপুরে সাইট সার্ভে, পরিচ্ছন্ন ক্যাবলিং এবং মোবাইল অ্যাপ সেটআপসহ সম্পূর্ণ ইনস্টলেশন সেবা।",
    icon: "shield",
    highlights: [
      "On-site angle and blind-spot planning before drilling or mounting",
      "Neat PVC conduit / clip cabling to protect wires from weather and wear",
      "Power supply organization and clean recorder placement",
      "Full live testing and owner training before project handover",
    ],
    highlightsBn: [
      "ড্রিল বা মাউন্টিং করার আগে প্রতিটি কোণ ও ব্লাইন্ড স্পট যাচাই",
      "রোদ-বৃষ্টি থেকে তার সুরক্ষিত রাখতে পরিপাটি পিভিসি পাইপ/ক্লিপ ক্যাবলিং",
      "পাওয়ার অ্যাডাপ্টার ও রেকর্ডার নিরাপদ ও গোছানোভাবে স্থাপন",
      "লাইভ টেস্ট এবং মালিককে প্লেব্যাক বুঝিয়ে দিয়ে হ্যান্ডওভার",
    ],
    useCases: [
      "New residential & commercial installations",
      "Multi-camera bazaar & showroom setups",
      "Relocating or expanding existing camera layouts",
    ],
    useCasesBn: [
      "নতুন বাসাবাড়ি ও বাণিজ্যিক ভবনে সম্পূর্ণ সেটআপ",
      "বাজারের দোকান ও শোরুমে মাল্টি-ক্যামেরা ইনস্টলেশন",
      "পুরনো ক্যামেরা স্থানান্তর বা নতুন ক্যামেরা সংযোজন",
    ],
    faq: [
      {
        q: "Do you provide installation in Faridganj and nearby Chandpur areas?",
        a: "Yes, our primary service focus is Faridganj and surrounding areas in Chandpur district, subject to site confirmation.",
      },
      {
        q: "Do you help set up the mobile app after installation?",
        a: "Yes, we configure remote viewing on your smartphone and walk you through playback and basic controls.",
      },
    ],
    faqBn: [
      {
        q: "আপনারা কি ফরিদগঞ্জ ও চাঁদপুরের আশেপাশের এলাকায় ইনস্টলেশন করেন?",
        a: "হ্যাঁ, আমাদের মূল সার্ভিস এলাকা ফরিদগঞ্জ উপজেলা এবং চাঁদপুর জেলার আশেপাশের এলাকা।",
      },
      {
        q: "ইনস্টলেশনের পর কি মোবাইলে অ্যাপ সেটআপ করে দেওয়া হয়?",
        a: "অবশ্যই। আমরা আপনার স্মার্টফোনে অ্যাপ সেটআপ করে লাইভ ভিউ ও পুরনো ভিডিও দেখার নিয়ম বুঝিয়ে দিই।",
      },
    ],
  },
  {
    slug: "maintenance-and-support",
    href: "/maintenance-and-support",
    title: "Maintenance & Support",
    titleBn: "মেইনটেন্যান্স ও সাপোর্ট",
    shortDesc:
      "Prompt local troubleshooting for no-signal cameras, hard drive failures, blurry night vision, cable damage, and mobile app disconnects.",
    shortDescBn:
      "নো-সিগন্যাল ক্যামেরা, হার্ডডিস্ক সমস্যা, কেবল ক্ষতি বা মোবাইল অ্যাপ বিচ্ছিন্নতার দ্রুত স্থানীয় সমাধান।",
    icon: "wrench",
    highlights: [
      "Diagnostic check for 'No Video / No Signal' and power adapter faults",
      "DVR/NVR hard drive health check and recording verification",
      "Connector (BNC/DC/RJ45) replacement and cable repair",
      "Mobile viewing reconfiguration after router or phone changes",
    ],
    highlightsBn: [
      "'No Video / No Signal' সমস্যা ও পাওয়ার অ্যাডাপ্টার ত্রুটি নির্ণয় ও সমাধান",
      "DVR/NVR হার্ডডিস্ক হেলথ চেক এবং নিয়মিত রেকর্ডিং নিশ্চিত করা",
      "নষ্ট BNC/DC/RJ45 কানেক্টর পরিবর্তন ও ক্ষতিগ্রস্ত ক্যাবল মেরামত",
      "রাউটার বা ফোন বদলানোর পর মোবাইল অ্যাপ পুনরায় কানেক্ট করা",
    ],
    useCases: [
      "Existing systems with offline or flickering cameras",
      "Shops needing urgent recording restoration",
      "Periodic preventive checkups for institutions",
    ],
    useCasesBn: [
      "অফলাইন বা ঝাপসা হয়ে যাওয়া পুরনো ক্যামেরা ঠিক করা",
      "দোকান বা অফিসের বন্ধ হয়ে যাওয়া রেকর্ডিং দ্রুত চালু করা",
      "প্রতিষ্ঠানের সিসিটিভি সিস্টেমের নিয়মিত চেকআপ",
    ],
    faq: [
      {
        q: "Can you repair a CCTV system that was installed by someone else?",
        a: "Yes. We inspect existing DVR, NVR, cabling, and camera setups to diagnose faults and restore reliable recording.",
      },
      {
        q: "Why did my mobile app stop showing live video after I changed my Wi-Fi router?",
        a: "Router or password changes often disconnect the DVR/NVR from the internet. We can reconnect and reconfigure your mobile app.",
      },
    ],
    faqBn: [
      {
        q: "অন্য কারো মাধ্যমে লাগানো পুরনো সিসিটিভি সিস্টেম কি আপনারা সার্ভিসিং করেন?",
        a: "হ্যাঁ। আমরা যেকোনো পুরনো DVR, NVR, ক্যাবল ও ক্যামেরা সিস্টেমের ত্রুটি পরীক্ষা করে মেরামত করে দিই।",
      },
      {
        q: "নতুন Wi-Fi রাউটার লাগানোর পর মোবাইলে ক্যামেরা দেখা যাচ্ছে না কেন?",
        a: "রাউটার বা পাসওয়ার্ড পরিবর্তন করলে DVR/NVR ইন্টারনেট থেকে বিচ্ছিন্ন হয়ে যায়। আমরা দ্রুত রিকানেক্ট ও কনফিগার করে দিতে পারি।",
      },
    ],
  },
];
