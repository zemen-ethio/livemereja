export interface Branch {
  id: string;
  name: string;
  emirate: string;
  area: string;
  lat: number;
  lng: number;
  address?: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  type: 'hypermarket' | 'supermarket' | 'grocery' | 'discount' | 'organic' | 'wholesale';
  branches: Branch[];
}

export const emirates = [
  'Abu Dhabi',
  'Dubai',
  'Sharjah',
  'Ajman',
  'Ras Al Khaimah',
  'Fujairah',
  'Umm Al Quwain',
] as const;

export type Emirates = (typeof emirates)[number];

export const areasByEmirate: Record<Emirates, string[]> = {
  'Abu Dhabi': [
    'Abu Dhabi City', 'Al Ain', 'Al Dhafra', 'Corniche', 'Al Reem Island',
    'Saadiyat Island', 'Yas Island', 'Khalifa City', 'Mohammed Bin Zayed City',
    'Al Raha', 'Tourist Club Area', 'Al Maryah Island', 'Bloom Gardens', 'Al Reef',
    'Al Ghadeer', 'Al Shamkha', 'Al Jimi', 'Bawadi', 'Al Mutawaa', 'Zakher',
    'Um Ghafa', 'Al Towayya', 'Hili', 'Al Muwaiji', 'Tamim', 'Al Yahar',
    'Al Quaa', 'Al Wagan', 'Musaffah', 'Ruwais', 'Shakhbout City',
  ],
  Dubai: [
    'Deira', 'Bur Dubai', 'Downtown Dubai', 'Dubai Marina', 'JBR', 'Palm Jumeirah',
    'Jumeirah Lake Towers', 'Business Bay', 'Dubai Silicon Oasis', 'Dubai Hills',
    'Al Barsha', 'Al Quoz', 'Al Satwa', 'Al Nahda', 'Al Qusais', 'Mirdif',
    'Arabian Ranches', 'Motor City', 'Sports City', 'International City',
    'Dubai Investment Park', 'Jumeirah Village Circle', 'Jumeirah Village Triangle',
    'Dubai South', 'Dubai Production City', 'Dubai Residence Complex',
    'Discovery Gardens', 'The Gardens', 'Al Furjan', 'Town Square',
    'Dubai Creek Harbour', 'Bluewaters Island', 'City Walk', 'Al Safa',
    'Umm Suqeim', 'Jumeirah 1', 'Jumeirah 2', 'Jumeirah 3', 'Al Wasl', 'DIFC',
    'Healthcare City', 'Academic City', 'Dubai Industrial City', 'Green Community',
  ],
  Sharjah: [
    'Al Nahda', 'Al Majaz', 'Al Khan', 'Al Tawun', 'Al Nahda 2', 'Al Qasimia',
    'University City', 'Al Taawun', 'Al Mamzar', 'Al Heera', 'Al Munashi',
    'Al Bu Daniq', 'Al Hazana', 'Al Layyah', 'Sharjah Industrial Area',
    'Sharjah Airport Freezone', 'Al Ghubaiba', 'Al Fisht', 'Al Shuwaihean',
    'Al Ramtha', 'Khor Fakkan', 'Kalba', 'Dibba Al Hisn', 'Al Dhaid',
    'Mileihah', 'Al Badia', 'Al Suyoh', 'Muwaileh', 'Al Buhairah',
    'Samnan', 'Halwan', 'Maysaloon', 'Industrial Area', 'Al Nabba',
    'Rolla', 'Al Butina', 'Abu Shagara', 'Al Juraina',
  ],
  Ajman: [
    'Ajman City', 'Al Rashidiya', 'Al Jurf', 'Al Nuaimiya', 'Al Rawda',
    'Al Mowaihat', 'Al Tallah', 'Al Khan', 'Emirates City', 'Al Zahra',
    'Al Humaid City', 'Al Ittihad Village', 'Al Bustan', 'Al Hamidiya',
    'Liwara', 'Karama', 'Mushairef', 'Al Raqayeb', 'Al Ramliyah',
  ],
  'Ras Al Khaimah': [
    'RAK City', 'Al Nakheel', 'Al Qawasim', 'Al Hamra Village', 'Al Marjan Island',
    'Mina Al Arab', 'Khuzam', 'Al Seer', 'Al Ghubb', 'Al Ulaigeelya', 'Khatt',
    'Jazirat Al Hamra', 'Sham', 'Dibba', 'Digdaga', 'Al Jazeera Al Hamra',
    'Al Tarfa', 'Al Dhait', 'Al Naeem',
  ],
  Fujairah: [
    'Fujairah City', 'Dibba Fujairah', 'Al Faseel', 'Al Ghorfa', 'Al Hayl',
    'Sakamkam', 'Mirbah', 'Qidfa', 'Al Aqah', 'Khorfakkan', 'Al Bidiyah',
    'Al Madhab', 'Al Taween',
  ],
  'Umm Al Quwain': [
    'UAQ City', 'Al Salamah', 'Al Raas', 'Al Qor', 'Al Badá', 'Al Nekhailat',
    'Al Shuwaib', 'Khor Al Beidah', 'Al Khaburah',
  ],
};

export const brands: Brand[] = [
  // ===================== HYPERMARKETS =====================
  {
    id: 'lulu',
    name: 'Lulu Hypermarket',
    slug: 'lulu',
    logo: '🛒',
    type: 'hypermarket',
    branches: [
      // Sharjah
      { id: 'lulu-sharjah-central', name: 'Lulu Sharjah Central', emirate: 'Sharjah', area: 'Samnan', lat: 25.3400, lng: 55.3800, address: 'Samnan, Halwan, Sharjah' },
      { id: 'lulu-sharjah-al-buhaira', name: 'Lulu Al Buhaira', emirate: 'Sharjah', area: 'Al Buhairah', lat: 25.3250, lng: 55.3750, address: 'Al Buhairah, Al Majaz 3, Sharjah' },
      { id: 'lulu-sharjah-al-wahda', name: 'Lulu Al Wahda', emirate: 'Sharjah', area: 'Industrial Area', lat: 25.3500, lng: 55.4000, address: 'Industrial Area 4, near Toyota Showroom, Al Wahda Street, Sharjah' },
      { id: 'lulu-sharjah-al-majaz', name: 'Lulu Al Majaz', emirate: 'Sharjah', area: 'Al Majaz', lat: 25.3285, lng: 55.3745, address: 'King Faisal Road, Al Majaz 1, Sharjah' },
      { id: 'lulu-sharjah-maysaloon', name: 'Lulu Maysaloon', emirate: 'Sharjah', area: 'Maysaloon', lat: 25.3450, lng: 55.3600, address: 'Maysaloon, Sharjah' },
      { id: 'lulu-sharjah-muweilah', name: 'Lulu Muwaileh', emirate: 'Sharjah', area: 'Muwaileh', lat: 25.3100, lng: 55.3500, address: 'Muwaileh Commercial, Sharjah' },
      { id: 'lulu-sharjah-al-rayyan-mall', name: 'Lulu Al Rayyan Mall', emirate: 'Sharjah', area: 'Al Nahda', lat: 25.3150, lng: 55.3700, address: 'Al Nahda, Sharjah' },
      { id: 'lulu-sharjah-al-butina', name: 'Lulu Al Butina', emirate: 'Sharjah', area: 'Al Butina', lat: 25.3350, lng: 55.3900, address: 'Al Butina, Sharjah' },
      { id: 'lulu-sharjah-nabba', name: 'Lulu Nabba', emirate: 'Sharjah', area: 'Al Nabba', lat: 25.3550, lng: 55.3650, address: 'Al Nabba, Sharjah' },
      { id: 'lulu-sharjah-al-hazzana', name: 'Lulu Al Hazzana', emirate: 'Sharjah', area: 'Al Hazana', lat: 25.3600, lng: 55.3700, address: 'Al Hazana, Sharjah' },
      { id: 'lulu-sharjah-centre-rolla', name: 'Lulu Centre Rolla', emirate: 'Sharjah', area: 'Rolla', lat: 25.3400, lng: 55.3950, address: 'Rolla, Sharjah' },
      // Dubai
      { id: 'lulu-dubai-hamriya', name: 'Lulu Al Hamriya', emirate: 'Dubai', area: 'Deira', lat: 25.2600, lng: 55.2900, address: 'Hamriya, Deira, Dubai' },
      { id: 'lulu-dubai-rashidiya', name: 'Lulu Rashidiya', emirate: 'Dubai', area: 'Mirdif', lat: 25.2487, lng: 55.3864, address: 'Rashidiya, Dubai' },
      { id: 'lulu-dubai-green-community', name: 'Lulu Green Community Village', emirate: 'Dubai', area: 'Green Community', lat: 24.9800, lng: 55.0100, address: 'DIP, Dubai' },
      { id: 'lulu-dubai-karama', name: 'Lulu Karama', emirate: 'Dubai', area: 'Bur Dubai', lat: 25.2580, lng: 55.2950, address: 'Karama, Dubai' },
      { id: 'lulu-dubai-al-barsha', name: 'Lulu Al Barsha', emirate: 'Dubai', area: 'Al Barsha', lat: 25.1124, lng: 55.2007, address: 'Al Barsha 1, Dubai' },
      { id: 'lulu-dubai-al-qusais', name: 'Lulu Al Qusais', emirate: 'Dubai', area: 'Al Qusais', lat: 25.2635, lng: 55.3895, address: 'Al Qusais, Dubai' },
      { id: 'lulu-dubai-al-satwa', name: 'Lulu Al Satwa', emirate: 'Dubai', area: 'Al Satwa', lat: 25.2205, lng: 55.2632, address: 'Al Satwa, Dubai' },
      { id: 'lulu-dubai-al-warqa', name: 'Lulu Al Warqa', emirate: 'Dubai', area: 'Mirdif', lat: 25.2300, lng: 55.4000, address: 'Al Warqa, Dubai' },
      { id: 'lulu-dubai-silicon-oasis', name: 'Lulu Silicon Oasis', emirate: 'Dubai', area: 'Dubai Silicon Oasis', lat: 25.1224, lng: 55.3865, address: 'Silicon Oasis, Dubai' },
      { id: 'lulu-dubai-festival-city', name: 'Lulu Dubai Festival City', emirate: 'Dubai', area: 'Dubai Creek Harbour', lat: 25.2591, lng: 55.3432, address: 'Dubai Festival City Mall, South Entrance, Al Kheeran' },
      { id: 'lulu-dubai-festival-plaza', name: 'Lulu Festival Plaza', emirate: 'Dubai', area: 'Dubai South', lat: 24.9750, lng: 55.0500, address: 'Festival Plaza Mall, Jebel Ali Village, near IKEA' },
      { id: 'lulu-dubai-arabian-center', name: 'Lulu Arabian Center', emirate: 'Dubai', area: 'Mirdif', lat: 25.2450, lng: 55.3950, address: 'Arabian Center Mall, Dubai' },
      { id: 'lulu-dubai-souk-warsan', name: 'Lulu Souk Warsan', emirate: 'Dubai', area: 'International City', lat: 25.1562, lng: 55.4078, address: 'Warsan, Dubai' },
      { id: 'lulu-dubai-waterfront-market', name: 'Lulu Waterfront Market', emirate: 'Dubai', area: 'Deira', lat: 25.2700, lng: 55.3000, address: 'Waterfront Market, Deira' },
      { id: 'lulu-dubai-centre-deira', name: 'Lulu Centre Deira', emirate: 'Dubai', area: 'Deira', lat: 25.2631, lng: 55.2972, address: 'Deira, Dubai' },
      { id: 'lulu-dubai-international-city', name: 'Lulu International City', emirate: 'Dubai', area: 'International City', lat: 25.1562, lng: 55.4078, address: 'International City, Dubai' },
      { id: 'lulu-dubai-dubai-mall-zabeel', name: 'Lulu The Dubai Mall Zabeel', emirate: 'Dubai', area: 'Downtown Dubai', lat: 25.2030, lng: 55.2860, address: '2nd Floor, The Dubai Mall Zabeel Extension, P6 parking bridge' },
      { id: 'lulu-dubai-muhaisnah', name: 'Lulu Village Muhaisnah', emirate: 'Dubai', area: 'Mirdif', lat: 25.2500, lng: 55.4000, address: 'Muhaisnah 4, 42nd Street, Sonapur' },
      { id: 'lulu-dubai-al-quoz', name: 'Lulu Express Al Quoz', emirate: 'Dubai', area: 'Al Quoz', lat: 25.1300, lng: 55.2400, address: 'Al Quoz Industrial Area 1, Al Meydan Road' },
      // Abu Dhabi
      { id: 'lulu-abudhabi-madinat-zayed', name: 'Lulu Madinat Zayed', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4539, lng: 54.6512, address: 'Madinat Zayed Shopping Centre' },
      { id: 'lulu-abudhabi-al-wahda-mall', name: 'Lulu Al Wahda Mall', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4400, lng: 54.6200, address: 'Al Wahda, Abu Dhabi' },
      { id: 'lulu-abudhabi-capital-mall', name: 'Lulu Capital Mall', emirate: 'Abu Dhabi', area: 'Mohammed Bin Zayed City', lat: 24.3900, lng: 54.5800, address: 'Mussafah, MBZ City' },
      { id: 'lulu-abudhabi-ruwais', name: 'Lulu Ruwais Mall', emirate: 'Abu Dhabi', area: 'Al Dhafra', lat: 24.1100, lng: 52.7300, address: 'Ruwais, Abu Dhabi' },
      { id: 'lulu-abudhabi-al-reem-island', name: 'Lulu Al Reem Island', emirate: 'Abu Dhabi', area: 'Al Reem Island', lat: 24.4700, lng: 54.6100, address: 'Al Reem Island, Abu Dhabi' },
      { id: 'lulu-abudhabi-al-zahiyah', name: 'Lulu Al Zahiyah', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4600, lng: 54.6400, address: 'Al Zahiyah, Abu Dhabi' },
      { id: 'lulu-abudhabi-mushrif-mall', name: 'Lulu Mushrif Mall', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4350, lng: 54.6550, address: 'Mushrif Mall, Sheikh Rashid Bin Saeed Street (Airport Road)' },
      { id: 'lulu-abudhabi-khalidiyah-mall', name: 'Lulu Khalidiyah Mall', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4580, lng: 54.6350, address: 'Khalidiyah Mall, Mubarak Bin Mohammed Street' },
      { id: 'lulu-abudhabi-wtc-mall', name: 'Lulu WTC Mall', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4520, lng: 54.6420, address: 'The Mall at World Trade Centre, Khalifa Bin Zayed The First Street' },
      { id: 'lulu-abudhabi-saadiyat-island', name: 'Lulu Saadiyat Island', emirate: 'Abu Dhabi', area: 'Saadiyat Island', lat: 24.5600, lng: 54.6500, address: 'Hidd Al Saadiyat, Shams Gate District' },
      { id: 'lulu-abudhabi-al-shamkha', name: 'Lulu Al Shamkha Mall', emirate: 'Abu Dhabi', area: 'Al Shamkha', lat: 24.4000, lng: 54.5600, address: 'Al Shamkha Mall, Al Fitnah Street' },
      { id: 'lulu-abudhabi-forsan-mall', name: 'Lulu Forsan Central Mall', emirate: 'Abu Dhabi', area: 'Khalifa City', lat: 24.4148, lng: 54.6252, address: 'Forsan Central Mall, Saeed Bin Ablan Al Mazrouei Street, Khalifa City' },
      { id: 'lulu-abudhabi-baniyas', name: 'Lulu Baniyas', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4200, lng: 54.6000, address: 'Al Qadah Street, Baniyas' },
      { id: 'lulu-abudhabi-al-nahyan', name: 'Lulu Al Nahyan', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4450, lng: 54.6150, address: 'Y Tower Building, near Al Nahyan Camp' },
      // Al Ain
      { id: 'lulu-alain-al-kuwaitat', name: 'Lulu Al Kuwaitat', emirate: 'Abu Dhabi', area: 'Al Ain', lat: 24.1900, lng: 55.7450, address: 'Shakhboot Bin Sultan Street, Al Kuwaitat, Al Ain' },
      { id: 'lulu-alain-al-foah', name: 'Lulu Al Foah Mall', emirate: 'Abu Dhabi', area: 'Al Ain', lat: 24.1893, lng: 55.7432, address: 'Al Foah Mall, main northern entrance highway, Al Ain' },
      { id: 'lulu-alain-al-dhahir', name: 'Lulu Barari Outlet Mall', emirate: 'Abu Dhabi', area: 'Al Ain', lat: 24.1950, lng: 55.7500, address: 'Barari Outlet Mall, opposite Camel Racing Track, Al Dhahir' },
      { id: 'lulu-alain-sanaiya', name: 'Lulu Sanaiya', emirate: 'Abu Dhabi', area: 'Al Ain', lat: 24.2000, lng: 55.7300, address: 'Al Sanaiya Industrial Area, 118th Street, next to Remal Mall' },
      // Ajman
      { id: 'lulu-ajman-liwara', name: 'Lulu Liwara 2', emirate: 'Ajman', area: 'Liwara', lat: 25.4055, lng: 55.4742, address: 'Liwara 2, Ajman' },
      { id: 'lulu-ajman-nuaimiya', name: 'Lulu Nuaimiya', emirate: 'Ajman', area: 'Al Nuaimiya', lat: 25.4042, lng: 55.4682, address: 'Nuaimiya, Ajman' },
      // Fujairah
      { id: 'lulu-fujairah-mall', name: 'Lulu Fujairah Mall', emirate: 'Fujairah', area: 'Fujairah City', lat: 25.1288, lng: 56.3264, address: 'Fujairah Mall' },
      { id: 'lulu-fujairah-dibba', name: 'Lulu Dibba', emirate: 'Fujairah', area: 'Dibba Fujairah', lat: 25.5900, lng: 56.2600, address: 'Dibba, Fujairah' },
      { id: 'lulu-fujairah-mirbah', name: 'Lulu Express Mirbah', emirate: 'Fujairah', area: 'Mirbah', lat: 25.1500, lng: 56.3500, address: 'Mirbah, Fujairah' },
      // UAQ
      { id: 'lulu-uaq-centre', name: 'Lulu Centre UAQ', emirate: 'Umm Al Quwain', area: 'UAQ City', lat: 25.5205, lng: 55.5712, address: 'UAQ City' },
      { id: 'lulu-uaq-mall', name: 'Lulu Mall of UAQ', emirate: 'Umm Al Quwain', area: 'UAQ City', lat: 25.5250, lng: 55.5750, address: 'Mall of UAQ' },
      // RAK
      { id: 'lulu-rak-mall', name: 'Lulu RAK Mall', emirate: 'Ras Al Khaimah', area: 'RAK City', lat: 25.7908, lng: 55.9527, address: 'RAK Mall' },
      { id: 'lulu-rak-muntasir', name: 'Lulu Centre Muntasir', emirate: 'Ras Al Khaimah', area: 'RAK City', lat: 25.7871, lng: 55.9432, address: 'Muntasir Road, RAK' },
    ],
  },
  {
    id: 'carrefour',
    name: 'Carrefour',
    slug: 'carrefour',
    logo: '🏬',
    type: 'hypermarket',
    branches: [
      // Sharjah
      { id: 'carrefour-sharjah-city-centre', name: 'Carrefour City Centre Sharjah', emirate: 'Sharjah', area: 'Al Zahra', lat: 25.3173, lng: 55.3805, address: 'City Centre Sharjah' },
      { id: 'carrefour-sharjah-al-zahia', name: 'Carrefour City Centre Al Zahia', emirate: 'Sharjah', area: 'Muwaileh', lat: 25.3050, lng: 55.3500, address: 'Al Zahia, Sharjah' },
      { id: 'carrefour-sharjah-al-musalla', name: 'Carrefour Matajer Al Musalla', emirate: 'Sharjah', area: 'Al Qasimia', lat: 25.3361, lng: 55.3888, address: 'Al Musalla, Sharjah' },
      { id: 'carrefour-sharjah-al-juraina', name: 'Carrefour Matajer Al Juraina', emirate: 'Sharjah', area: 'Al Juraina', lat: 25.3100, lng: 55.3400, address: 'Al Juraina, Sharjah' },
      { id: 'carrefour-sharjah-al-khan', name: 'Carrefour Matajer Al Khan', emirate: 'Sharjah', area: 'Al Khan', lat: 25.3512, lng: 55.3582, address: 'Al Khan, Sharjah' },
      { id: 'carrefour-sharjah-al-mirgab', name: 'Carrefour Al Mirgab', emirate: 'Sharjah', area: 'Al Majaz', lat: 25.3300, lng: 55.3700, address: 'Al Mirgab, Sharjah' },
      { id: 'carrefour-sharjah-zawaya-walk', name: 'Carrefour Zawaya Walk', emirate: 'Sharjah', area: 'Al Khan', lat: 25.3550, lng: 55.3600, address: 'Zawaya Walk, Sharjah' },
      { id: 'carrefour-sharjah-aljada', name: 'Carrefour Aljada', emirate: 'Sharjah', area: 'Muwaileh', lat: 25.3000, lng: 55.3400, address: 'Aljada, The Boulevard, Sharjah' },
      // Dubai
      { id: 'carrefour-dubai-mall-of-emirates', name: 'Carrefour Mall of Emirates', emirate: 'Dubai', area: 'Al Barsha', lat: 25.1141, lng: 55.1982, address: 'Mall of the Emirates, Al Barsha' },
      { id: 'carrefour-dubai-festival-city', name: 'Carrefour Dubai Festival City', emirate: 'Dubai', area: 'Dubai Creek Harbour', lat: 25.2591, lng: 55.3432, address: 'Dubai Festival City Mall' },
      { id: 'carrefour-dubai-ibn-battuta', name: 'Carrefour Ibn Battuta', emirate: 'Dubai', area: 'Discovery Gardens', lat: 25.0463, lng: 55.1187, address: 'Ibn Battuta Mall' },
      { id: 'carrefour-dubai-deira-city-centre', name: 'Carrefour Deira City Centre', emirate: 'Dubai', area: 'Deira', lat: 25.2553, lng: 55.3168, address: 'Deira City Centre' },
      { id: 'carrefour-dubai-al-ghurair', name: 'Carrefour Al Ghurair Centre', emirate: 'Dubai', area: 'Deira', lat: 25.2600, lng: 55.3050, address: 'Al Ghurair Centre, Deira' },
      { id: 'carrefour-dubai-al-shindagha', name: 'Carrefour City Centre Shindagha', emirate: 'Dubai', area: 'Deira', lat: 25.2650, lng: 55.2900, address: 'City Centre Shindagha' },
      { id: 'carrefour-dubai-meaisem', name: 'Carrefour City Centre Meaisem', emirate: 'Dubai', area: 'Al Barsha', lat: 25.1000, lng: 55.2200, address: "Me'aisem, Dubai" },
      { id: 'carrefour-dubai-al-barsha', name: 'Carrefour Al Barsha', emirate: 'Dubai', area: 'Al Barsha', lat: 25.1124, lng: 55.2007, address: 'Al Barsha, Dubai' },
      { id: 'carrefour-dubai-town-square', name: 'Carrefour Town Square', emirate: 'Dubai', area: 'Town Square', lat: 25.0668, lng: 55.2582, address: 'Town Square Mall' },
      { id: 'carrefour-dubai-cityland', name: 'Carrefour Cityland Mall', emirate: 'Dubai', area: 'Dubai Hills', lat: 25.1104, lng: 55.2486, address: 'Cityland Mall, Dubai' },
      { id: 'carrefour-dubai-motor-city', name: 'Carrefour Motor City', emirate: 'Dubai', area: 'Motor City', lat: 25.0500, lng: 55.2400, address: 'First Avenue, Motor City' },
      { id: 'carrefour-dubai-jumeirah', name: 'Carrefour Jumeirah', emirate: 'Dubai', area: 'Jumeirah 1', lat: 25.2321, lng: 55.2458, address: 'Jumeirah 1, Wasl Vita' },
      { id: 'carrefour-dubai-barsha-heights', name: 'Carrefour Barsha Heights', emirate: 'Dubai', area: 'Al Barsha', lat: 25.0900, lng: 55.1800, address: 'i Rise Tower, Barsha Heights' },
      { id: 'carrefour-dubai-marina-silverene', name: 'Carrefour Marina Silverene', emirate: 'Dubai', area: 'Dubai Marina', lat: 25.0785, lng: 55.1345, address: 'Silverene Towers, Marina' },
      { id: 'carrefour-dubai-discovery-gardens', name: 'Carrefour Discovery Gardens', emirate: 'Dubai', area: 'Discovery Gardens', lat: 25.0450, lng: 55.1250, address: 'Discovery Pavilions' },
      { id: 'carrefour-dubai-burjuman', name: 'Carrefour Burjuman', emirate: 'Dubai', area: 'Bur Dubai', lat: 25.2535, lng: 55.2918, address: 'Burjuman, Dubai' },
      // Abu Dhabi
      { id: 'carrefour-abudhabi-marina-mall', name: 'Carrefour Marina Mall', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4600, lng: 54.6300, address: 'Marina Mall, Abu Dhabi' },
      { id: 'carrefour-abudhabi-airport-road', name: 'Carrefour Airport Road', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4500, lng: 54.6500, address: 'Al Rawdah, Airport Road' },
      { id: 'carrefour-abudhabi-dalma-mall', name: 'Carrefour Dalma Mall', emirate: 'Abu Dhabi', area: 'Mohammed Bin Zayed City', lat: 24.3800, lng: 54.5600, address: 'Dalma Mall, MBZ' },
      { id: 'carrefour-abudhabi-bawabat-al-sharq', name: 'Carrefour Bawabat Al Sharq', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4300, lng: 54.6200, address: 'Bawabat Al Sharq Mall' },
      { id: 'carrefour-abudhabi-yas-mall', name: 'Carrefour Yas Mall', emirate: 'Abu Dhabi', area: 'Yas Island', lat: 24.4863, lng: 54.6028, address: 'Yas Mall, Yas Island' },
      { id: 'carrefour-abudhabi-reem-mall', name: 'Carrefour Reem Mall', emirate: 'Abu Dhabi', area: 'Al Reem Island', lat: 24.4700, lng: 54.6100, address: 'Reem Mall, Abu Dhabi' },
      { id: 'carrefour-abudhabi-al-seef', name: 'Carrefour Al Seef', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4700, lng: 54.6400, address: 'Al Seef, Abu Dhabi' },
      // Al Ain
      { id: 'carrefour-alain-al-jimi', name: 'Carrefour Al Jimi', emirate: 'Abu Dhabi', area: 'Al Ain', lat: 24.2100, lng: 55.7300, address: 'Al Jimi Mall, Al Ain' },
      { id: 'carrefour-alain-al-bawadi', name: 'Carrefour Al Bawadi', emirate: 'Abu Dhabi', area: 'Al Ain', lat: 24.2000, lng: 55.7400, address: 'Al Bawadi Mall, Al Ain' },
      // Ajman
      { id: 'carrefour-ajman-city-centre', name: 'Carrefour City Centre Ajman', emirate: 'Ajman', area: 'Al Rashidiya', lat: 25.3990, lng: 55.4759, address: 'City Centre Ajman' },
      { id: 'carrefour-ajman-al-murad-mall', name: 'Carrefour Al Murad Mall', emirate: 'Ajman', area: 'Ajman City', lat: 25.4050, lng: 55.4700, address: 'Al Murad Mall, Ajman' },
      // RAK
      { id: 'carrefour-rak-manar-mall', name: 'Carrefour Manar Mall', emirate: 'Ras Al Khaimah', area: 'RAK City', lat: 25.7871, lng: 55.9432, address: 'Manar Mall, RAK' },
      { id: 'carrefour-rak-al-naeem', name: 'Carrefour Al Naeem', emirate: 'Ras Al Khaimah', area: 'RAK City', lat: 25.7800, lng: 55.9500, address: 'Al Naeem City Center, RAK' },
      { id: 'carrefour-rak-al-dhait', name: 'Carrefour Al Dhait', emirate: 'Ras Al Khaimah', area: 'Al Dhait', lat: 25.7950, lng: 55.9350, address: 'Al Dhait, RAK' },
      // Fujairah
      { id: 'carrefour-fujairah-city-centre', name: 'Carrefour City Centre Fujairah', emirate: 'Fujairah', area: 'Fujairah City', lat: 25.1203, lng: 56.3301, address: 'City Centre Fujairah' },
      { id: 'carrefour-fujairah-century-mall', name: 'Carrefour Century Mall', emirate: 'Fujairah', area: 'Fujairah City', lat: 25.1150, lng: 56.3200, address: 'Century Mall, Fujairah' },
      // UAQ
      { id: 'carrefour-uaq-central', name: 'Carrefour UAQ', emirate: 'Umm Al Quwain', area: 'UAQ City', lat: 25.5205, lng: 55.5712, address: 'King Faisal Road, UAQ' },
    ],
  },
  {
    id: 'nesto',
    name: 'Nesto',
    slug: 'nesto',
    logo: '🏪',
    type: 'hypermarket',
    branches: [
      // Sharjah
      { id: 'nesto-sharjah-al-nabaa', name: 'Nesto Al Nabaa', emirate: 'Sharjah', area: 'Al Nabaa', lat: 25.3550, lng: 55.3650, address: 'Al Zahra Street, Sharjah' },
      { id: 'nesto-sharjah-al-wahda', name: 'Nesto Al Wahda', emirate: 'Sharjah', area: 'Al Wahda', lat: 25.3400, lng: 55.3700, address: 'Al Wahda Road, Sharjah' },
      { id: 'nesto-sharjah-al-butina', name: 'Nesto Al Butina', emirate: 'Sharjah', area: 'Al Butina', lat: 25.3350, lng: 55.3900, address: 'Near Clock Tower, opposite Zulekha Hospital' },
      { id: 'nesto-sharjah-muwaileh', name: 'Nesto Muwaileh', emirate: 'Sharjah', area: 'Muwaileh', lat: 25.3100, lng: 55.3500, address: 'School District, Muwaileh' },
      { id: 'nesto-sharjah-abu-shagara', name: 'Nesto Abu Shagara', emirate: 'Sharjah', area: 'Abu Shagara', lat: 25.3300, lng: 55.3800, address: 'Abu Shagara, Sharjah' },
      { id: 'nesto-sharjah-al-khan', name: 'Nesto Al Khan', emirate: 'Sharjah', area: 'Al Khan', lat: 25.3512, lng: 55.3582, address: 'Al Khan Street, near Al Safia Park' },
      { id: 'nesto-sharjah-arab-mall', name: 'Nesto Arab Mall', emirate: 'Sharjah', area: 'Al Taawun', lat: 25.3450, lng: 55.3750, address: 'Al Taawun, Mall of Arabia' },
      { id: 'nesto-sharjah-al-qasimia', name: 'Nesto Al Qasimia', emirate: 'Sharjah', area: 'Al Qasimia', lat: 25.3361, lng: 55.3888, address: 'King Faisal Road, Al Qasimia' },
      { id: 'nesto-sharjah-industrial-area', name: 'Nesto Industrial Area 17', emirate: 'Sharjah', area: 'Industrial Area', lat: 25.3500, lng: 55.4000, address: 'Maliha Road, Industrial Area' },
      // Ajman
      { id: 'nesto-ajman-karama', name: 'Nesto Karama Corniche', emirate: 'Ajman', area: 'Karama', lat: 25.4050, lng: 55.4750, address: 'Karama, near Ajman Chamber' },
      { id: 'nesto-ajman-industrial-area', name: 'Nesto New Industrial Area', emirate: 'Ajman', area: 'Ajman City', lat: 25.4100, lng: 55.4800, address: 'Near Emirates Gas Co., Ajman' },
      { id: 'nesto-ajman-al-tallah', name: 'Nesto Al Tallah', emirate: 'Ajman', area: 'Al Tallah', lat: 25.4200, lng: 55.4600, address: 'Al Tallah 2, Ajman' },
      { id: 'nesto-ajman-al-raqayeb', name: 'Nesto Al Raqayeb', emirate: 'Ajman', area: 'Al Raqayeb', lat: 25.4080, lng: 55.4700, address: 'Al Hamidiya, Al Raqayeb 1' },
      { id: 'nesto-ajman-mushairef', name: 'Nesto Mushairef', emirate: 'Ajman', area: 'Mushairef', lat: 25.4020, lng: 55.4650, address: 'Near fish market, Ajman' },
      { id: 'nesto-ajman-al-ramliyah', name: 'Nesto Al Ramliyah', emirate: 'Ajman', area: 'Al Ramliyah', lat: 25.4150, lng: 55.4750, address: 'Ajman First Tower' },
      { id: 'nesto-ajman-al-jurf', name: 'Nesto Al Jurf', emirate: 'Ajman', area: 'Al Jurf', lat: 25.3689, lng: 55.4421, address: 'Al Hamidiya, Court Road, Ajman' },
      { id: 'nesto-ajman-ajman-one', name: 'Nesto Ajman One Tower', emirate: 'Ajman', area: 'Ajman City', lat: 25.4055, lng: 55.4742, address: 'Rashid Bin Humaid Street, Ajman' },
      // Dubai
      { id: 'nesto-dubai-jafza', name: 'Nesto Jebel Ali Free Zone', emirate: 'Dubai', area: 'Dubai South', lat: 24.9800, lng: 55.0600, address: '12th Roundabout, JAFZA' },
      { id: 'nesto-dubai-zaabeel', name: 'Nesto Zaabeel Road', emirate: 'Dubai', area: 'Bur Dubai', lat: 25.2400, lng: 55.2800, address: 'Zaabeel Street, Dubai' },
      { id: 'nesto-dubai-al-nahda', name: 'Nesto Al Nahda', emirate: 'Dubai', area: 'Al Nahda', lat: 25.2987, lng: 55.3612, address: 'Al Nahda, Deira, Dubai' },
      { id: 'nesto-dubai-al-barsha', name: 'Nesto Al Barsha', emirate: 'Dubai', area: 'Al Barsha', lat: 25.1124, lng: 55.2007, address: 'Al Barsha, Dubai' },
      { id: 'nesto-dubai-muhaisnah', name: 'Nesto Muhaisnah', emirate: 'Dubai', area: 'Mirdif', lat: 25.2500, lng: 55.4000, address: 'Muhaisnah 4, Dubai' },
      { id: 'nesto-dubai-liwan', name: 'Nesto Liwan', emirate: 'Dubai', area: 'Dubai Silicon Oasis', lat: 25.1200, lng: 55.3900, address: 'Liwan, Dubai' },
      { id: 'nesto-dubai-al-wasl', name: 'Nesto Al Wasl', emirate: 'Dubai', area: 'Al Wasl', lat: 25.2382, lng: 55.2512, address: 'Al Wasl, Dubai' },
      { id: 'nesto-dubai-arjan', name: 'Nesto Arjan', emirate: 'Dubai', area: 'Al Barsha', lat: 25.0800, lng: 55.2200, address: 'Arjan, Dubai' },
      // Abu Dhabi
      { id: 'nesto-abudhabi-musaffah', name: 'Nesto Musaffah M-26', emirate: 'Abu Dhabi', area: 'Musaffah', lat: 24.3800, lng: 54.5500, address: 'Musaffah, M-26, Abu Dhabi' },
      { id: 'nesto-abudhabi-shabiya', name: 'Nesto Shabiya 9', emirate: 'Abu Dhabi', area: 'Mohammed Bin Zayed City', lat: 24.3900, lng: 54.5700, address: 'Shabiya 9, Abu Dhabi' },
      { id: 'nesto-abudhabi-mbz-city', name: 'Nesto MBZ City', emirate: 'Abu Dhabi', area: 'Mohammed Bin Zayed City', lat: 24.3950, lng: 54.5750, address: 'Mohamed Bin Zayed City' },
      // RAK
      { id: 'nesto-rak-al-fanous', name: 'Nesto Al Fanous', emirate: 'Ras Al Khaimah', area: 'RAK City', lat: 25.7850, lng: 55.9450, address: 'Near Al Fanous Roundabout, Al Tarfa' },
      { id: 'nesto-rak-al-nakheel', name: 'Nesto Al Nakheel', emirate: 'Ras Al Khaimah', area: 'Al Nakheel', lat: 25.7900, lng: 55.9400, address: 'Behind vegetable market, RAK' },
      // UAQ
      { id: 'nesto-uaq-king-faisal', name: 'Nesto King Faisal Road', emirate: 'Umm Al Quwain', area: 'UAQ City', lat: 25.5205, lng: 55.5712, address: 'King Faisal Road, UAQ' },
      // Fujairah
      { id: 'nesto-fujairah-central', name: 'Nesto Fujairah', emirate: 'Fujairah', area: 'Fujairah City', lat: 25.1288, lng: 56.3264, address: 'Fujairah' },
    ],
  },
  {
    id: 'spinneys',
    name: 'Spinneys',
    slug: 'spinneys',
    logo: '🥬',
    type: 'supermarket',
    branches: [
      // Sharjah
      { id: 'spinneys-sharjah-al-majaz', name: 'Spinneys Al Majaz', emirate: 'Sharjah', area: 'Al Majaz', lat: 25.3285, lng: 55.3745, address: 'King Faisal Road, Al Majaz, Sharjah' },
      { id: 'spinneys-sharjah-al-nahda', name: 'Spinneys Al Nahda', emirate: 'Sharjah', area: 'Al Nahda', lat: 25.3150, lng: 55.3700, address: 'Al Nahda, Sharjah' },
      { id: 'spinneys-sharjah-abu-shagara', name: 'Spinneys Abu Shagara', emirate: 'Sharjah', area: 'Abu Shagara', lat: 25.3300, lng: 55.3800, address: 'Abu Shagara, Sharjah' },
      // Dubai
      { id: 'spinneys-dubai-mirdiff', name: 'Spinneys Uptown Mirdiff', emirate: 'Dubai', area: 'Mirdif', lat: 25.2487, lng: 55.3864, address: 'Mirdiff, Dubai' },
      { id: 'spinneys-dubai-silicon-oasis', name: 'Spinneys Silicon Oasis', emirate: 'Dubai', area: 'Dubai Silicon Oasis', lat: 25.1224, lng: 55.3865, address: 'Cedre Shopping Centre, DSO' },
      { id: 'spinneys-dubai-trade-centre', name: 'Spinneys Trade Centre', emirate: 'Dubai', area: 'Al Satwa', lat: 25.2200, lng: 55.2700, address: 'Trade Centre Road, Dubai' },
      { id: 'spinneys-dubai-golden-mile', name: 'Spinneys Golden Mile', emirate: 'Dubai', area: 'Palm Jumeirah', lat: 25.1100, lng: 55.1400, address: 'Palm Jumeirah, Dubai' },
      { id: 'spinneys-dubai-al-khawaneej', name: 'Spinneys Al Khawaneej', emirate: 'Dubai', area: 'Mirdif', lat: 25.2400, lng: 55.4100, address: 'Al Khawaneej, Dubai' },
      { id: 'spinneys-dubai-dubai-mall', name: 'Spinneys The Dubai Mall', emirate: 'Dubai', area: 'Downtown Dubai', lat: 25.1972, lng: 55.2744, address: 'The Dubai Mall, Downtown' },
      { id: 'spinneys-dubai-meadows', name: 'Spinneys Town Centre Meadows', emirate: 'Dubai', area: 'Arabian Ranches', lat: 25.0700, lng: 55.2500, address: 'Meadows, Dubai' },
      { id: 'spinneys-dubai-motor-city', name: 'Spinneys Motor City', emirate: 'Dubai', area: 'Motor City', lat: 25.0500, lng: 55.2400, address: 'Motor City, Dubai' },
      { id: 'spinneys-dubai-mercato', name: 'Spinneys Mercato', emirate: 'Dubai', area: 'Jumeirah 1', lat: 25.2300, lng: 55.2500, address: 'Mercato Mall, Jumeirah' },
      { id: 'spinneys-dubai-arabian-ranches', name: 'Spinneys Arabian Ranches 3', emirate: 'Dubai', area: 'Arabian Ranches', lat: 25.0532, lng: 55.2852, address: 'Arabian Ranches 3 Clubhouse' },
      { id: 'spinneys-dubai-damac-mall', name: 'Spinneys Damac Mall', emirate: 'Dubai', area: 'Dubai South', lat: 24.9700, lng: 55.0800, address: 'Damac Mall, Dubai' },
      { id: 'spinneys-dubai-harbour-views', name: 'Spinneys Harbour Views', emirate: 'Dubai', area: 'Dubai Marina', lat: 25.0800, lng: 55.1300, address: 'Harbour Views, Dubai' },
      { id: 'spinneys-dubai-park-heights', name: 'Spinneys Park Heights', emirate: 'Dubai', area: 'Dubai Hills', lat: 25.1050, lng: 55.2400, address: 'Park Heights, Dubai Hills' },
      { id: 'spinneys-dubai-layan', name: 'Spinneys Layan', emirate: 'Dubai', area: 'Arabian Ranches', lat: 25.0600, lng: 55.2700, address: 'Layan Community, Dubai' },
      { id: 'spinneys-dubai-nad-al-sheba', name: 'Spinneys Nad Al Sheba', emirate: 'Dubai', area: 'Mirdif', lat: 25.2200, lng: 55.4100, address: 'Nad Al Sheba, Dubai' },
      { id: 'spinneys-dubai-circle-mall', name: 'Spinneys Circle Mall', emirate: 'Dubai', area: 'Jumeirah Village Circle', lat: 25.0520, lng: 55.2215, address: 'Circle Mall, JVC' },
      { id: 'spinneys-dubai-jge', name: 'Spinneys Jumeirah Golf Estates', emirate: 'Dubai', area: 'Motor City', lat: 25.0400, lng: 55.2300, address: 'Jumeirah Golf Estates' },
      { id: 'spinneys-dubai-nshama', name: 'Spinneys Nshama', emirate: 'Dubai', area: 'Town Square', lat: 25.0668, lng: 55.2582, address: 'Nshama, Town Square' },
      { id: 'spinneys-dubai-meydan', name: 'Spinneys HQ Meydan', emirate: 'Dubai', area: 'Mirdif', lat: 25.2100, lng: 55.4200, address: 'Meydan, Dubai' },
      { id: 'spinneys-dubai-al-barsha', name: 'Spinneys Al Barsha', emirate: 'Dubai', area: 'Al Barsha', lat: 25.1124, lng: 55.2007, address: 'Al Barsha, Dubai' },
      { id: 'spinneys-dubai-umm-suqeim', name: 'Spinneys Umm Suqeim', emirate: 'Dubai', area: 'Umm Suqeim', lat: 25.1315, lng: 55.1861, address: 'Umm Suqeim, Dubai' },
      { id: 'spinneys-dubai-jumeirah', name: 'Spinneys Jumeirah 1', emirate: 'Dubai', area: 'Jumeirah 1', lat: 25.2321, lng: 55.2458, address: 'Jumeirah 1, Dubai' },
      { id: 'spinneys-dubai-souk-al-bahar', name: 'Spinneys Souk Al Bahar', emirate: 'Dubai', area: 'Downtown Dubai', lat: 25.1980, lng: 55.2750, address: 'Souk Al Bahar, Downtown' },
      { id: 'spinneys-dubai-south-ridge', name: 'Spinneys South Ridge', emirate: 'Dubai', area: 'Business Bay', lat: 25.1900, lng: 55.2650, address: 'South Ridge Tower, Business Bay' },
      { id: 'spinneys-dubai-difc', name: 'Spinneys DIFC', emirate: 'Dubai', area: 'DIFC', lat: 25.2118, lng: 55.2792, address: 'DIFC, Dubai' },
      { id: 'spinneys-dubai-marina', name: 'Spinneys Marina Walk', emirate: 'Dubai', area: 'Dubai Marina', lat: 25.0792, lng: 55.1368, address: 'Dubai Marina Walk' },
      { id: 'spinneys-dubai-business-bay', name: 'Spinneys Business Bay', emirate: 'Dubai', area: 'Business Bay', lat: 25.1850, lng: 55.2600, address: 'Business Bay, Dubai' },
      { id: 'spinneys-dubai-mira', name: 'Spinneys Mira Town Centre', emirate: 'Dubai', area: 'Arabian Ranches', lat: 25.0550, lng: 55.2900, address: 'Mira, Dubai' },
      { id: 'spinneys-dubai-the-villa', name: 'Spinneys The Villa', emirate: 'Dubai', area: 'Arabian Ranches', lat: 25.0450, lng: 55.2800, address: 'The Villa, Dubai' },
      { id: 'spinneys-dubai-jlt', name: 'Spinneys JLT', emirate: 'Dubai', area: 'Jumeirah Lake Towers', lat: 25.0758, lng: 55.1410, address: 'Jumeirah Lakes Towers' },
      { id: 'spinneys-dubai-al-wasl', name: 'Spinneys Al Wasl', emirate: 'Dubai', area: 'Al Wasl', lat: 25.2382, lng: 55.2512, address: 'Al Safa 2, Dubai' },
      // Abu Dhabi
      { id: 'spinneys-abudhabi-galleria', name: 'Spinneys The Galleria Mall', emirate: 'Abu Dhabi', area: 'Al Maryah Island', lat: 24.4650, lng: 54.6350, address: 'Al Maryah Island' },
      { id: 'spinneys-abudhabi-al-raha', name: 'Spinneys Al Raha', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4400, lng: 54.6000, address: 'Al Bandar, Al Raha' },
      { id: 'spinneys-abudhabi-al-bateen', name: 'Spinneys Al Bateen', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4500, lng: 54.6400, address: 'Khalidiya, Abu Dhabi' },
      { id: 'spinneys-abudhabi-shakhbout', name: 'Spinneys Shakhbout City', emirate: 'Abu Dhabi', area: 'Mohammed Bin Zayed City', lat: 24.3900, lng: 54.5700, address: 'Shakhbout City, Abu Dhabi' },
      { id: 'spinneys-abudhabi-muroor', name: 'Spinneys Muroor Road', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4450, lng: 54.6350, address: 'Muroor, Abu Dhabi' },
      { id: 'spinneys-abudhabi-musaffah', name: 'Spinneys Musaffah M40', emirate: 'Abu Dhabi', area: 'Musaffah', lat: 24.3800, lng: 54.5400, address: 'ICAD, Musaffah' },
      { id: 'spinneys-abudhabi-najda', name: 'Spinneys Najda Street', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4500, lng: 54.6400, address: 'Najda, Abu Dhabi' },
      { id: 'spinneys-abudhabi-reem-mall', name: 'Spinneys Reem Mall', emirate: 'Abu Dhabi', area: 'Al Reem Island', lat: 24.4700, lng: 54.6100, address: 'Reem Mall, Abu Dhabi' },
      { id: 'spinneys-abudhabi-hamdan-street', name: 'Spinneys Hamdan Street', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4550, lng: 54.6450, address: 'Hamdan Bin Mohammed Street' },
      { id: 'spinneys-alain-al-jimi', name: 'Spinneys Al Jimi', emirate: 'Abu Dhabi', area: 'Al Ain', lat: 24.2100, lng: 55.7300, address: 'Al Jimi, Al Ain' },
      // Ajman
      { id: 'spinneys-ajman-central', name: 'Spinneys Ajman', emirate: 'Ajman', area: 'Al Rashidiya', lat: 25.3968, lng: 55.4725, address: 'Ajman' },
      // RAK
      { id: 'spinneys-rak-central', name: 'Spinneys RAK', emirate: 'Ras Al Khaimah', area: 'RAK City', lat: 25.7915, lng: 55.9455, address: 'Ras Al Khaimah' },
    ],
  },
  {
    id: 'choithrams',
    name: 'Choithrams',
    slug: 'choithrams',
    logo: '🧺',
    type: 'supermarket',
    branches: [
      // Dubai
      { id: 'choithrams-dubai-bay-square', name: 'Choithrams Bay Square', emirate: 'Dubai', area: 'Business Bay', lat: 25.1850, lng: 55.2600, address: 'Business Bay, Bldg 12' },
      { id: 'choithrams-dubai-layan', name: 'Choithrams Layan', emirate: 'Dubai', area: 'Arabian Ranches', lat: 25.0600, lng: 55.2700, address: 'Layan Community, Dubai' },
      { id: 'choithrams-dubai-jumeirah-islands', name: 'Choithrams Jumeirah Islands', emirate: 'Dubai', area: 'Dubai Marina', lat: 25.0700, lng: 55.1400, address: 'Jumeirah Heights' },
      { id: 'choithrams-dubai-shorooq', name: 'Choithrams Shorooq', emirate: 'Dubai', area: 'Mirdif', lat: 25.2500, lng: 55.3900, address: 'Mirdiff, Dubai' },
      { id: 'choithrams-dubai-emerald-court', name: 'Choithrams Emerald Court', emirate: 'Dubai', area: 'Al Barsha', lat: 25.1124, lng: 55.2007, address: 'Al Barsha 1, Dubai' },
      { id: 'choithrams-dubai-loft-towers', name: 'Choithrams Loft Towers', emirate: 'Dubai', area: 'Downtown Dubai', lat: 25.1900, lng: 55.2700, address: 'Downtown Dubai' },
      { id: 'choithrams-dubai-atria-towers', name: 'Choithrams Atria Towers', emirate: 'Dubai', area: 'Business Bay', lat: 25.1880, lng: 55.2650, address: 'Business Bay, Dubai' },
      { id: 'choithrams-dubai-azure-residence', name: 'Choithrams Azure Residence', emirate: 'Dubai', area: 'Palm Jumeirah', lat: 25.1100, lng: 55.1400, address: 'Palm Jumeirah, Dubai' },
      { id: 'choithrams-dubai-al-rais', name: 'Choithrams Al Rais', emirate: 'Dubai', area: 'Bur Dubai', lat: 25.2500, lng: 55.2900, address: 'Mankhool Road, Al Rais' },
      { id: 'choithrams-dubai-dubai-tower', name: 'Choithrams Dubai Tower', emirate: 'Dubai', area: 'Deira', lat: 25.2600, lng: 55.3050, address: 'Deira, Al Rigga' },
      { id: 'choithrams-dubai-al-karama', name: 'Choithrams Al Karama', emirate: 'Dubai', area: 'Bur Dubai', lat: 25.2580, lng: 55.2950, address: 'New Karama Palace, Dubai' },
      { id: 'choithrams-dubai-dec-marina', name: 'Choithrams DEC Marina', emirate: 'Dubai', area: 'Dubai Marina', lat: 25.0785, lng: 55.1345, address: 'Marina Promenade, Dubai' },
      { id: 'choithrams-dubai-difc', name: 'Choithrams DIFC', emirate: 'Dubai', area: 'DIFC', lat: 25.2118, lng: 55.2792, address: 'Gate 4 Building, DIFC' },
      { id: 'choithrams-dubai-green-community', name: 'Choithrams Green Community', emirate: 'Dubai', area: 'Green Community', lat: 24.9800, lng: 55.0100, address: 'Green Community, DIP' },
      { id: 'choithrams-dubai-safa-park', name: 'Choithrams Safa Park', emirate: 'Dubai', area: 'Al Safa', lat: 25.2285, lng: 55.2505, address: 'Safa Park, Dubai' },
      { id: 'choithrams-dubai-silicon-oasis', name: 'Choithrams Silicon Oasis', emirate: 'Dubai', area: 'Dubai Silicon Oasis', lat: 25.1224, lng: 55.3865, address: 'Silicon Oasis, Dubai' },
      { id: 'choithrams-dubai-the-greens', name: 'Choithrams The Greens', emirate: 'Dubai', area: 'Al Barsha', lat: 25.0950, lng: 55.1700, address: 'The Greens, Dubai' },
      { id: 'choithrams-dubai-umm-suqeim', name: 'Choithrams Umm Suqeim', emirate: 'Dubai', area: 'Umm Suqeim', lat: 25.1315, lng: 55.1861, address: 'Umm Suqeim, Dubai' },
      { id: 'choithrams-dubai-rp-heights', name: 'Choithrams RP Heights', emirate: 'Dubai', area: 'Downtown Dubai', lat: 25.1950, lng: 55.2720, address: 'RP Heights, Downtown' },
      { id: 'choithrams-dubai-sobha-hartland', name: 'Choithrams Sobha Hartland', emirate: 'Dubai', area: 'Dubai South', lat: 25.1600, lng: 55.3200, address: 'Sobha Hartland, Dubai' },
      // Abu Dhabi
      { id: 'choithrams-abudhabi-khalidiya', name: 'Choithrams Khalidiya', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4550, lng: 54.6450, address: 'Khalidiya, Abu Dhabi' },
      { id: 'choithrams-abudhabi-alfalah-v1', name: 'Choithrams Al Falah V 1', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4200, lng: 54.6100, address: 'Al Falah Village, Abu Dhabi' },
      { id: 'choithrams-abudhabi-alfalah-v2a', name: 'Choithrams Al Falah V 2A', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4220, lng: 54.6120, address: 'Al Falah Village, Abu Dhabi' },
      { id: 'choithrams-abudhabi-alfalah-v3', name: 'Choithrams Al Falah V 3', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4240, lng: 54.6140, address: 'Al Falah Village, Abu Dhabi' },
      { id: 'choithrams-abudhabi-alfalah-v4', name: 'Choithrams Al Falah V 4', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4260, lng: 54.6160, address: 'Al Falah Village, Abu Dhabi' },
      { id: 'choithrams-abudhabi-alfalah-v5', name: 'Choithrams Al Falah V 5', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4280, lng: 54.6180, address: 'Al Falah Village, Abu Dhabi' },
      // Al Ain
      { id: 'choithrams-alain-al-madha', name: 'Choithrams Al Madha', emirate: 'Abu Dhabi', area: 'Al Ain', lat: 24.2000, lng: 55.7200, address: 'Al Madha, Al Ain' },
      { id: 'choithrams-alain-al-muwaji', name: 'Choithrams Al Muwaji', emirate: 'Abu Dhabi', area: 'Al Ain', lat: 24.2050, lng: 55.7300, address: 'Al Muwaji, Al Ain' },
      // Sharjah
      { id: 'choithrams-sharjah-marine', name: 'Choithrams Sharjah Marine', emirate: 'Sharjah', area: 'Al Layyah', lat: 25.3545, lng: 55.3595, address: 'Sharjah Marine area' },
      // RAK
      { id: 'choithrams-rak-julphar', name: 'Choithrams Julphar Tower', emirate: 'Ras Al Khaimah', area: 'RAK City', lat: 25.7888, lng: 55.9475, address: 'Julphar Tower, RAK' },
      { id: 'choithrams-rak-mina-al-arab', name: 'Choithrams Mina Al Arab', emirate: 'Ras Al Khaimah', area: 'Mina Al Arab', lat: 25.8000, lng: 55.9300, address: 'Mina Al Arab, RAK' },
    ],
  },

  // ===================== SHARJAH SPECIALTY =====================
  {
    id: 'amber',
    name: 'Amber',
    slug: 'amber',
    logo: '🟡',
    type: 'supermarket',
    branches: [
      { id: 'amber-sharjah-al-khan', name: 'Amber Al Madina Hypermarket', emirate: 'Sharjah', area: 'Al Khan', lat: 25.3512, lng: 55.3582, address: 'Al Khan Street, Al Majaz 3, Sharjah' },
      { id: 'amber-sharjah-abu-shagara', name: 'Amber Centre Hypermarket', emirate: 'Sharjah', area: 'Abu Shagara', lat: 25.3300, lng: 55.3800, address: 'Abu Shagara, near Abushagara Park' },
      { id: 'amber-sharjah-jamal-nasar', name: 'Amber Al Madina Br.1', emirate: 'Sharjah', area: 'Al Majaz', lat: 25.3285, lng: 55.3745, address: 'Jamal Abdul Nasar Street, Sharjah' },
      { id: 'amber-sharjah-king-faisal', name: 'Amber Al Madina Br.2', emirate: 'Sharjah', area: 'Al Qasimia', lat: 25.3361, lng: 55.3888, address: 'HSBC Building, King Faisal Road' },
      { id: 'amber-sharjah-al-qasimia-3', name: 'Amber Al Madina Br.3', emirate: 'Sharjah', area: 'Al Qasimia', lat: 25.3370, lng: 55.3900, address: 'Al Qasimia, near Ummu Hubaiba Masjid' },
      { id: 'amber-sharjah-al-qasimia', name: 'Amber Madinat Al Qasmia', emirate: 'Sharjah', area: 'Al Qasimia', lat: 25.3380, lng: 55.3910, address: 'Opp. Al Nad Park, Al Qasimia' },
      { id: 'amber-sharjah-al-nahda', name: 'Amber Al Nahda 5', emirate: 'Sharjah', area: 'Al Nahda', lat: 25.3100, lng: 55.3700, address: 'Al Nahda 5, Sharjah' },
      { id: 'amber-sharjah-bu-daniq', name: 'Amber Behind Aster Hospital', emirate: 'Sharjah', area: 'Al Bu Daniq', lat: 25.3400, lng: 55.3750, address: 'Bu Daniq, Sharjah' },
      { id: 'amber-sharjah-rolla', name: 'Amber Al Ghuwair', emirate: 'Sharjah', area: 'Rolla', lat: 25.3400, lng: 55.3950, address: 'Al Ghuwair Street, Rolla' },
      { id: 'amber-sharjah-al-qulayaa', name: 'Amber Al Qulayaa', emirate: 'Sharjah', area: 'Al Layyah', lat: 25.3545, lng: 55.3595, address: 'Near Al Qulayaa Nursery, Sharjah' },
    ],
  },
  {
    id: 'talal',
    name: 'Talal',
    slug: 'talal',
    logo: '🟢',
    type: 'supermarket',
    branches: [
      // Sharjah
      { id: 'talal-sharjah-al-majaz', name: 'Talal Al Majaz', emirate: 'Sharjah', area: 'Al Majaz', lat: 25.3285, lng: 55.3745, address: 'Shihab Tower, Al Majaz 1' },
      { id: 'talal-sharjah-industrial-area', name: 'Talal Industrial Area 3', emirate: 'Sharjah', area: 'Industrial Area', lat: 25.3500, lng: 55.4000, address: 'Industrial Area 3, Sharjah' },
      { id: 'talal-sharjah-al-qasimia', name: 'Talal Al Mahatta', emirate: 'Sharjah', area: 'Al Qasimia', lat: 25.3361, lng: 55.3888, address: 'King Abdul Aziz Street, Al Qasimia' },
      { id: 'talal-sharjah-al-taawun', name: 'Talal Market Al Taawun', emirate: 'Sharjah', area: 'Al Taawun', lat: 25.3450, lng: 55.3750, address: 'Al Taawun Tower 5, Al Wahda Street' },
      { id: 'talal-sharjah-al-mowaileh', name: 'Talal Al Mowaileh', emirate: 'Sharjah', area: 'Muwaileh', lat: 25.3100, lng: 55.3500, address: 'Al Mowaileh District, Sharjah' },
      // Dubai
      { id: 'talal-dubai-hor-al-anz', name: 'Talal Hor Al Anz', emirate: 'Dubai', area: 'Deira', lat: 25.2600, lng: 55.3050, address: 'Hor Al Anz, Deira' },
      { id: 'talal-dubai-muhaisnah', name: 'Talal Muhaisnah 4', emirate: 'Dubai', area: 'Mirdif', lat: 25.2500, lng: 55.4000, address: 'Muhaisnah 4, Dubai' },
      { id: 'talal-dubai-al-qusais', name: 'Talal Al Qusais', emirate: 'Dubai', area: 'Al Qusais', lat: 25.2635, lng: 55.3895, address: 'Al Qusais, Dubai' },
      { id: 'talal-dubai-al-murar', name: 'Talal Al Murar', emirate: 'Dubai', area: 'Deira', lat: 25.2580, lng: 55.3000, address: 'Al Murar, Deira' },
      { id: 'talal-dubai-naif', name: 'Talal Naif', emirate: 'Dubai', area: 'Deira', lat: 25.2570, lng: 55.3020, address: 'Naif, Deira' },
      { id: 'talal-dubai-al-hudaiba', name: 'Talal Al Hudaiba', emirate: 'Dubai', area: 'Deira', lat: 25.2650, lng: 55.2900, address: 'Al Mina Road, Dubai' },
      { id: 'talal-dubai-al-quoz', name: 'Talal Al Quoz Industrial', emirate: 'Dubai', area: 'Al Quoz', lat: 25.1200, lng: 55.2300, address: 'Al Quoz Industrial Area 2' },
      { id: 'talal-dubai-jebel-ali', name: 'Talal Jebel Ali', emirate: 'Dubai', area: 'Dubai South', lat: 24.9800, lng: 55.0500, address: 'Jebel Ali Industrial, Dubai' },
      { id: 'talal-dubai-jvc', name: 'Talal Market JVC', emirate: 'Dubai', area: 'Jumeirah Village Circle', lat: 25.0520, lng: 55.2215, address: 'JVC, Dubai' },
      // Other emirates
      { id: 'talal-ajman-central', name: 'Talal Ajman', emirate: 'Ajman', area: 'Ajman City', lat: 25.4055, lng: 55.4742, address: 'Ajman' },
      { id: 'talal-abudhabi-central', name: 'Talal Abu Dhabi', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4539, lng: 54.6512, address: 'Abu Dhabi' },
      { id: 'talal-uaq-central', name: 'Talal UAQ', emirate: 'Umm Al Quwain', area: 'UAQ City', lat: 25.5205, lng: 55.5712, address: 'Umm Al Quwain' },
      { id: 'talal-fujairah-central', name: 'Talal Fujairah', emirate: 'Fujairah', area: 'Fujairah City', lat: 25.1288, lng: 56.3264, address: 'Fujairah' },
    ],
  },

  // ===================== OTHER CHAINS =====================
  {
    id: 'sallora',
    name: 'Sallora',
    slug: 'sallora',
    logo: '🥬',
    type: 'hypermarket',
    branches: [
      { id: 'sallora-dubai-al-twar', name: 'Sallora Al Twar', emirate: 'Dubai', area: 'Al Qusais', lat: 25.2652, lng: 55.3871, address: 'Al Twar, Dubai' },
      { id: 'sallora-sharjah-al-majaz', name: 'Sallora Sharjah', emirate: 'Sharjah', area: 'Al Majaz', lat: 25.3285, lng: 55.3745, address: 'Al Majaz, Sharjah' },
    ],
  },
  {
    id: 'thomsun',
    name: 'Thomsun',
    slug: 'thomsun',
    logo: '🏬',
    type: 'hypermarket',
    branches: [
      { id: 'thomsun-dubai-al-nahda', name: 'Thomsun Dubai', emirate: 'Dubai', area: 'Al Nahda', lat: 25.2954, lng: 55.3578, address: 'Al Nahda, Dubai' },
      { id: 'thomsun-ajman-rashidiya', name: 'Thomsun Ajman', emirate: 'Ajman', area: 'Al Rashidiya', lat: 25.4012, lng: 55.4712, address: 'Al Rashidiya, Ajman' },
    ],
  },
  {
    id: 'westzone',
    name: 'West Zone',
    slug: 'westzone',
    logo: '🏪',
    type: 'supermarket',
    branches: [
      { id: 'westzone-dubai-al-nahda', name: 'West Zone Dubai', emirate: 'Dubai', area: 'Al Nahda', lat: 25.2972, lng: 55.3598, address: 'Al Nahda, Dubai' },
      { id: 'westzone-dubai-deira', name: 'West Zone Deira', emirate: 'Dubai', area: 'Deira', lat: 25.2568, lng: 55.3015, address: 'Al Muteena, Deira' },
      { id: 'westzone-dubai-bur-dubai', name: 'West Zone Bur Dubai', emirate: 'Dubai', area: 'Bur Dubai', lat: 25.2535, lng: 55.2918, address: 'Bur Dubai' },
      { id: 'westzone-sharjah-al-majaz', name: 'West Zone Sharjah', emirate: 'Sharjah', area: 'Al Majaz', lat: 25.3295, lng: 55.3755, address: 'Al Majaz, Sharjah' },
    ],
  },
  {
    id: 'al-mayeda',
    name: 'Al Mayeda',
    slug: 'al-mayeda',
    logo: '🍎',
    type: 'supermarket',
    branches: [
      { id: 'almayeda-dubai-deira', name: 'Al Mayeda Deira', emirate: 'Dubai', area: 'Deira', lat: 25.2582, lng: 55.2998, address: 'Al Muteena, Deira' },
      { id: 'almayeda-dubai-bur-dubai', name: 'Al Mayeda Bur Dubai', emirate: 'Dubai', area: 'Bur Dubai', lat: 25.2542, lng: 55.2932, address: 'Al Fahidi, Bur Dubai' },
      { id: 'almayeda-sharjah-al-nahda', name: 'Al Mayeda Sharjah', emirate: 'Sharjah', area: 'Al Nahda', lat: 25.3152, lng: 55.3782, address: 'Al Nahda, Sharjah' },
      { id: 'almayeda-ajman-central', name: 'Al Mayeda Ajman', emirate: 'Ajman', area: 'Ajman City', lat: 25.4072, lng: 55.4718, address: 'Ajman City' },
    ],
  },
  {
    id: 'emirates-coop',
    name: 'Emirates Co-op',
    slug: 'emirates-coop',
    logo: '🤝',
    type: 'wholesale',
    branches: [
      { id: 'ec-dubai-al-barsha', name: 'Emirates Co-op Dubai', emirate: 'Dubai', area: 'Al Barsha', lat: 25.1108, lng: 55.1995, address: 'Al Barsha, Dubai' },
      { id: 'ec-abudhabi-central', name: 'Emirates Co-op Abu Dhabi', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4539, lng: 54.6512, address: 'Abu Dhabi' },
      { id: 'ec-ajman-central', name: 'Emirates Co-op Ajman', emirate: 'Ajman', area: 'Ajman City', lat: 25.4082, lng: 55.4738, address: 'Ajman' },
      { id: 'ec-sharjah-al-qasimia', name: 'Emirates Co-op Sharjah', emirate: 'Sharjah', area: 'Al Qasimia', lat: 25.3372, lng: 55.3902, address: 'Al Qasimia, Sharjah' },
    ],
  },
  {
    id: 'al-dhafra-coop',
    name: 'Al Dhafra Co-op',
    slug: 'al-dhafra-coop',
    logo: '🤝',
    type: 'wholesale',
    branches: [
      { id: 'adc-abudhabi-central', name: 'Al Dhafra Co-op Abu Dhabi', emirate: 'Abu Dhabi', area: 'Abu Dhabi City', lat: 24.4568, lng: 54.6498, address: 'Abu Dhabi' },
      { id: 'adc-alain-central', name: 'Al Dhafra Co-op Al Ain', emirate: 'Abu Dhabi', area: 'Al Ain', lat: 24.1925, lng: 55.7505, address: 'Al Ain' },
    ],
  },
  {
    id: 'al-raya',
    name: 'Al Raya Supermarket',
    slug: 'al-raya',
    logo: '🛒',
    type: 'supermarket',
    branches: [
      { id: 'alraya-dubai-deira', name: 'Al Raya Dubai', emirate: 'Dubai', area: 'Deira', lat: 25.2595, lng: 55.2965, address: 'Deira, Dubai' },
      { id: 'alraya-sharjah-al-majaz', name: 'Al Raya Sharjah', emirate: 'Sharjah', area: 'Al Majaz', lat: 25.3308, lng: 55.3738, address: 'Al Majaz, Sharjah' },
      { id: 'alraya-ajman-central', name: 'Al Raya Ajman', emirate: 'Ajman', area: 'Ajman City', lat: 25.4045, lng: 55.4708, address: 'Ajman City' },
    ],
  },
  {
    id: 'viva',
    name: 'Viva Supermarket',
    slug: 'viva',
    logo: '🛒',
    type: 'supermarket',
    branches: [
      { id: 'viva-dubai-international-city', name: 'Viva Dubai', emirate: 'Dubai', area: 'International City', lat: 25.1548, lng: 55.4055, address: 'International City, Dubai' },
      { id: 'viva-sharjah-al-khan', name: 'Viva Sharjah', emirate: 'Sharjah', area: 'Al Khan', lat: 25.3512, lng: 55.3582, address: 'Al Khan, Sharjah' },
      { id: 'viva-ajman-nuaimiya', name: 'Viva Ajman', emirate: 'Ajman', area: 'Al Nuaimiya', lat: 25.4035, lng: 55.4658, address: 'Al Nuaimiya, Ajman' },
    ],
  },
  {
    id: 'baqala',
    name: 'Baqala (Various)',
    slug: 'baqala',
    logo: '🥬',
    type: 'grocery',
    branches: [
      { id: 'baqala-dubai-satwa', name: 'Baqala Al Satwa', emirate: 'Dubai', area: 'Al Satwa', lat: 25.2205, lng: 55.2632, address: 'Al Satwa, Dubai' },
      { id: 'baqala-dubai-deira', name: 'Baqala Deira', emirate: 'Dubai', area: 'Deira', lat: 25.2588, lng: 55.2985, address: 'Al Riqqa, Deira' },
      { id: 'baqala-dubai-bur-dubai', name: 'Baqala Bur Dubai', emirate: 'Dubai', area: 'Bur Dubai', lat: 25.2518, lng: 55.2902, address: 'Al Karama, Bur Dubai' },
      { id: 'baqala-dubai-jumeirah', name: 'Baqala Jumeirah', emirate: 'Dubai', area: 'Al Wasl', lat: 25.2365, lng: 55.2498, address: 'Al Wasl Road' },
      { id: 'baqala-sharjah-al-nahda', name: 'Baqala Sharjah', emirate: 'Sharjah', area: 'Al Nahda', lat: 25.3142, lng: 55.3795, address: 'Al Nahda, Sharjah' },
      { id: 'baqala-ajman-central', name: 'Baqala Ajman', emirate: 'Ajman', area: 'Ajman City', lat: 25.4058, lng: 55.4732, address: 'Ajman City' },
    ],
  },
];

export function getBranchesByEmirate(brand: Brand, emirate: string): Branch[] {
  return brand.branches.filter((b) => b.emirate === emirate);
}

export function getAllAreasForEmirate(emirate: string): string[] {
  const areas = new Set<string>();
  brands.forEach((brand) => {
    brand.branches
      .filter((b) => b.emirate === emirate)
      .forEach((b) => areas.add(b.area));
  });
  return Array.from(areas).sort();
}

export function getBrandsByEmirate(emirate: string): Brand[] {
  return brands.filter((b) =>
    b.branches.some((branch) => branch.emirate === emirate)
  );
}

export function calculateDistance(
  lat1: number, lng1: number,
  lat2: number, lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export interface NearbyResult {
  brand: Brand;
  branch: Branch;
  distance: number;
}

export function findNearbyBranches(
  lat: number,
  lng: number,
  radiusKm: number = 10
): NearbyResult[] {
  const results: NearbyResult[] = [];

  brands.forEach((brand) => {
    brand.branches.forEach((branch) => {
      const distance = calculateDistance(lat, lng, branch.lat, branch.lng);
      if (distance <= radiusKm) {
        results.push({ brand, branch, distance: Math.round(distance * 10) / 10 });
      }
    });
  });

  return results.sort((a, b) => a.distance - b.distance);
}

export const popularAreas: { name: string; lat: number; lng: number; emirate: string }[] = [
  { name: 'Sharjah Clock Tower', lat: 25.3463, lng: 55.3862, emirate: 'Sharjah' },
  { name: 'Dubai Marina', lat: 25.0785, lng: 55.1345, emirate: 'Dubai' },
  { name: 'Downtown Dubai', lat: 25.1972, lng: 55.2744, emirate: 'Dubai' },
  { name: 'Deira', lat: 25.2631, lng: 55.2972, emirate: 'Dubai' },
  { name: 'Bur Dubai', lat: 25.2542, lng: 55.2932, emirate: 'Dubai' },
  { name: 'Al Nahda Dubai', lat: 25.2987, lng: 55.3612, emirate: 'Dubai' },
  { name: 'JBR', lat: 25.0822, lng: 55.1378, emirate: 'Dubai' },
  { name: 'Dubai Silicon Oasis', lat: 25.1224, lng: 55.3865, emirate: 'Dubai' },
  { name: 'Al Barsha', lat: 25.1124, lng: 55.2007, emirate: 'Dubai' },
  { name: 'Mirdif', lat: 25.2487, lng: 55.3864, emirate: 'Dubai' },
  { name: 'Abu Dhabi City Centre', lat: 24.4539, lng: 54.6512, emirate: 'Abu Dhabi' },
  { name: 'Al Ain Centre', lat: 24.1893, lng: 55.7432, emirate: 'Abu Dhabi' },
  { name: 'Khalifa City', lat: 24.4148, lng: 54.6252, emirate: 'Abu Dhabi' },
  { name: 'Yas Island', lat: 24.4863, lng: 54.6028, emirate: 'Abu Dhabi' },
  { name: 'Sharjah Al Nahda', lat: 25.3214, lng: 55.3832, emirate: 'Sharjah' },
  { name: 'Sharjah Al Majaz', lat: 25.3285, lng: 55.3745, emirate: 'Sharjah' },
  { name: 'Ajman City Centre', lat: 25.4055, lng: 55.4742, emirate: 'Ajman' },
  { name: 'RAK City Centre', lat: 25.7871, lng: 55.9432, emirate: 'Ras Al Khaimah' },
  { name: 'Fujairah City', lat: 25.1288, lng: 56.3264, emirate: 'Fujairah' },
  { name: 'UAQ City Centre', lat: 25.5205, lng: 55.5712, emirate: 'Umm Al Quwain' },
];
