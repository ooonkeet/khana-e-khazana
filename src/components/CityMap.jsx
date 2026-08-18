import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

export const CITY_CONFIG = {
  Mumbai: {
    center: [19.0760, 72.8777],
    zoom: 11,
    landmarks: [
      { name: 'Gateway of India', lat: 18.9220, lng: 72.8347, icon: '\ud83c\udfdb\ufe0f' },
      { name: 'Bandra Fort', lat: 19.0413, lng: 72.8193, icon: '\ud83c\udff0' },
      { name: 'Juhu Beach', lat: 19.0988, lng: 72.8264, icon: '\ud83c\udfd6\ufe0f' },
      { name: 'Powai Lake', lat: 19.1245, lng: 72.9056, icon: '\ud83c\udf0a' },
      { name: 'BKC Financial Center', lat: 19.0657, lng: 72.8686, icon: '\ud83c\udfe2' },
      { name: 'CSMT Heritage Station', lat: 18.9400, lng: 72.8354, icon: '\ud83d\ude82' }
    ]
  },
  Kolkata: {
    center: [22.5726, 88.3639],
    zoom: 11,
    landmarks: [
      { name: 'Victoria Memorial', lat: 22.5448, lng: 88.3426, icon: '\ud83c\udfdb\ufe0f' },
      { name: 'Park Street Food Hub', lat: 22.5534, lng: 88.3524, icon: '\ud83c\udf77' },
      { name: 'Howrah Bridge', lat: 22.5851, lng: 88.3468, icon: '\ud83c\udf49' },
      { name: 'Eco Park New Town', lat: 22.6030, lng: 88.4682, icon: '\ud83c\udf33' },
      { name: 'Princep Ghat Promenade', lat: 22.5562, lng: 88.3347, icon: '\u26f5' },
      { name: 'Kalighat Temple', lat: 22.5201, lng: 88.3458, icon: '\ud83d\uded5' },
      { name: 'Salt Lake Sector V IT Hub', lat: 22.5714, lng: 88.4350, icon: '\ud83c\udfe2' }
    ]
  },
  Delhi: {
    center: [28.6129, 77.2295],
    zoom: 11,
    landmarks: [
      { name: 'India Gate', lat: 28.6129, lng: 77.2295, icon: '\ud83c\udfdb\ufe0f' },
      { name: 'Connaught Place', lat: 28.6315, lng: 77.2167, icon: '\ud83c\udf77' },
      { name: 'Qutub Minar', lat: 28.5245, lng: 77.1855, icon: '\ud83d\uddfc' },
      { name: 'Red Fort', lat: 28.6562, lng: 77.2410, icon: '\ud83c\udff0' },
      { name: 'Hauz Khas Village', lat: 28.5494, lng: 77.1960, icon: '\ud83c\udf3f' },
      { name: 'Lotus Temple', lat: 28.5535, lng: 77.2588, icon: '\ud83e\udeb7' },
      { name: 'Cyber Hub Gurugram', lat: 28.4950, lng: 77.0880, icon: '\ud83c\udfe2' }
    ]
  },
  Chennai: {
    center: [13.0827, 80.2707],
    zoom: 11,
    landmarks: [
      { name: 'Marina Beach', lat: 13.0500, lng: 80.2824, icon: '🏖️' },
      { name: 'Kapaleeshwarar Temple', lat: 13.0336, lng: 80.2698, icon: '🛕' },
      { name: 'T. Nagar Shopping Hub', lat: 13.0418, lng: 80.2341, icon: '🛍️' },
      { name: 'Nungambakkam Dining', lat: 13.0604, lng: 80.2407, icon: '🍷' },
      { name: 'Besant Nagar Beach', lat: 13.0002, lng: 80.2667, icon: '🌊' },
      { name: 'IIT Madras Guindy', lat: 13.0105, lng: 80.2337, icon: '🌳' },
      { name: 'Fort St George', lat: 13.0801, lng: 80.2876, icon: '🏰' }
    ]
  },
  Indore: {
    center: [22.7196, 75.8577],
    zoom: 12,
    landmarks: [
      { name: 'Rajwada Palace', lat: 22.7196, lng: 75.8577, icon: '🏰' },
      { name: 'Sarafa Bazaar Night Food', lat: 22.7180, lng: 75.8565, icon: '🍷' },
      { name: 'Chappan Dukan', lat: 22.7270, lng: 75.8868, icon: '🥪' },
      { name: 'Vijay Nagar Hub', lat: 22.7550, lng: 75.8950, icon: '🏢' },
      { name: 'Lal Bagh Palace', lat: 22.7062, lng: 75.8650, icon: '🏡' },
      { name: 'DAVV University', lat: 22.7640, lng: 75.8871, icon: '🎓' },
      { name: 'Bada Ganpati Temple', lat: 22.7181, lng: 75.8568, icon: '🛕' }
    ]
  },
  Hyderabad: {
    center: [17.4401, 78.3489],
    zoom: 12,
    landmarks: [
      { name: 'Charminar Heritage', lat: 17.3616, lng: 78.4747, icon: '🕌' },
      { name: 'HITEC City Cyber Towers', lat: 17.4435, lng: 78.3772, icon: '🏢' },
      { name: 'Gachibowli Tech Hub', lat: 17.4401, lng: 78.3489, icon: '💼' },
      { name: 'Jubilee Hills Fine Dining', lat: 17.4319, lng: 78.4071, icon: '🍷' },
      { name: 'Banjara Hills Lounges', lat: 17.4156, lng: 78.4347, icon: '🍸' },
      { name: 'Hussain Sagar & Tank Bund', lat: 17.4239, lng: 78.4738, icon: '⛵' },
      { name: 'Golconda Fort', lat: 17.3833, lng: 78.4011, icon: '🏰' }
    ]
  },
  Ahmedabad: {
    center: [23.0225, 72.5714],
    zoom: 12,
    landmarks: [
      { name: 'Sabarmati Ashram', lat: 23.0603, lng: 72.5808, icon: '🏰' },
      { name: 'Sabarmati Riverfront', lat: 23.0275, lng: 72.5725, icon: '🌊' },
      { name: 'Manek Chowk Night Food', lat: 23.0238, lng: 72.5898, icon: '🍷' },
      { name: 'Narendra Modi Stadium Motera', lat: 23.0917, lng: 72.5975, icon: '🏟️' },
      { name: 'Kankaria Lake Promenade', lat: 23.0060, lng: 72.6010, icon: '🌿' },
      { name: 'Law Garden Khau Gali', lat: 23.0230, lng: 72.5570, icon: '🛍️' },
      { name: 'SG Highway & SBR District', lat: 23.0400, lng: 72.4950, icon: '🏢' }
    ]
  },
  Bangalore: {
    center: [12.9716, 77.5946],
    zoom: 12,
    landmarks: [
      { name: 'Lalbagh Botanical Garden', lat: 12.9507, lng: 77.5848, icon: '🌳' },
      { name: 'Bangalore Palace', lat: 12.9988, lng: 77.5921, icon: '🏰' },
      { name: 'Church Street & MG Road', lat: 12.9750, lng: 77.6070, icon: '🍷' },
      { name: 'UB City Luxury Hub', lat: 12.9719, lng: 77.5958, icon: '🏢' },
      { name: 'VV Puram Food Street', lat: 12.9520, lng: 77.5770, icon: '🍲' },
      { name: 'Koramangala Tech Hub', lat: 12.9352, lng: 77.6245, icon: '☕' },
      { name: 'Whitefield Brewery District', lat: 12.9698, lng: 77.7500, icon: '💻' }
    ]
  },
  Pune: {
    center: [18.5204, 73.8567],
    zoom: 12,
    landmarks: [
      { name: 'Shaniwar Wada Palace', lat: 18.5196, lng: 73.8553, icon: '🏰' },
      { name: 'Koregaon Park Bistro Hub', lat: 18.5362, lng: 73.8940, icon: '☕' },
      { name: 'FC Road Student Food Street', lat: 18.5220, lng: 73.8420, icon: '🛍️' },
      { name: 'Balewadi High Street', lat: 18.5680, lng: 73.7740, icon: '🏢' },
      { name: 'Dagdusheth Ganpati Temple', lat: 18.5164, lng: 73.8560, icon: '🛕' },
      { name: 'Hinjewadi Tech Corridor', lat: 18.5912, lng: 73.7389, icon: '💼' },
      { name: 'Camp MG Road Bakery Hub', lat: 18.5150, lng: 73.8770, icon: '🥪' }
    ]
  },
  Bhubaneswar: {
    center: [20.2961, 85.8245],
    zoom: 12,
    landmarks: [
      { name: 'Lingaraj Temple Heritage', lat: 20.2382, lng: 85.8337, icon: '🛕' },
      { name: 'Khandagiri Caves', lat: 20.2604, lng: 85.7865, icon: '🏔️' },
      { name: 'Patia IT & KIIT Hub', lat: 20.3534, lng: 85.8189, icon: '🏢' },
      { name: 'Saheed Nagar Janpath District', lat: 20.2880, lng: 85.8400, icon: '🛍️' },
      { name: 'Nandankanan Lake Corridor', lat: 20.3950, lng: 85.8250, icon: '🌊' },
      { name: 'Master Canteen Food Plaza', lat: 20.2660, lng: 85.8390, icon: '🚉' },
      { name: 'Jayadev Vihar Park', lat: 20.3060, lng: 85.8280, icon: '🌳' }
    ]
  },
  Goa: {
    center: [15.4989, 73.8278],
    zoom: 11,
    landmarks: [
      { name: 'Baga Beach & Tito Lane', lat: 15.5553, lng: 73.7517, icon: '🏖️' },
      { name: 'Aguada Fort & Lighthouse', lat: 15.4920, lng: 73.7737, icon: '🏰' },
      { name: 'Fontainhas Latin Quarter', lat: 15.4975, lng: 73.8320, icon: '🏘️' },
      { name: 'Basilica of Bom Jesus', lat: 15.5009, lng: 73.9116, icon: '⛪' },
      { name: 'Assagao Boutique Hub', lat: 15.5900, lng: 73.7750, icon: '🍷' },
      { name: 'Palolem Beach South Goa', lat: 15.2800, lng: 73.9800, icon: '🏖️' },
      { name: 'Panaji Riverfront Casino Promenade', lat: 15.4989, lng: 73.8278, icon: '⛵' }
    ]
  },
  Jaipur: {
    center: [26.9124, 75.7873],
    zoom: 12,
    landmarks: [
      { name: 'Hawa Mahal Palace of Winds', lat: 26.9239, lng: 75.8267, icon: '🏰' },
      { name: 'Amer Fort Heritage', lat: 26.9855, lng: 75.8513, icon: '🏰' },
      { name: 'C-Scheme Fine Dining', lat: 26.9100, lng: 75.7950, icon: '🍷' },
      { name: 'Johari Bazaar Street Food Market', lat: 26.9200, lng: 75.8250, icon: '🛍️' },
      { name: 'Govind Dev Ji Temple', lat: 26.9280, lng: 75.8240, icon: '🛕' },
      { name: 'World Trade Park JLN Marg', lat: 26.8530, lng: 75.8050, icon: '🏢' },
      { name: 'MI Road Rawat Kachori Hub', lat: 26.9180, lng: 75.8100, icon: '☕' }
    ]
  },
  Kochi: {
    center: [9.9312, 76.2673],
    zoom: 12,
    landmarks: [
      { name: 'Fort Kochi Chinese Fishing Nets', lat: 9.9660, lng: 76.2430, icon: '⛵' },
      { name: 'Mattancherry Dutch Palace', lat: 9.9575, lng: 76.2595, icon: '🏰' },
      { name: 'Lulu Mall Edapally', lat: 10.0270, lng: 76.3080, icon: '🛍️' },
      { name: 'Marine Drive Promenade', lat: 9.9780, lng: 76.2760, icon: '🌊' },
      { name: 'InfoPark IT Corridor', lat: 10.0100, lng: 76.3600, icon: '🏢' },
      { name: 'Panampilly Nagar Trendy Cafes', lat: 9.9620, lng: 76.2950, icon: '☕' },
      { name: 'Willingdon Island Port', lat: 9.9400, lng: 76.2650, icon: '⛵' }
    ]
  },
  Vadodara: {
    center: [22.3072, 73.1812],
    zoom: 12,
    landmarks: [
      { name: 'Laxmi Vilas Palace', lat: 22.2934, lng: 73.1917, icon: '🏰' },
      { name: 'Sayaji Baug Promenade', lat: 22.3120, lng: 73.1850, icon: '🌳' },
      { name: 'Alkapuri Fine Dining Hub', lat: 22.3100, lng: 73.1680, icon: '🍷' },
      { name: 'MS University Campus Area', lat: 22.3160, lng: 73.1820, icon: '🎓' },
      { name: 'Mandvi Heritage Bazaar', lat: 22.3000, lng: 73.2050, icon: '🛍️' },
      { name: 'Old Padra Road Cafe Street', lat: 22.2980, lng: 73.1580, icon: '☕' },
      { name: 'Sursagar Lake Promenade', lat: 22.3020, lng: 73.1950, icon: '🌊' }
    ]
  },
  Trichy: {
    center: [10.7905, 78.7047],
    zoom: 12,
    landmarks: [
      { name: 'Rockfort Uchchi Pillayar Temple', lat: 10.8270, lng: 78.6970, icon: '🛕' },
      { name: 'Srirangam Ranganathaswamy Temple', lat: 10.8620, lng: 78.6900, icon: '🛕' },
      { name: 'Thillai Nagar Dining Hub', lat: 10.8200, lng: 78.6820, icon: '🍷' },
      { name: 'Cantonment Central Junction', lat: 10.7930, lng: 78.6850, icon: '🚉' },
      { name: 'Teppakulam Heritage Tank', lat: 10.8250, lng: 78.6950, icon: '🌊' },
      { name: 'KK Nagar Airport Corridor', lat: 10.7700, lng: 78.7100, icon: '✈️' },
      { name: 'Kallanai Grand Anicut', lat: 10.8300, lng: 78.8200, icon: '🌳' }
    ]
  },
  Kanpur: {
    center: [26.4499, 80.3319],
    zoom: 12,
    landmarks: [
      { name: 'Allen Forest Zoo & Lake', lat: 26.4950, lng: 80.3150, icon: '🌳' },
      { name: 'Swaroop Nagar Dining Hub', lat: 26.4780, lng: 80.3100, icon: '🛍️' },
      { name: 'Mall Road Promenade', lat: 26.4650, lng: 80.3500, icon: '☕' },
      { name: 'IIT Kanpur Tech Campus', lat: 26.5120, lng: 80.2330, icon: '🎓' },
      { name: 'Arya Nagar Food Street', lat: 26.4720, lng: 80.3200, icon: '🍷' },
      { name: 'Bhitargaon & Ganga Barrage', lat: 26.5100, lng: 80.3000, icon: '🏰' },
      { name: 'Kanpur Central Junction', lat: 26.4530, lng: 80.3510, icon: '🚉' }
    ]
  },
  Lucknow: {
    center: [26.8467, 80.9462],
    zoom: 12,
    landmarks: [
      { name: 'Bada Imambara Heritage', lat: 26.8690, lng: 80.9130, icon: '🏰' },
      { name: 'Hazratganj Ganjing Promenade', lat: 26.8500, lng: 80.9450, icon: '🍷' },
      { name: 'Chowk Tunday Kababi Hub', lat: 26.8670, lng: 80.9080, icon: '🍢' },
      { name: 'Gomti Nagar Summit Building', lat: 26.8550, lng: 80.9950, icon: '🏢' },
      { name: 'Aminabad Kebabs & Chaat', lat: 26.8480, lng: 80.9220, icon: '🛍️' },
      { name: 'Kapoorthala Aliganj Street', lat: 26.8850, lng: 80.9480, icon: '☕' },
      { name: 'Janeshwar Mishra Park', lat: 26.8350, lng: 80.9900, icon: '🌳' }
    ]
  },
  Benaras: {
    center: [25.3176, 82.9739],
    zoom: 12,
    landmarks: [
      { name: 'Kashi Vishwanath Corridor', lat: 25.3109, lng: 83.0107, icon: '🛕' },
      { name: 'Dashashwamedh Ganga Aarti', lat: 25.3065, lng: 83.0102, icon: '⛵' },
      { name: 'Assi Ghat Subah-e-Banaras', lat: 25.2890, lng: 83.0065, icon: '☕' },
      { name: 'BHU University Campus Gate', lat: 25.2678, lng: 82.9913, icon: '🎓' },
      { name: 'Godowlia Food & Paan Gali', lat: 25.3120, lng: 83.0060, icon: '🛍️' },
      { name: 'Sarnath Buddhist Site', lat: 25.3811, lng: 83.0214, icon: '🏰' },
      { name: 'Cantonment Nadesar Hub', lat: 25.3350, lng: 82.9850, icon: '🍷' }
    ]
  },
  Shimla: {
    center: [31.1048, 77.1734],
    zoom: 12,
    landmarks: [
      { name: 'Mall Road Promenade', lat: 31.1048, lng: 77.1734, icon: '🌲' },
      { name: 'Jakhu Temple', lat: 31.1010, lng: 77.1820, icon: '🛕' },
      { name: 'Ridge Square', lat: 31.1055, lng: 77.1750, icon: '🏰' },
      { name: 'Kufri Hill Resort', lat: 31.0980, lng: 77.2670, icon: '🏔️' }
    ]
  },
  Manali: {
    center: [32.2432, 77.1892],
    zoom: 12,
    landmarks: [
      { name: 'Old Manali Cafe Strip', lat: 32.2510, lng: 77.1770, icon: '☕' },
      { name: 'Hadimba Temple', lat: 32.2480, lng: 77.1810, icon: '🛕' },
      { name: 'Solang Valley', lat: 32.3160, lng: 77.1570, icon: '⛷️' },
      { name: 'Vashisht Hot Springs', lat: 32.2600, lng: 77.1880, icon: '♨️' }
    ]
  },
  Darjeeling: {
    center: [27.0410, 88.2663],
    zoom: 12,
    landmarks: [
      { name: 'Chowrasta Mall Square', lat: 27.0430, lng: 88.2660, icon: '🛍️' },
      { name: 'Ghoom Monastery', lat: 27.0100, lng: 88.2370, icon: '🛕' },
      { name: 'Happy Valley Tea Estate', lat: 27.0500, lng: 88.2650, icon: '🍃' },
      { name: 'Toy Train Station', lat: 27.0370, lng: 88.2630, icon: '🚂' }
    ]
  },
  Dehradun: {
    center: [30.3165, 78.0322],
    zoom: 12,
    landmarks: [
      { name: 'Rajpur Road Food Street', lat: 30.3450, lng: 78.0650, icon: '🍷' },
      { name: 'Mussoorie Mall Road', lat: 30.4598, lng: 78.0644, icon: '⛰️' },
      { name: 'Landour Bakehouse', lat: 30.4560, lng: 78.0820, icon: '🥐' },
      { name: 'FRI Campus', lat: 30.3410, lng: 77.9980, icon: '🌳' }
    ]
  },
  Udaipur: {
    center: [24.5854, 73.7125],
    zoom: 12,
    landmarks: [
      { name: 'Lake Pichola Lakefront', lat: 24.5760, lng: 73.6830, icon: '⛵' },
      { name: 'City Palace Heritage', lat: 24.5764, lng: 73.6835, icon: '🏰' },
      { name: 'Fatehsagar Chaupati', lat: 24.6000, lng: 73.6730, icon: '🌊' },
      { name: 'Saheliyon Ki Bari', lat: 24.6030, lng: 73.6850, icon: '🌺' }
    ]
  },
  Jodhpur: {
    center: [26.2389, 73.0243],
    zoom: 12,
    landmarks: [
      { name: 'Mehrangarh Fort View', lat: 26.2980, lng: 73.0180, icon: '🏰' },
      { name: 'Clock Tower Market', lat: 26.2950, lng: 73.0240, icon: '🛍️' },
      { name: 'Sardarpura Food Street', lat: 26.2750, lng: 73.0100, icon: '☕' },
      { name: 'Umaid Bhawan Area', lat: 26.2810, lng: 73.0470, icon: '👑' }
    ]
  },
  Amritsar: {
    center: [31.6340, 74.8723],
    zoom: 12,
    landmarks: [
      { name: 'Golden Temple Heritage Street', lat: 31.6200, lng: 74.8760, icon: '🛕' },
      { name: 'Jallianwala Bagh', lat: 31.6205, lng: 74.8800, icon: '🌳' },
      { name: 'Lawrence Road Food Hub', lat: 31.6420, lng: 74.8770, icon: '🍲' },
      { name: 'Wagah Border Corridor', lat: 31.6040, lng: 74.5740, icon: '🇮🇳' }
    ]
  },
  Agra: {
    center: [27.1767, 78.0081],
    zoom: 12,
    landmarks: [
      { name: 'Taj Mahal Promenade', lat: 27.1751, lng: 78.0421, icon: '🕌' },
      { name: 'Agra Fort Heritage', lat: 27.1795, lng: 78.0211, icon: '🏰' },
      { name: 'Sadar Bazaar Food Market', lat: 27.1580, lng: 78.0100, icon: '🛍️' },
      { name: 'Mehtab Bagh View', lat: 27.1790, lng: 78.0440, icon: '🌿' }
    ]
  },
  Mangalore: {
    center: [12.9141, 74.8560],
    zoom: 12,
    landmarks: [
      { name: 'Panambur Beach Promenade', lat: 12.9520, lng: 74.8050, icon: '🏖️' },
      { name: 'Balmatta Food Street', lat: 12.8710, lng: 74.8460, icon: '🐟' },
      { name: 'Kudroli Temple', lat: 12.8850, lng: 74.8350, icon: '🛕' },
      { name: 'St Aloysius Chapel', lat: 12.8730, lng: 74.8440, icon: '⛪' }
    ]
  },
  Puducherry: {
    center: [11.9416, 79.8083],
    zoom: 12,
    landmarks: [
      { name: 'Rock Beach Promenade', lat: 11.9340, lng: 79.8340, icon: '🌊' },
      { name: 'White Town French Quarter', lat: 11.9340, lng: 79.8320, icon: '🇫🇷' },
      { name: 'Auroville Globe Park', lat: 12.0070, lng: 79.8110, icon: '☮️' },
      { name: 'Heritage Town Mission St', lat: 11.9380, lng: 79.8280, icon: '🛍️' }
    ]
  },
  Visakhapatnam: {
    center: [17.6868, 83.2185],
    zoom: 12,
    landmarks: [
      { name: 'RK Beach Promenade', lat: 17.7100, lng: 83.3180, icon: '🌊' },
      { name: 'Submarine Museum', lat: 17.7140, lng: 83.3230, icon: '⚓' },
      { name: 'Rushikonda Beach', lat: 17.7820, lng: 83.3850, icon: '🏖️' },
      { name: 'Kailasagiri Hill View', lat: 17.7480, lng: 83.3420, icon: '⛰️' }
    ]
  },
  Madurai: {
    center: [9.9252, 78.1198],
    zoom: 12,
    landmarks: [
      { name: 'Meenakshi Amman Temple', lat: 9.9190, lng: 78.1190, icon: '🛕' },
      { name: 'Thirumalai Palace', lat: 9.9150, lng: 78.1240, icon: '🏰' },
      { name: 'Simmakkal Food Street', lat: 9.9280, lng: 78.1220, icon: '🍲' },
      { name: 'Vandiyur Teppakulam', lat: 9.9140, lng: 78.1500, icon: '🌊' }
    ]
  },
  Surat: {
    center: [21.1702, 72.8311],
    zoom: 12,
    landmarks: [
      { name: 'Ghod Dod Road Food Street', lat: 21.1750, lng: 72.8050, icon: '🛍️' },
      { name: 'Dumas Beach Promenade', lat: 21.0800, lng: 72.7000, icon: '🏖️' },
      { name: 'Surat Castle', lat: 21.1980, lng: 72.8150, icon: '🏰' },
      { name: 'Tapi Riverfront', lat: 21.2000, lng: 72.8250, icon: '🌊' }
    ]
  },
  Nagpur: {
    center: [21.1458, 79.0882],
    zoom: 12,
    landmarks: [
      { name: 'Deekshabhoomi Monument', lat: 21.1280, lng: 79.0660, icon: '🛕' },
      { name: 'Futala Lake Promenade', lat: 21.1550, lng: 79.0480, icon: '🌊' },
      { name: 'Sitabuldi Market', lat: 21.1460, lng: 79.0820, icon: '🛍️' },
      { name: 'Dharampeth Food Hub', lat: 21.1420, lng: 79.0650, icon: '☕' }
    ]
  },
  Chandigarh: {
    center: [30.7333, 76.7794],
    zoom: 12,
    landmarks: [
      { name: 'Rock Garden', lat: 30.7525, lng: 76.8000, icon: '🗿' },
      { name: 'Sukhna Lake Promenade', lat: 30.7420, lng: 76.8180, icon: '⛵' },
      { name: 'Sector 17 Plaza', lat: 30.7390, lng: 76.7820, icon: '🏢' },
      { name: 'Sector 26 Brewery District', lat: 30.7300, lng: 76.8020, icon: '🍺' }
    ]
  },
  Guwahati: {
    center: [26.1445, 91.7362],
    zoom: 12,
    landmarks: [
      { name: 'Kamakhya Temple Heritage', lat: 26.1660, lng: 91.7050, icon: '🛕' },
      { name: 'Brahmaputra Riverfront', lat: 26.1880, lng: 91.7420, icon: '🌊' },
      { name: 'GS Road Food Hub', lat: 26.1550, lng: 91.7750, icon: '🛍️' },
      { name: 'Dighalipukhuri Lake', lat: 26.1850, lng: 91.7520, icon: '🌳' }
    ]
  },
  Patna: {
    center: [25.5941, 85.1376],
    zoom: 12,
    landmarks: [
      { name: 'Golghar Monument', lat: 25.6180, lng: 85.1410, icon: '🏰' },
      { name: 'Mahavir Temple', lat: 25.6020, lng: 85.1370, icon: '🛕' },
      { name: 'Buddha Smriti Park', lat: 25.6050, lng: 85.1350, icon: '🌳' },
      { name: 'Ganga Path Marine Drive', lat: 25.6250, lng: 85.1200, icon: '🌊' }
    ]
  },
  Nashik: {
    center: [20.0059, 73.7898],
    zoom: 12,
    landmarks: [
      { name: 'Sula Vineyards Estate', lat: 19.9800, lng: 73.7200, icon: '🍷' },
      { name: 'Panchavati Ramkund', lat: 20.0090, lng: 73.7920, icon: '🛕' },
      { name: 'Pandavleni Caves', lat: 19.9480, lng: 73.7550, icon: '⛰️' },
      { name: 'College Road Food Hub', lat: 20.0080, lng: 73.7620, icon: '☕' }
    ]
  },
  Coimbatore: {
    center: [11.0168, 76.9558],
    zoom: 12,
    landmarks: [
      { name: 'Adiyogi Shiva Statue', lat: 10.9720, lng: 76.7400, icon: '🛕' },
      { name: 'Race Course Promenade', lat: 11.0000, lng: 76.9750, icon: '🏃' },
      { name: 'RS Puram Food Street', lat: 11.0080, lng: 76.9480, icon: '☕' },
      { name: 'VOC Park', lat: 11.0050, lng: 76.9700, icon: '🌳' }
    ]
  },
  Srinagar: {
    center: [34.0837, 74.7973],
    zoom: 12,
    landmarks: [
      { name: 'Dal Lake Houseboat Promenade', lat: 34.0880, lng: 74.8450, icon: '⛵' },
      { name: 'Shalimar & Nishat Gardens', lat: 34.1200, lng: 74.8800, icon: '🌺' },
      { name: 'Shankaracharya Temple', lat: 34.0750, lng: 74.8350, icon: '🛕' },
      { name: 'Lal Chowk', lat: 34.0720, lng: 74.8080, icon: '🛍️' }
    ]
  },
  Rishikesh: {
    center: [30.0869, 78.2676],
    zoom: 12,
    landmarks: [
      { name: 'Laxman Jhula Bridge', lat: 30.1250, lng: 78.3200, icon: '🌉' },
      { name: 'Ram Jhula Promenade', lat: 30.1180, lng: 78.3150, icon: '🌉' },
      { name: 'Triveni Ghat Aarti', lat: 30.0869, lng: 78.2676, icon: '🛕' },
      { name: 'Beatles Ashram', lat: 30.1120, lng: 78.3120, icon: '🎸' }
    ]
  },
  Dharamshala: {
    center: [32.2190, 76.3234],
    zoom: 12,
    landmarks: [
      { name: 'Dalai Lama Temple Complex', lat: 32.2426, lng: 76.3213, icon: '🛕' },
      { name: 'Bhagsunag Waterfall', lat: 32.2470, lng: 76.3320, icon: '🌊' },
      { name: 'McLeodGanj Main Square', lat: 32.2420, lng: 76.3210, icon: '🛍️' },
      { name: 'HPCA Cricket Stadium', lat: 32.1980, lng: 76.3250, icon: '🏏' }
    ]
  },
  Leh: {
    center: [34.1526, 77.5771],
    zoom: 12,
    landmarks: [
      { name: 'Leh Palace', lat: 34.1550, lng: 77.5780, icon: '🏰' },
      { name: 'Shanti Stupa', lat: 34.1650, lng: 77.5740, icon: '🛕' },
      { name: 'Main Bazaar Promenade', lat: 34.1526, lng: 77.5771, icon: '🛍️' },
      { name: 'Hall of Fame', lat: 34.1350, lng: 77.5450, icon: '🏛️' }
    ]
  },
  Gangtok: {
    center: [27.3389, 88.6065],
    zoom: 12,
    landmarks: [
      { name: 'MG Marg Pedestrian Zone', lat: 27.3389, lng: 88.6065, icon: '🛍️' },
      { name: 'Rumtek Monastery', lat: 27.3000, lng: 88.5600, icon: '🛕' },
      { name: 'Ropeway Station', lat: 27.3250, lng: 88.6020, icon: '🚡' },
      { name: 'Tashi Viewpoint', lat: 27.3600, lng: 88.6200, icon: '⛰️' }
    ]
  },
  Nainital: {
    center: [29.3803, 79.4636],
    zoom: 12,
    landmarks: [
      { name: 'Naini Lake Promenade', lat: 29.3803, lng: 79.4636, icon: '⛵' },
      { name: 'Naina Devi Temple', lat: 29.3900, lng: 79.4550, icon: '🛕' },
      { name: 'Snow View Point', lat: 29.3980, lng: 79.4650, icon: '❄️' },
      { name: 'Bhimtal Lake', lat: 29.3500, lng: 79.5500, icon: '🌊' }
    ]
  },
  Jaisalmer: {
    center: [26.9157, 70.9083],
    zoom: 12,
    landmarks: [
      { name: 'Jaisalmer Fort Citadel', lat: 26.9157, lng: 70.9083, icon: '🏰' },
      { name: 'Patwon Ki Haveli', lat: 26.9180, lng: 70.9120, icon: '🏛️' },
      { name: 'Sam Sand Dunes Gateway', lat: 26.9000, lng: 70.8000, icon: '🐪' },
      { name: 'Gadisar Lake', lat: 26.9100, lng: 70.9200, icon: '⛵' }
    ]
  },
  Bikaner: {
    center: [28.0229, 73.3119],
    zoom: 12,
    landmarks: [
      { name: 'Junagarh Fort', lat: 28.0250, lng: 73.3180, icon: '🏰' },
      { name: 'Kote Gate Market', lat: 28.0229, lng: 73.3119, icon: '🛍️' },
      { name: 'Karni Mata Temple', lat: 27.7900, lng: 73.3400, icon: '🛕' },
      { name: 'Bikaji Heritage Store', lat: 28.0180, lng: 73.3150, icon: '🧁' }
    ]
  },
  Ajmer: {
    center: [26.4499, 74.6399],
    zoom: 12,
    landmarks: [
      { name: 'Pushkar Lake Ghats', lat: 26.4880, lng: 74.5510, icon: '⛵' },
      { name: 'Ajmer Sharif Dargah', lat: 26.4560, lng: 74.6280, icon: '🕌' },
      { name: 'Ana Sagar Lake', lat: 26.4700, lng: 74.6300, icon: '🌊' },
      { name: 'Brahma Temple Pushkar', lat: 26.4890, lng: 74.5500, icon: '🛕' }
    ]
  },
  Gwalior: {
    center: [26.2183, 78.1828],
    zoom: 12,
    landmarks: [
      { name: 'Gwalior Fort & Man Singh Palace', lat: 26.2300, lng: 78.1700, icon: '🏰' },
      { name: 'Maharaj Bada Plaza', lat: 26.2183, lng: 78.1828, icon: '🛍️' },
      { name: 'Jai Vilas Palace', lat: 26.2050, lng: 78.1750, icon: '🏛️' },
      { name: 'Sun Temple', lat: 26.2250, lng: 78.2050, icon: '🛕' }
    ]
  },
  Mysore: {
    center: [12.2958, 76.6394],
    zoom: 12,
    landmarks: [
      { name: 'Mysore Palace', lat: 12.3050, lng: 76.6550, icon: '🏰' },
      { name: 'Chamundeshwari Temple', lat: 12.2750, lng: 76.6700, icon: '🛕' },
      { name: 'Brindavan Gardens', lat: 12.4200, lng: 76.5700, icon: '🌳' },
      { name: 'Devaraja Market', lat: 12.3080, lng: 76.6520, icon: '🛍️' }
    ]
  },
  Trivandrum: {
    center: [8.5241, 76.9366],
    zoom: 12,
    landmarks: [
      { name: 'Padmanabhaswamy Temple', lat: 8.4830, lng: 76.9430, icon: '🛕' },
      { name: 'Kovalam Beach Promenade', lat: 8.4020, lng: 76.9780, icon: '🏖️' },
      { name: 'Napier Museum', lat: 8.5080, lng: 76.9550, icon: '🏛️' },
      { name: 'Technopark Campus', lat: 8.5580, lng: 76.8810, icon: '🏢' }
    ]
  },
  Kozhikode: {
    center: [11.2588, 75.7804],
    zoom: 12,
    landmarks: [
      { name: 'Kozhikode Beach Promenade', lat: 11.2600, lng: 75.7700, icon: '🏖️' },
      { name: 'SM Street Mittai Theruvu', lat: 11.2500, lng: 75.7800, icon: '🛍️' },
      { name: 'Paragon Dining Hub', lat: 11.2588, lng: 75.7804, icon: '🍢' },
      { name: 'Mananchira Square', lat: 11.2530, lng: 75.7820, icon: '🌳' }
    ]
  },
  Vijayawada: {
    center: [16.5062, 80.6480],
    zoom: 12,
    landmarks: [
      { name: 'Kanaka Durga Temple', lat: 16.5150, lng: 80.6050, icon: '🛕' },
      { name: 'Prakasam Barrage', lat: 16.5050, lng: 80.6050, icon: '🌊' },
      { name: 'Benz Circle Food Street', lat: 16.5000, lng: 80.6550, icon: '🛍️' },
      { name: 'Undavalli Caves', lat: 16.4980, lng: 80.5800, icon: '⛰️' }
    ]
  },
  Tirupati: {
    center: [13.6288, 79.4192],
    zoom: 12,
    landmarks: [
      { name: 'Tirumala Venkateswara Temple', lat: 13.6830, lng: 79.3470, icon: '🛕' },
      { name: 'Alipiri Footsteps Gate', lat: 13.6500, lng: 79.4000, icon: '⛩️' },
      { name: 'Kapilatheertham Falls', lat: 13.6450, lng: 79.4200, icon: '🌊' },
      { name: 'Chandragiri Fort', lat: 13.5800, lng: 79.3100, icon: '🏰' }
    ]
  },
  Bhopal: {
    center: [23.2599, 77.4126],
    zoom: 12,
    landmarks: [
      { name: 'Upper Lake VIP Road Promenade', lat: 23.2500, lng: 77.3800, icon: '🌊' },
      { name: 'Taj-ul-Masajid', lat: 23.2620, lng: 77.3930, icon: '🕌' },
      { name: 'New Market Plaza', lat: 23.2350, lng: 77.4000, icon: '🛍️' },
      { name: 'Van Vihar Park', lat: 23.2300, lng: 77.3600, icon: '🌳' }
    ]
  },
  Ujjain: {
    center: [23.1765, 75.7885],
    zoom: 12,
    landmarks: [
      { name: 'Mahakaleshwar Jyotirlinga', lat: 23.1830, lng: 75.7680, icon: '🛕' },
      { name: 'Ram Ghat Shipra River', lat: 23.1850, lng: 75.7620, icon: '🌊' },
      { name: 'Kal Bhairav Temple', lat: 23.2100, lng: 75.7700, icon: '🛕' },
      { name: 'Harsiddhi Temple', lat: 23.1810, lng: 75.7660, icon: '🛕' }
    ]
  },
  Rajkot: {
    center: [22.3039, 70.8022],
    zoom: 12,
    landmarks: [
      { name: 'Race Course Promenade', lat: 22.3039, lng: 70.8022, icon: '🏃' },
      { name: 'Watson Museum', lat: 22.3000, lng: 70.8000, icon: '🏛️' },
      { name: 'Kaba Gandhi No Delo', lat: 22.3050, lng: 70.8080, icon: '🏡' },
      { name: 'Rotari Midtown Park', lat: 22.2900, lng: 70.7900, icon: '🌳' }
    ]
  },
  Ranchi: {
    center: [23.3441, 85.3096],
    zoom: 12,
    landmarks: [
      { name: 'Ranchi Lake & Rock Garden', lat: 23.4000, lng: 85.3200, icon: '🗿' },
      { name: 'Hundru & Jonha Falls Gateway', lat: 23.3800, lng: 85.4500, icon: '🌊' },
      { name: 'Jagannath Temple Ranchi', lat: 23.3200, lng: 85.2800, icon: '🛕' },
      { name: 'Pahari Mandir', lat: 23.3700, lng: 85.3150, icon: '⛰️' }
    ]
  },
  Raipur: {
    center: [21.2514, 81.6296],
    zoom: 12,
    landmarks: [
      { name: 'Telibandha Lake Promenade', lat: 21.2400, lng: 81.6600, icon: '🌊' },
      { name: 'Swami Vivekananda Sarovar', lat: 21.2450, lng: 81.6320, icon: '🗿' },
      { name: 'Chhattisgarh Haat', lat: 21.2600, lng: 81.6400, icon: '🛍️' },
      { name: 'Purkhouti Muktangan', lat: 21.1800, lng: 81.7200, icon: '🌳' }
    ]
  },
  Siliguri: {
    center: [26.7271, 88.3953],
    zoom: 12,
    landmarks: [
      { name: 'City Centre Mall Matigara', lat: 26.7100, lng: 88.3600, icon: '🛍️' },
      { name: 'Sevoke Kali Mandir', lat: 26.8800, lng: 88.4700, icon: '🛕' },
      { name: 'Salugara Monastery', lat: 26.7550, lng: 88.4350, icon: '🛕' },
      { name: 'Coronation Bridge', lat: 26.9000, lng: 88.4750, icon: '🌉' }
    ]
  },
  Murshidabad: {
    center: [24.1750, 88.2700],
    zoom: 12,
    landmarks: [
      { name: 'Hazarduari Palace', lat: 24.1850, lng: 88.2680, icon: '🏰' },
      { name: 'Katra Masjid', lat: 24.1880, lng: 88.2900, icon: '🕌' },
      { name: 'Cossimbazar Rajbari', lat: 24.1200, lng: 88.2800, icon: '🏛️' },
      { name: 'Nashipur Rajbari', lat: 24.1950, lng: 88.2720, icon: '🏡' }
    ]
  },
  Shantiniketan: {
    center: [23.6784, 87.6830],
    zoom: 12,
    landmarks: [
      { name: 'Sonajhuri Haat Forest', lat: 23.6850, lng: 87.6750, icon: '🌳' },
      { name: 'Rabindra Bhavan Museum', lat: 23.6784, lng: 87.6830, icon: '🎨' },
      { name: 'Upasana Griha Glass Temple', lat: 23.6790, lng: 87.6840, icon: '🏛️' },
      { name: 'Ballavpur Wildlife Sanctuary', lat: 23.6900, lng: 87.6650, icon: '🦌' }
    ]
  },
  Bardhaman: {
    center: [23.2324, 87.8615],
    zoom: 12,
    landmarks: [
      { name: 'Curzon Gate Arch', lat: 23.2324, lng: 87.8615, icon: '🏛️' },
      { name: 'Bardhaman Rajbari', lat: 23.2400, lng: 87.8500, icon: '🏰' },
      { name: '108 Shiv Mandir Nawabhat', lat: 23.2550, lng: 87.8400, icon: '🛕' },
      { name: 'Meghnad Saha Planetarium', lat: 23.2380, lng: 87.8550, icon: '🌌' }
    ]
  },
  Digha: {
    center: [21.6266, 87.5074],
    zoom: 12,
    landmarks: [
      { name: 'New Digha Sea Beach Promenade', lat: 21.6200, lng: 87.5200, icon: '🏖️' },
      { name: 'Digha Marine Aquarium', lat: 21.6250, lng: 87.5100, icon: '🐠' },
      { name: 'Mandarmani Beach Drive', lat: 21.6600, lng: 87.7000, icon: '🌊' },
      { name: 'Tajpur Pine Forest Coast', lat: 21.6500, lng: 87.6200, icon: '🌲' }
    ]
  },
  Chandannagar: {
    center: [22.8667, 88.3667],
    zoom: 12,
    landmarks: [
      { name: 'Chandannagar Strand Promenade', lat: 22.8667, lng: 88.3667, icon: '⛵' },
      { name: 'Sacred Heart Church', lat: 22.8650, lng: 88.3650, icon: '⛪' },
      { name: 'Serampore College Rajbari', lat: 22.7500, lng: 88.3400, icon: '🏛️' },
      { name: 'French Museum Institute', lat: 22.8680, lng: 88.3670, icon: '🇫🇷' }
    ]
  },
  Kalimpong: {
    center: [27.0600, 88.4700],
    zoom: 12,
    landmarks: [
      { name: 'Delo Park & Viewpoint', lat: 27.0850, lng: 88.4750, icon: '⛰️' },
      { name: 'Zang Dhok Palri Monastery', lat: 27.0500, lng: 88.4600, icon: '🛕' },
      { name: 'Dr Graham Homes', lat: 27.0700, lng: 88.4800, icon: '🏡' },
      { name: 'Pine View Cactus Nursery', lat: 27.0550, lng: 88.4680, icon: '🌵' }
    ]
  },
  Malda: {
    center: [25.0108, 88.1411],
    zoom: 12,
    landmarks: [
      { name: 'Adina Mosque', lat: 25.1300, lng: 88.1700, icon: '🕌' },
      { name: 'Firoz Minar Gour', lat: 24.8700, lng: 88.1300, icon: '🏛️' },
      { name: 'Dakhil Darwaza Citadel', lat: 24.8800, lng: 88.1350, icon: '🏰' },
      { name: 'Gour Heritage Park', lat: 24.8650, lng: 88.1250, icon: '🌳' }
    ]
  },
  Durgapur: {
    center: [23.5204, 87.3119],
    zoom: 12,
    landmarks: [
      { name: 'City Centre Plaza Durgapur', lat: 23.5204, lng: 87.3119, icon: '🛍️' },
      { name: 'Durgapur Barrage', lat: 23.4700, lng: 87.3000, icon: '🌊' },
      { name: 'Troika Park', lat: 23.5350, lng: 87.2950, icon: '🌳' },
      { name: 'Bhabani Pathak Tilla', lat: 23.5500, lng: 87.3100, icon: '⛰️' }
    ]
  },
  Asansol: {
    center: [23.6889, 86.9661],
    zoom: 12,
    landmarks: [
      { name: 'Asansol Station Plaza', lat: 23.6889, lng: 86.9661, icon: '🚂' },
      { name: 'Ghagar Buri Chandi Temple', lat: 23.6700, lng: 86.9500, icon: '🛕' },
      { name: 'Nehru Park Burnpur', lat: 23.6600, lng: 86.9300, icon: '🌳' },
      { name: 'Shatabdi Park', lat: 23.7000, lng: 86.9800, icon: '🌺' }
    ]
  },
  Bandel: {
    center: [22.9200, 88.3800],
    zoom: 12,
    landmarks: [
      { name: 'Historic Bandel Basilica Church', lat: 22.9200, lng: 88.3800, icon: '⛪' },
      { name: 'Hooghly Imambara', lat: 22.9100, lng: 88.3900, icon: '🕌' },
      { name: 'Chinsurah Dutch Cemetery', lat: 22.9000, lng: 88.3900, icon: '🏛️' },
      { name: 'Tarakeswar Shiva Temple Gateway', lat: 22.9000, lng: 88.2500, icon: '🛕' }
    ]
  },
  Gaya: {
    center: [24.7914, 85.0002],
    zoom: 12,
    landmarks: [
      { name: 'Mahabodhi Temple Complex', lat: 24.6950, lng: 84.9910, icon: '🛕' },
      { name: 'Great Buddha Statue', lat: 24.6980, lng: 84.9880, icon: '🗿' },
      { name: 'Vishnupad Temple', lat: 24.7750, lng: 85.0050, icon: '🛕' },
      { name: 'Dungeshwari Cave', lat: 24.6800, lng: 85.0500, icon: '⛰️' }
    ]
  },
  Muzaffarpur: {
    center: [26.1209, 85.3647],
    zoom: 12,
    landmarks: [
      { name: 'Garh Banaili Temple', lat: 26.1209, lng: 85.3647, icon: '🛕' },
      { name: 'Baba Garib Nath Mandir', lat: 26.1220, lng: 85.3680, icon: '🛕' },
      { name: 'Saraiya Oxbow Lake', lat: 26.1000, lng: 85.4000, icon: '🌊' },
      { name: 'Shahi Litchi Orchards', lat: 26.1350, lng: 85.3500, icon: '🍓' }
    ]
  },
  Darbhanga: {
    center: [26.1542, 85.8918],
    zoom: 12,
    landmarks: [
      { name: 'Darbhanga Raj Fort & Palace', lat: 26.1600, lng: 85.9000, icon: '🏰' },
      { name: 'Ahilya Asthan', lat: 26.2200, lng: 85.8600, icon: '🛕' },
      { name: 'Shyama Kali Temple', lat: 26.1580, lng: 85.8950, icon: '🛕' },
      { name: 'Chandradhari Museum', lat: 26.1542, lng: 85.8918, icon: '🏛️' }
    ]
  },
  Nalanda: {
    center: [25.1357, 85.4447],
    zoom: 12,
    landmarks: [
      { name: 'Ancient Nalanda University Ruins', lat: 25.1357, lng: 85.4447, icon: '🏛️' },
      { name: 'Vishwa Shanti Stupa Rajgir', lat: 25.0250, lng: 85.4300, icon: '🛕' },
      { name: 'Griddhakuta Vulture Peak', lat: 25.0200, lng: 85.4350, icon: '⛰️' },
      { name: 'Silao Khaja Food Street', lat: 25.0800, lng: 85.4200, icon: '🧁' }
    ]
  },
  Bhagalpur: {
    center: [25.2425, 87.0135],
    zoom: 12,
    landmarks: [
      { name: 'Vikramshila Ancient University Ruins', lat: 25.3200, lng: 87.2600, icon: '🏛️' },
      { name: 'Gangetic Dolphin Sanctuary', lat: 25.2500, lng: 87.0300, icon: '🐬' },
      { name: 'Mandar Hill Shrine', lat: 25.1000, lng: 87.0200, icon: '⛰️' },
      { name: 'Budhanath Temple', lat: 25.2450, lng: 87.0150, icon: '🛕' }
    ]
  },
  Munger: {
    center: [25.3748, 86.4735],
    zoom: 12,
    landmarks: [
      { name: 'Munger Fort Citadel', lat: 25.3748, lng: 86.4735, icon: '🏰' },
      { name: 'Bihar School of Yoga', lat: 25.3780, lng: 86.4750, icon: '🧘' },
      { name: 'Sita Kund Hot Spring', lat: 25.3600, lng: 86.5200, icon: '♨️' },
      { name: 'Chandika Stan Temple', lat: 25.3850, lng: 86.4650, icon: '🛕' }
    ]
  },
  Ara: {
    center: [25.5560, 84.6603],
    zoom: 12,
    landmarks: [
      { name: 'Aranya Devi Temple', lat: 25.5560, lng: 84.6603, icon: '🛕' },
      { name: 'Veer Kunwar Singh Fort Jagdishpur', lat: 25.4700, lng: 84.4200, icon: '🏰' },
      { name: 'Maharaja College Heritage', lat: 25.5600, lng: 84.6650, icon: '🏛️' },
      { name: 'Udwantnagar Belgrami Sweet Hub', lat: 25.5200, lng: 84.6200, icon: '🧁' }
    ]
  },
  Purnea: {
    center: [25.7771, 87.4753],
    zoom: 12,
    landmarks: [
      { name: 'Purnea City Kali Temple', lat: 25.7771, lng: 87.4753, icon: '🛕' },
      { name: 'Line Bazaar Medical Hub', lat: 25.7800, lng: 87.4700, icon: '🏥' },
      { name: 'Kajha Kothi Heritage', lat: 25.7500, lng: 87.4500, icon: '🏡' },
      { name: 'Kamakhya Mandir Purnea', lat: 25.7900, lng: 87.4800, icon: '🛕' }
    ]
  },
  Begusarai: {
    center: [25.4182, 86.1272],
    zoom: 12,
    landmarks: [
      { name: 'Kanwar Lake Bird Sanctuary', lat: 25.6200, lng: 86.1500, icon: '🦩' },
      { name: 'Naulakha Temple', lat: 25.4182, lng: 86.1272, icon: '🛕' },
      { name: 'Simaria Ganga Ghat', lat: 25.3800, lng: 86.0000, icon: '🌊' },
      { name: 'Refinery Township Park', lat: 25.4300, lng: 86.1000, icon: '🌳' }
    ]
  },
  Chhapra: {
    center: [25.7836, 84.7471],
    zoom: 12,
    landmarks: [
      { name: 'Ambika Bhawani Temple Ami', lat: 25.7200, lng: 84.8800, icon: '🛕' },
      { name: 'Sonepur Mela Gateway', lat: 25.7500, lng: 84.9500, icon: '🐘' },
      { name: 'Chirand Archaeological Site', lat: 25.7500, lng: 84.8200, icon: '🏛️' },
      { name: 'Ganga Ghat Chhapra', lat: 25.7800, lng: 84.7400, icon: '🌊' }
    ]
  },
  'Port Blair': {
    center: [11.6234, 92.7265],
    zoom: 12,
    landmarks: [
      { name: 'Cellular Jail Monument', lat: 11.6700, lng: 92.7450, icon: '🏛️' },
      { name: 'Havelock Island Ferry Terminal', lat: 11.6800, lng: 92.7500, icon: '⛵' },
      { name: 'Corbyn Cove Beach', lat: 11.6400, lng: 92.7400, icon: '🌊' },
      { name: 'Ross Island Pier', lat: 11.6750, lng: 92.7600, icon: '⛵' }
    ]
  },
  Alleppey: {
    center: [9.4981, 76.3388],
    zoom: 12,
    landmarks: [
      { name: 'Punnamada Houseboat Jetty', lat: 9.5000, lng: 76.3500, icon: '🛶' },
      { name: 'Alleppey Lighthouse Beach', lat: 9.4900, lng: 76.3200, icon: '🏖️' },
      { name: 'Marari Beach Resort', lat: 9.6000, lng: 76.2900, icon: '🌴' },
      { name: 'Kollam Ashtamudi Waterway Gateway', lat: 9.3500, lng: 76.4000, icon: '⛵' },
    ]
  },
  Udupi: {
    center: [13.3409, 74.7421],
    zoom: 12,
    landmarks: [
      { name: 'Sri Krishna Temple Udupi', lat: 13.3400, lng: 74.7500, icon: '🛕' },
      { name: 'Malpe Beach Promenade', lat: 13.3600, lng: 74.7000, icon: '🏖️' },
      { name: 'St Mary Islands', lat: 13.3800, lng: 74.6700, icon: '🏝️' },
      { name: 'Kaup Lighthouse', lat: 13.2300, lng: 74.7400, icon: '🚨' }
    ]
  },
  Kannur: {
    center: [11.8745, 75.3704],
    zoom: 12,
    landmarks: [
      { name: 'Fort St Angelo Kannur', lat: 11.8500, lng: 75.3700, icon: '🏰' },
      { name: 'Payyambalam Beach', lat: 11.8700, lng: 75.3600, icon: '🏖️' },
      { name: 'Thalassery Pier', lat: 11.7500, lng: 75.4900, icon: '⛵' },
      { name: 'Bekal Coastal Highway Gateway', lat: 12.0500, lng: 75.2500, icon: '🏰' },
    ]
  },
  Ooty: {
    center: [11.4102, 76.6950],
    zoom: 12,
    landmarks: [
      { name: 'Government Botanical Garden', lat: 11.4102, lng: 76.6950, icon: '🌺' },
      { name: 'Ooty Lake Boathouse', lat: 11.4050, lng: 76.6850, icon: '⛵' },
      { name: 'Sim Park Coonoor', lat: 11.3500, lng: 76.7900, icon: '🌳' },
      { name: 'Doddabetta Peak', lat: 11.4000, lng: 76.7300, icon: '⛰️' }
    ]
  },
  Kodaikanal: {
    center: [10.2381, 77.4892],
    zoom: 12,
    landmarks: [
      { name: 'Kodaikanal Lake Boathouse', lat: 10.2381, lng: 77.4892, icon: '⛵' },
      { name: 'Coaker Walk Promenade', lat: 10.2320, lng: 77.4930, icon: '🚶' },
      { name: 'Pillar Rocks Viewpoint', lat: 10.2100, lng: 77.4600, icon: '⛰️' },
      { name: 'Bryant Park', lat: 10.2350, lng: 77.4950, icon: '🌺' }
    ]
  },
  Munnar: {
    center: [10.0889, 77.0595],
    zoom: 12,
    landmarks: [
      { name: 'Tea Museum Munnar', lat: 10.0889, lng: 77.0595, icon: '🍃' },
      { name: 'Mattupetty Dam Lake', lat: 10.1000, lng: 77.1200, icon: '🌊' },
      { name: 'Periyar Valley Wildlife Corridor', lat: 9.9500, lng: 77.1000, icon: '🐘' },
      { name: 'Anamudi Peak', lat: 10.1700, lng: 77.0600, icon: '⛰️' }
    ]
  },
  Mussoorie: {
    center: [30.4598, 78.0644],
    zoom: 12,
    landmarks: [
      { name: 'Mussoorie Mall Road Plaza', lat: 30.4598, lng: 78.0644, icon: '🛍️' },
      { name: 'Landour Bakehouse Cantonment', lat: 30.4560, lng: 78.0820, icon: '🥐' },
      { name: 'Kempty Falls', lat: 30.4850, lng: 78.0350, icon: '🌊' },
      { name: 'Gun Hill Cable Car', lat: 30.4580, lng: 78.0750, icon: '🚡' }
    ]
  },
  Kolhapur: {
    center: [16.7050, 74.2433],
    zoom: 12,
    landmarks: [
      { name: 'Mahalaxmi Ambabai Temple', lat: 16.6950, lng: 74.2250, icon: '🛕' },
      { name: 'Rankala Lake Promenade', lat: 16.6850, lng: 74.2150, icon: '🌊' },
      { name: 'New Palace Museum', lat: 16.7150, lng: 74.2320, icon: '🏰' },
      { name: 'Panhala Fort', lat: 16.8100, lng: 74.1100, icon: '🏰' }
    ]
  },
  Aurangabad: {
    center: [19.8762, 75.3433],
    zoom: 12,
    landmarks: [
      { name: 'Bibi Ka Maqbara Monument', lat: 19.9000, lng: 75.3200, icon: '🏛️' },
      { name: 'Daulatabad Fort Citadel', lat: 19.9400, lng: 75.2100, icon: '🏰' },
      { name: 'Ajanta Ellora Caves', lat: 20.0200, lng: 75.1800, icon: '⛰️' },
      { name: 'Panchakki Water Mill', lat: 19.8900, lng: 75.3150, icon: '⚙️' }
    ]
  },
  Cuttack: {
    center: [20.4625, 85.8828],
    zoom: 12,
    landmarks: [
      { name: 'Barabati Fort Citadel', lat: 20.4800, lng: 85.8700, icon: '🏰' },
      { name: 'Cuttack Chandi Temple', lat: 20.4700, lng: 85.8600, icon: '🛕' },
      { name: 'Mahanadi Riverfront Promenade', lat: 20.4900, lng: 85.8800, icon: '🌊' },
      { name: 'Netaji Birthplace Museum', lat: 20.4650, lng: 85.8750, icon: '🏛️' }
    ]
  },
  Jabalpur: {
    center: [23.1815, 79.9864],
    zoom: 12,
    landmarks: [
      { name: 'Bhedaghat Marble Rocks', lat: 23.1300, lng: 79.8000, icon: '🌊' },
      { name: 'Civic Center Plaza', lat: 23.1815, lng: 79.9864, icon: '🛍️' },
      { name: 'Madan Mahal Fort', lat: 23.1500, lng: 79.9100, icon: '🏰' },
      { name: 'Balancing Rock', lat: 23.1480, lng: 79.9120, icon: '🪨' }
    ]
  },
  Jammu: {
    center: [32.7266, 74.8570],
    zoom: 12,
    landmarks: [
      { name: 'Raghunath Temple Jammu', lat: 32.7266, lng: 74.8570, icon: '🛕' },
      { name: 'Bahu Fort & Bagh-e-Bahu', lat: 32.7200, lng: 74.8750, icon: '🏰' },
      { name: 'Katra Vaishno Devi Shrine Base', lat: 32.9900, lng: 74.9300, icon: '🛕' },
      { name: 'Amar Mahal Palace Museum', lat: 32.7450, lng: 74.8650, icon: '🏛️' }
    ]
  },
  Shillong: {
    center: [25.5788, 91.8933],
    zoom: 12,
    landmarks: [
      { name: 'Police Bazar Pedestrian Plaza', lat: 25.5788, lng: 91.8933, icon: '🛍️' },
      { name: 'Elephant Falls', lat: 25.5300, lng: 91.8200, icon: '🌊' },
      { name: 'Umiam Barapani Lake', lat: 25.6500, lng: 91.9000, icon: '⛵' },
      { name: 'Cherrapunji Sohra Gateway', lat: 25.4500, lng: 91.8200, icon: '🌿' },
    ]
  },
  Imphal: {
    center: [24.8170, 93.9368],
    zoom: 12,
    landmarks: [
      { name: 'Kangla Fort Citadel', lat: 24.8170, lng: 93.9368, icon: '🏰' },
      { name: 'Ima Keithel (Mother Market)', lat: 24.8100, lng: 93.9300, icon: '🛍️' },
      { name: 'Loktak Lake Phumdis', lat: 24.5500, lng: 93.8000, icon: '⛵' },
      { name: 'Shaheed Minar', lat: 24.8120, lng: 93.9350, icon: '🏛️' }
    ]
  },
  Aizawl: {
    center: [23.7271, 92.7176],
    zoom: 12,
    landmarks: [
      { name: 'Bara Bazar Shopping Plaza', lat: 23.7271, lng: 92.7176, icon: '🛍️' },
      { name: 'Reiek Tlang Peak', lat: 23.6800, lng: 92.6000, icon: '⛰️' },
      { name: 'Solomon Temple Aizawl', lat: 23.7400, lng: 92.7300, icon: '🏛️' },
      { name: 'Mizoram State Museum', lat: 23.7300, lng: 92.7180, icon: '🏛️' }
    ]
  },
  Kohima: {
    center: [25.6751, 94.1086],
    zoom: 12,
    landmarks: [
      { name: 'Kisama Naga Heritage Village', lat: 25.5900, lng: 94.1200, icon: '🏡' },
      { name: 'Kohima War Memorial', lat: 25.6751, lng: 94.1086, icon: '🏛️' },
      { name: 'Kohima Cathedral', lat: 25.6650, lng: 94.1150, icon: '⛪' },
      { name: 'Dimapur Highway Corridor', lat: 25.7500, lng: 93.9500, icon: '🏛️' },
    ]
  },
  Agartala: {
    center: [23.8315, 91.2868],
    zoom: 12,
    landmarks: [
      { name: 'Ujjayanta Palace', lat: 23.8315, lng: 91.2868, icon: '🏰' },
      { name: 'Heritage Park Agartala', lat: 23.8400, lng: 91.2900, icon: '🌳' },
      { name: 'Neermahal Palace Gateway', lat: 23.6800, lng: 91.3000, icon: '🏰' },
      { name: 'Tripura Sundari Highway', lat: 23.7000, lng: 91.3500, icon: '🛕' },
    ]
  },
  Itanagar: {
    center: [27.0844, 93.6053],
    zoom: 12,
    landmarks: [
      { name: 'Ita Fort Citadel', lat: 27.0900, lng: 93.6150, icon: '🏰' },
      { name: 'Ganga Lake Gyakar Sinyi', lat: 27.0844, lng: 93.6053, icon: '🌊' },
      { name: 'State Museum Itanagar', lat: 27.0880, lng: 93.6100, icon: '🏛️' },
      { name: 'Gompa Buddhist Temple', lat: 27.0800, lng: 93.6000, icon: '🛕' }
    ]
  },
  Jamshedpur: {
    center: [22.8046, 86.2029],
    zoom: 12,
    landmarks: [
      { name: 'Jubilee Park & Tata Zoo', lat: 22.8100, lng: 86.2100, icon: '🌳' },
      { name: 'Bistupur Main Road Plaza', lat: 22.8046, lng: 86.2029, icon: '🛍️' },
      { name: 'Dimna Lake', lat: 22.8600, lng: 86.2500, icon: '🌊' },
      { name: 'Sir Dorabji Tata Park', lat: 22.8080, lng: 86.2080, icon: '🌺' }
    ]
  },
  Dhanbad: {
    center: [23.7957, 86.4304],
    zoom: 12,
    landmarks: [
      { name: 'IIT ISM Dhanbad Campus', lat: 23.8150, lng: 86.4400, icon: '🎓' },
      { name: 'Maithon Reservoir Gateway', lat: 23.7900, lng: 86.6000, icon: '🌊' },
      { name: 'Bhatinda Falls', lat: 23.7200, lng: 86.3500, icon: '🌊' },
      { name: 'Bank More Plaza', lat: 23.7957, lng: 86.4304, icon: '🛍️' }
    ]
  },
  Rourkela: {
    center: [22.2604, 84.8536],
    zoom: 12,
    landmarks: [
      { name: 'Hanuman Vatika Temple', lat: 22.2400, lng: 84.8300, icon: '🛕' },
      { name: 'Indira Gandhi Park Rourkela', lat: 22.2550, lng: 84.8600, icon: '🌳' },
      { name: 'Mandira Dam Lake', lat: 22.2700, lng: 84.6700, icon: '🌊' },
      { name: 'Sector 5 Promenade', lat: 22.2500, lng: 84.8800, icon: '🛍️' }
    ]
  },
  Solapur: {
    center: [17.6599, 75.9064],
    zoom: 12,
    landmarks: [
      { name: 'Siddheshwar Temple & Lake Fort', lat: 17.6599, lng: 75.9064, icon: '🛕' },
      { name: 'Pandharpur Temple Highway', lat: 17.6600, lng: 75.7500, icon: '🛕' },
      { name: 'Solapur Fort Citadel', lat: 17.6580, lng: 75.9050, icon: '🏰' },
      { name: 'Great Indian Bustard Sanctuary', lat: 17.7500, lng: 75.9500, icon: '🦩' }
    ]
  },
  Vellore: {
    center: [12.9165, 79.1325],
    zoom: 12,
    landmarks: [
      { name: 'Vellore Fort Citadel', lat: 12.9165, lng: 79.1325, icon: '🏰' },
      { name: 'Sripuram Golden Temple', lat: 12.8700, lng: 79.0800, icon: '🛕' },
      { name: 'VIT University Campus', lat: 12.9700, lng: 79.1300, icon: '🎓' },
      { name: 'Ambur Biryani Highway Corridor', lat: 12.8500, lng: 78.9500, icon: '🍢' },
    ]
  },
  Karaikudi: {
    center: [10.0735, 78.7732],
    zoom: 12,
    landmarks: [
      { name: 'Chettinad Palace', lat: 10.0735, lng: 78.7732, icon: '🏰' },
      { name: 'Kannadhasan Manimandapam', lat: 10.0680, lng: 78.7790, icon: '🏛️' },
      { name: 'Ariyakudi Temple', lat: 10.0550, lng: 78.7900, icon: '🛕' },
      { name: 'Heritage Mansion Zone', lat: 10.0800, lng: 78.7650, icon: '🏡' }
    ]
  },
  Salem: {
    center: [11.6643, 78.1460],
    zoom: 12,
    landmarks: [
      { name: 'Yercaud Foothills', lat: 11.6900, lng: 78.1600, icon: '🏔️' },
      { name: 'Sugavaneshwarar Temple', lat: 11.6580, lng: 78.1580, icon: '🛕' },
      { name: 'Mettur Road', lat: 11.6600, lng: 78.1300, icon: '🌊' },
      { name: 'Four Roads Market', lat: 11.6680, lng: 78.1450, icon: '🛍️' }
    ]
  },
  Tirunelveli: {
    center: [8.7139, 77.7567],
    zoom: 12,
    landmarks: [
      { name: 'Nellaiappar Temple', lat: 8.7275, lng: 77.6917, icon: '🛕' },
      { name: 'Iruttu Kadai Street', lat: 8.7280, lng: 77.6925, icon: '🍮' },
      { name: 'Tamirabharani River Bank', lat: 8.7200, lng: 77.7100, icon: '🌊' },
      { name: 'Palayamkottai Central', lat: 8.7100, lng: 77.7400, icon: '🏰' }
    ]
  },
  Thanjavur: {
    center: [10.7870, 79.1378],
    zoom: 12,
    landmarks: [
      { name: 'Brihadeeswarar Temple', lat: 10.7828, lng: 79.1318, icon: '🛕' },
      { name: 'Thanjavur Royal Palace', lat: 10.7915, lng: 79.1375, icon: '🏰' },
      { name: 'Saraswathi Mahal', lat: 10.7920, lng: 79.1380, icon: '📚' },
      { name: 'Schwartz Church', lat: 10.7880, lng: 79.1350, icon: '⛪' }
    ]
  },
  Kanyakumari: {
    center: [8.0883, 77.5385],
    zoom: 12,
    landmarks: [
      { name: 'Vivekananda Rock Memorial', lat: 8.0781, lng: 77.5558, icon: '🌅' },
      { name: 'Thiruvalluvar Statue', lat: 8.0778, lng: 77.5550, icon: '🗿' },
      { name: 'Sunset View Point', lat: 8.0800, lng: 77.5300, icon: '🏖️' },
      { name: 'Kanyakumari Temple', lat: 8.0860, lng: 77.5500, icon: '🛕' }
    ]
  },
  Erode: {
    center: [11.3410, 77.7172],
    zoom: 12,
    landmarks: [
      { name: 'Brough Road Market', lat: 11.3420, lng: 77.7200, icon: '🛍️' },
      { name: 'Periyar Park', lat: 11.3480, lng: 77.7150, icon: '🌳' },
      { name: 'Thindal Murugan Temple', lat: 11.3320, lng: 77.6780, icon: '🛕' },
      { name: 'Cauvery River Bank', lat: 11.3550, lng: 77.7300, icon: '🌊' }
    ]
  },
  Rameswaram: {
    center: [9.2876, 79.3129],
    zoom: 12,
    landmarks: [
      { name: 'Ramanathaswamy Temple', lat: 9.2881, lng: 79.3174, icon: '🛕' },
      { name: 'Dhanushkodi Beach Point', lat: 9.1782, lng: 79.4140, icon: '🏖️' },
      { name: 'Pamban Bridge Viewpoint', lat: 9.2810, lng: 79.2050, icon: '🌉' },
      { name: 'APJ Abdul Kalam Memorial', lat: 9.2890, lng: 79.2900, icon: '🚀' }
    ]
  },
  Thrissur: {
    center: [10.5276, 76.2144],
    zoom: 12,
    landmarks: [
      { name: 'Vadakkunnathan Temple', lat: 10.5244, lng: 76.2139, icon: '🛕' },
      { name: 'Swaraj Round Hub', lat: 10.5260, lng: 76.2140, icon: '⭕' },
      { name: 'Bible Tower', lat: 10.5200, lng: 76.2170, icon: '⛪' },
      { name: 'Sakthan Thampuran Palace', lat: 10.5330, lng: 76.2180, icon: '🏰' }
    ]
  },
  Varkala: {
    center: [8.7379, 76.7163],
    zoom: 12,
    landmarks: [
      { name: 'Varkala North Cliff', lat: 8.7350, lng: 76.7030, icon: '🏖️' },
      { name: 'Janardhanaswamy Temple', lat: 8.7320, lng: 76.7120, icon: '🛕' },
      { name: 'Black Sand Beach', lat: 8.7410, lng: 76.7000, icon: '🌊' },
      { name: 'Helipad Cliff Zone', lat: 8.7370, lng: 76.7040, icon: '🚁' }
    ]
  },
  Wayanad: {
    center: [11.6050, 76.0830],
    zoom: 11,
    landmarks: [
      { name: 'Chembra Peak Base', lat: 11.5450, lng: 76.0900, icon: '🏔️' },
      { name: 'Edakkal Caves Zone', lat: 11.6280, lng: 76.2340, icon: '🗿' },
      { name: 'Kalpetta Town Center', lat: 11.6050, lng: 76.0830, icon: '🏙️' },
      { name: 'Banasura Sagar Dam', lat: 11.6700, lng: 75.9500, icon: '🌊' }
    ]
  },
  Palakkad: {
    center: [10.7867, 76.6548],
    zoom: 12,
    landmarks: [
      { name: "Palakkad Fort (Tipu's Fort)", lat: 10.7760, lng: 76.6550, icon: '🏰' },
      { name: 'Ramassery Village', lat: 10.7500, lng: 76.7000, icon: '🥞' },
      { name: 'Kalpathy Heritage Zone', lat: 10.7900, lng: 76.6500, icon: '🛕' },
      { name: 'Malampuzha Gardens', lat: 10.8300, lng: 76.6800, icon: '🌺' }
    ]
  },
  Kollam: {
    center: [8.8932, 76.6141],
    zoom: 12,
    landmarks: [
      { name: 'Ashtamudi Backwaters Hub', lat: 8.9000, lng: 76.6000, icon: '⛵' },
      { name: 'Thangassery Lighthouse', lat: 8.8870, lng: 76.5680, icon: '🚨' },
      { name: 'Kollam Beach Promenade', lat: 8.8820, lng: 76.5820, icon: '🏖️' },
      { name: 'Chinnakada Clock Tower', lat: 8.8880, lng: 76.5940, icon: '🕰️' }
    ]
  },
  Davangere: {
    center: [14.4673, 75.9242],
    zoom: 12,
    landmarks: [
      { name: 'PB Road Food Street', lat: 14.4680, lng: 75.9280, icon: '🧈' },
      { name: 'Bapuji IT District', lat: 14.4550, lng: 75.9150, icon: '🏢' },
      { name: 'Glass House Park', lat: 14.4750, lng: 75.9300, icon: '🌳' },
      { name: 'Durgambika Temple', lat: 14.4600, lng: 75.9200, icon: '🛕' }
    ]
  },
  Coorg: {
    center: [12.4244, 75.7382],
    zoom: 11,
    landmarks: [
      { name: 'Madikeri Fort', lat: 12.4210, lng: 75.7390, icon: '🏰' },
      { name: "Raja's Seat Viewpoint", lat: 12.4140, lng: 75.7340, icon: '🌅' },
      { name: 'Abbey Falls Zone', lat: 12.4600, lng: 75.7200, icon: '🌊' },
      { name: 'Coffee Plantation Belt', lat: 12.4000, lng: 75.7500, icon: '☕' }
    ]
  },
  Hubli: {
    center: [15.3647, 75.1240],
    zoom: 12,
    landmarks: [
      { name: 'Unkal Lake Promenade', lat: 15.3850, lng: 75.1300, icon: '🌊' },
      { name: 'Chennamma Circle', lat: 15.3530, lng: 75.1400, icon: '🗽' },
      { name: 'Dharwad Peda Line', lat: 15.4580, lng: 75.0080, icon: '🍬' },
      { name: 'Glass House Hubli', lat: 15.3600, lng: 75.1350, icon: '🏰' }
    ]
  },
  Hampi: {
    center: [15.3350, 76.4600],
    zoom: 12,
    landmarks: [
      { name: 'Virupaksha Temple', lat: 15.3350, lng: 76.4600, icon: '🛕' },
      { name: 'Hampi Bazaar Street', lat: 15.3355, lng: 76.4620, icon: '🛍️' },
      { name: 'Vittala Temple Complex', lat: 15.3360, lng: 76.4770, icon: '🏛️' },
      { name: 'Hippie Island Viewpoint', lat: 15.3420, lng: 76.4640, icon: '🌴' }
    ]
  },
  Chikmagalur: {
    center: [13.3161, 75.7720],
    zoom: 12,
    landmarks: [
      { name: 'Mullayanagiri Base', lat: 13.3900, lng: 75.7200, icon: '🏔️' },
      { name: 'Coffee Museum Zone', lat: 13.3250, lng: 75.7800, icon: '☕' },
      { name: 'MG Road Market', lat: 13.3150, lng: 75.7750, icon: '🛍️' },
      { name: 'Baba Budangiri Road', lat: 13.3700, lng: 75.7500, icon: '🌿' }
    ]
  },
  Warangal: {
    center: [17.9689, 79.5941],
    zoom: 12,
    landmarks: [
      { name: 'Warangal Fort Gate', lat: 17.9550, lng: 79.6100, icon: '🏰' },
      { name: 'Thousand Pillar Temple', lat: 17.9750, lng: 79.5850, icon: '🛕' },
      { name: 'Bhadrakali Temple Lake', lat: 17.9800, lng: 79.5750, icon: '🌊' },
      { name: 'NIT Warangal Campus', lat: 17.9830, lng: 79.5300, icon: '🎓' }
    ]
  },
  Karimnagar: {
    center: [18.4386, 79.1288],
    zoom: 12,
    landmarks: [
      { name: 'Elgandal Fort Base', lat: 18.4330, lng: 79.0330, icon: '🏰' },
      { name: 'Lower Manair Dam Lake', lat: 18.4100, lng: 79.1400, icon: '🌊' },
      { name: 'Tower Circle Hub', lat: 18.4400, lng: 79.1300, icon: '🗼' },
      { name: 'Collectorate District', lat: 18.4450, lng: 79.1200, icon: '🏛️' }
    ]
  },
  Guntur: {
    center: [16.3067, 80.4365],
    zoom: 12,
    landmarks: [
      { name: 'Guntur Chili Market Yard', lat: 16.3000, lng: 80.4500, icon: '🌶️' },
      { name: 'Jinnah Tower Circle', lat: 16.3050, lng: 80.4400, icon: '🗼' },
      { name: 'Nagarjuna University', lat: 16.3700, lng: 80.5200, icon: '🎓' },
      { name: 'Brodipet Food Street', lat: 16.3120, lng: 80.4300, icon: '🍡' }
    ]
  },
  Rajahmundry: {
    center: [16.9891, 81.7835],
    zoom: 12,
    landmarks: [
      { name: 'Godavari Arch Bridge', lat: 17.0000, lng: 81.7700, icon: '🌉' },
      { name: 'Pushkar Ghat Promenade', lat: 16.9900, lng: 81.7750, icon: '🌊' },
      { name: 'Kotipalli Bus Stand Circle', lat: 16.9850, lng: 81.7850, icon: '🚌' },
      { name: 'Danavaipeta Hub', lat: 16.9950, lng: 81.7900, icon: '🛍️' }
    ]
  },
  Nellore: {
    center: [14.4426, 79.9865],
    zoom: 12,
    landmarks: [
      { name: 'Penna River Bridge', lat: 14.4600, lng: 79.9800, icon: '🌉' },
      { name: 'Mypadu Beach Road', lat: 14.4400, lng: 80.1800, icon: '🏖️' },
      { name: 'Trunk Road Commercial Hub', lat: 14.4450, lng: 79.9850, icon: '🛍️' },
      { name: 'Ranganathaswamy Temple', lat: 14.4520, lng: 79.9810, icon: '🛕' }
    ]
  },
  Bhavnagar: {
    center: [21.7645, 72.1519],
    zoom: 12,
    landmarks: [
      { name: 'Takhteshwar Temple', lat: 21.7645, lng: 72.1519, icon: '🛕' },
      { name: 'Gaurishankar Lake', lat: 21.7500, lng: 72.1400, icon: '🌊' },
      { name: 'Barton Library', lat: 21.7680, lng: 72.1550, icon: '🏛️' },
      { name: 'Victoria Park', lat: 21.7450, lng: 72.1350, icon: '🌳' }
    ]
  },
  Jamnagar: {
    center: [22.4707, 70.0577],
    zoom: 12,
    landmarks: [
      { name: 'Lakhota Lake Palace', lat: 22.4707, lng: 70.0577, icon: '🏰' },
      { name: 'Bala Hanuman Temple', lat: 22.4710, lng: 70.0580, icon: '🛕' },
      { name: 'Darbar Gadh', lat: 22.4750, lng: 70.0600, icon: '👑' },
      { name: 'Khijadiya Sanctuary', lat: 22.5200, lng: 70.1300, icon: '🦩' }
    ]
  },
  Gandhinagar: {
    center: [23.2156, 72.6369],
    zoom: 12,
    landmarks: [
      { name: 'Akshardham Temple', lat: 23.2280, lng: 72.6740, icon: '🛕' },
      { name: 'Indroda Nature Park', lat: 23.1950, lng: 72.6450, icon: '🦕' },
      { name: 'Sarita Udyan', lat: 23.2150, lng: 72.6350, icon: '🌳' },
      { name: 'Infocity IT Hub', lat: 23.1850, lng: 72.6250, icon: '🏢' }
    ]
  },
  Bhuj: {
    center: [23.2420, 69.6669],
    zoom: 12,
    landmarks: [
      { name: 'Aina Mahal', lat: 23.2540, lng: 69.6670, icon: '🏰' },
      { name: 'Prag Mahal', lat: 23.2545, lng: 69.6675, icon: '🏛️' },
      { name: 'Hamirsar Lake', lat: 23.2480, lng: 69.6660, icon: '🌊' },
      { name: 'Bhujiyo Hill Fort', lat: 23.2400, lng: 69.6900, icon: '🏔️' }
    ]
  },
  Anand: {
    center: [22.5645, 72.9289],
    zoom: 12,
    landmarks: [
      { name: 'Amul Chocolate Plant', lat: 22.5645, lng: 72.9289, icon: '🥛' },
      { name: 'Amul Dairy Museum', lat: 22.5650, lng: 72.9300, icon: '🏛️' },
      { name: 'V.V. Nagar University', lat: 22.5500, lng: 72.9200, icon: '🎓' },
      { name: 'Ganesh Crossing', lat: 22.5600, lng: 72.9350, icon: '🛍️' }
    ]
  },
  Vapi: {
    center: [20.3893, 72.9106],
    zoom: 12,
    landmarks: [
      { name: 'Daman Devka Beach Road', lat: 20.4100, lng: 72.8400, icon: '🏖️' },
      { name: 'GIDC Garden', lat: 20.3890, lng: 72.9100, icon: '🌳' },
      { name: 'Silvassa Border', lat: 20.2700, lng: 73.0000, icon: '🌲' },
      { name: 'Daman Ganga River', lat: 20.3950, lng: 72.9000, icon: '🌊' }
    ]
  },
  Ratnagiri: {
    center: [16.9902, 73.3120],
    zoom: 12,
    landmarks: [
      { name: 'Ratnadurg Fort', lat: 16.9900, lng: 73.2700, icon: '🏰' },
      { name: 'Mandavi Beach', lat: 16.9850, lng: 73.2850, icon: '🏖️' },
      { name: 'Thiba Palace', lat: 16.9950, lng: 73.3050, icon: '🏛️' },
      { name: 'Ganpatipule Highway', lat: 17.1400, lng: 73.2600, icon: '🛕' }
    ]
  },
  Alibaug: {
    center: [18.6414, 72.8722],
    zoom: 12,
    landmarks: [
      { name: 'Kolaba Fort Sea Castle', lat: 18.6380, lng: 72.8580, icon: '🏰' },
      { name: 'Varsoli Beach', lat: 18.6550, lng: 72.8650, icon: '🏖️' },
      { name: 'Nagaon Beach', lat: 18.6050, lng: 72.9050, icon: '🌊' },
      { name: 'Mandwa Jetty', lat: 18.7800, lng: 72.8800, icon: '⛵' }
    ]
  },
  Mahabaleshwar: {
    center: [17.9257, 73.6583],
    zoom: 12,
    landmarks: [
      { name: 'Venna Lake', lat: 17.9250, lng: 73.6650, icon: '⛵' },
      { name: 'Arthur Seat', lat: 17.9750, lng: 73.6400, icon: '🏔️' },
      { name: 'Mapro Garden', lat: 17.9200, lng: 73.7200, icon: '🍓' },
      { name: 'Elphinstone Point', lat: 17.9600, lng: 73.6500, icon: '🌄' }
    ]
  },
  Nanded: {
    center: [19.1383, 77.3210],
    zoom: 12,
    landmarks: [
      { name: 'Hazur Sahib Gurudwara', lat: 19.1500, lng: 77.3180, icon: '🛕' },
      { name: 'Godavari River Bank', lat: 19.1450, lng: 77.3250, icon: '🌊' },
      { name: 'Kaleshwar Temple', lat: 19.1300, lng: 77.3300, icon: '🛕' },
      { name: 'Nanded Fort', lat: 19.1400, lng: 77.3200, icon: '🏰' }
    ]
  },
  Amravati: {
    center: [20.9374, 77.7796],
    zoom: 12,
    landmarks: [
      { name: 'Ambadevi Temple', lat: 20.9350, lng: 77.7550, icon: '🛕' },
      { name: 'Chhatri Talao Lake', lat: 20.9150, lng: 77.7650, icon: '🌊' },
      { name: 'Melghat Tiger Gateway', lat: 21.2500, lng: 77.2000, icon: '🐅' },
      { name: 'Rajkamal Square', lat: 20.9300, lng: 77.7500, icon: '🏙️' }
    ]
  },
  Latur: {
    center: [18.4088, 76.5604],
    zoom: 12,
    landmarks: [
      { name: 'Siddheshwar Temple', lat: 18.4080, lng: 76.5600, icon: '🛕' },
      { name: 'Ausa Fort Base', lat: 18.2500, lng: 76.5000, icon: '🏰' },
      { name: 'Ganj Golai Market', lat: 18.4050, lng: 76.5620, icon: '🛍️' },
      { name: 'Wadwal Nagnath', lat: 18.5000, lng: 76.8000, icon: '🌿' }
    ]
  },
  Kota: {
    center: [25.2138, 75.8648],
    zoom: 12,
    landmarks: [
      { name: 'Chambal Riverfront', lat: 25.1800, lng: 75.8300, icon: '🌊' },
      { name: 'Seven Wonders Park', lat: 25.1750, lng: 75.8450, icon: '🏛️' },
      { name: 'Kota Garh Palace', lat: 25.1850, lng: 75.8350, icon: '🏰' },
      { name: 'Kotah Club District', lat: 25.2000, lng: 75.8500, icon: '🏢' }
    ]
  },
  MountAbu: {
    center: [24.5926, 72.7156],
    zoom: 12,
    landmarks: [
      { name: 'Nakki Lake Promenade', lat: 24.5920, lng: 72.7150, icon: '⛵' },
      { name: 'Dilwara Temples', lat: 24.6050, lng: 72.7230, icon: '🛕' },
      { name: 'Sunset Point', lat: 24.5850, lng: 72.7050, icon: '🌅' },
      { name: 'Guru Shikhar Base', lat: 24.6500, lng: 72.7800, icon: '🏔️' }
    ]
  },
  Bhilwara: {
    center: [25.3407, 74.6313],
    zoom: 12,
    landmarks: [
      { name: 'Harni Mahadev Temple', lat: 25.3200, lng: 74.6100, icon: '🛕' },
      { name: 'Smriti Van Park', lat: 25.3500, lng: 74.6350, icon: '🌳' },
      { name: 'Mandalgarh Fort Base', lat: 25.2000, lng: 75.1000, icon: '🏰' },
      { name: 'Love Garden', lat: 25.3450, lng: 74.6300, icon: '🌺' }
    ]
  },
  Chittorgarh: {
    center: [24.8887, 74.6269],
    zoom: 12,
    landmarks: [
      { name: 'Chittorgarh Fort Citadel', lat: 24.8880, lng: 74.6460, icon: '🏰' },
      { name: 'Vijay Stambha Tower', lat: 24.8890, lng: 74.6465, icon: '🗼' },
      { name: 'Padmini Palace', lat: 24.8800, lng: 74.6480, icon: '👑' },
      { name: 'Gaumukh Reservoir', lat: 24.8850, lng: 74.6450, icon: '🌊' }
    ]
  },
  Prayagraj: {
    center: [25.4358, 81.8463],
    zoom: 12,
    landmarks: [
      { name: 'Triveni Sangam Ghat', lat: 25.4250, lng: 81.8800, icon: '🌊' },
      { name: 'Anand Bhavan Heritage', lat: 25.4550, lng: 81.8600, icon: '🏛️' },
      { name: 'Allahabad Fort Citadel', lat: 25.4280, lng: 81.8750, icon: '🏰' },
      { name: 'Civil Lines Commercial Hub', lat: 25.4500, lng: 81.8350, icon: '🛍️' }
    ]
  },
  Ayodhya: {
    center: [26.7922, 82.1998],
    zoom: 12,
    landmarks: [
      { name: 'Ram Mandir Complex', lat: 26.7950, lng: 82.1950, icon: '🛕' },
      { name: 'Hanuman Garhi', lat: 26.7930, lng: 82.1990, icon: '🛕' },
      { name: 'Ram Ki Paudi Ghats', lat: 26.8000, lng: 82.2050, icon: '🌊' },
      { name: 'Kanak Bhawan', lat: 26.7960, lng: 82.1970, icon: '👑' }
    ]
  },
  Gorakhpur: {
    center: [26.7606, 83.3732],
    zoom: 12,
    landmarks: [
      { name: 'Gorakhnath Temple', lat: 26.7750, lng: 83.3650, icon: '🛕' },
      { name: 'Ramgarh Taal Lake Promenade', lat: 26.7450, lng: 83.4000, icon: '🌊' },
      { name: 'Gita Press Heritage', lat: 26.7550, lng: 83.3700, icon: '📚' },
      { name: 'Golghar Shopping Hub', lat: 26.7600, lng: 83.3750, icon: '🛍️' }
    ]
  },
  Mathura: {
    center: [27.4924, 77.6737],
    zoom: 12,
    landmarks: [
      { name: 'Shri Krishna Janmabhoomi', lat: 27.5050, lng: 77.6700, icon: '🛕' },
      { name: 'Vishram Ghat Yamuna', lat: 27.5020, lng: 77.6820, icon: '🌊' },
      { name: 'Dwarkadhish Temple', lat: 27.5030, lng: 77.6810, icon: '🛕' },
      { name: 'Bankey Bihari Vrindavan', lat: 27.5800, lng: 77.7000, icon: '🛕' }
    ]
  },
  Bareilly: {
    center: [28.3670, 79.4304],
    zoom: 12,
    landmarks: [
      { name: 'Alakhnath Temple', lat: 28.3750, lng: 79.4200, icon: '🛕' },
      { name: 'Trivatinath Temple', lat: 28.3600, lng: 79.4350, icon: '🛕' },
      { name: 'Phoenix United Mall', lat: 28.3500, lng: 79.4500, icon: '🛍️' },
      { name: 'Civil Lines Bareilly', lat: 28.3650, lng: 79.4280, icon: '🏢' }
    ]
  },
  Aligarh: {
    center: [27.8974, 78.0880],
    zoom: 12,
    landmarks: [
      { name: 'Aligarh Muslim University', lat: 27.9150, lng: 78.0800, icon: '🎓' },
      { name: 'Aligarh Fort Ruins', lat: 27.9250, lng: 78.0650, icon: '🏰' },
      { name: 'Center Point Hub', lat: 27.8950, lng: 78.0850, icon: '🛍️' },
      { name: 'Naqvi Park', lat: 27.9000, lng: 78.0750, icon: '🌳' }
    ]
  },
  Jhansi: {
    center: [25.4484, 78.5685],
    zoom: 12,
    landmarks: [
      { name: 'Jhansi Fort Citadel', lat: 25.4580, lng: 78.5780, icon: '🏰' },
      { name: 'Rani Mahal', lat: 25.4550, lng: 78.5800, icon: '👑' },
      { name: 'Barua Sagar Lake Base', lat: 25.3700, lng: 78.7300, icon: '🌊' },
      { name: 'Sadar Bazaar', lat: 25.4450, lng: 78.5650, icon: '🛍️' }
    ]
  },
  Meerut: {
    center: [28.9845, 77.7064],
    zoom: 12,
    landmarks: [
      { name: 'Augarnath Temple', lat: 28.9950, lng: 77.7100, icon: '🛕' },
      { name: 'Gandhi Bagh', lat: 28.9800, lng: 77.7150, icon: '🌳' },
      { name: 'Abu Lane Market', lat: 28.9850, lng: 77.7050, icon: '🛍️' },
      { name: 'Suraj Kund Park', lat: 28.9750, lng: 77.7200, icon: '🌊' }
    ]
  },
  Moradabad: {
    center: [28.8386, 78.7733],
    zoom: 12,
    landmarks: [
      { name: 'Brass Market', lat: 28.8350, lng: 78.7700, icon: '🏺' },
      { name: 'Prem Water Kingdom', lat: 28.8500, lng: 78.7500, icon: '🌊' },
      { name: 'Civil Lines Moradabad', lat: 28.8400, lng: 78.7750, icon: '🏢' },
      { name: 'Ramganga River Bank', lat: 28.8450, lng: 78.7850, icon: '🌊' }
    ]
  },
  Noida: {
    center: [28.5355, 77.3910],
    zoom: 12,
    landmarks: [
      { name: 'Mall of India Sector 18', lat: 28.5670, lng: 77.3210, icon: '🛍️' },
      { name: 'DLF Cyber Park Noida', lat: 28.6250, lng: 77.3750, icon: '🏢' },
      { name: 'Botanical Garden', lat: 28.5640, lng: 77.3340, icon: '🌳' },
      { name: 'Brahmaputra Market Sector 29', lat: 28.5680, lng: 77.3380, icon: '🍢' }
    ]
  },
  Ratlam: {
    center: [23.3315, 75.0367],
    zoom: 12,
    landmarks: [
      { name: 'Kalka Mata Temple', lat: 23.3300, lng: 75.0350, icon: '🛕' },
      { name: 'Cactus Garden', lat: 23.3500, lng: 75.0400, icon: '🌵' },
      { name: 'Station Road Sev Hub', lat: 23.3320, lng: 75.0380, icon: '🥣' },
      { name: 'Manek Chowk Ratlam', lat: 23.3310, lng: 75.0360, icon: '🛍️' }
    ]
  },
  Rewa: {
    center: [24.5362, 81.3037],
    zoom: 12,
    landmarks: [
      { name: 'Rewa Fort Citadel', lat: 24.5350, lng: 81.3000, icon: '🏰' },
      { name: 'Govindgarh Palace', lat: 24.3700, lng: 81.2900, icon: '🏛️' },
      { name: 'Mukundpur Tiger Safari', lat: 24.4200, lng: 81.2500, icon: '🐅' },
      { name: 'Purohit Talab', lat: 24.5380, lng: 81.3050, icon: '🌊' }
    ]
  },
  Sagar: {
    center: [23.8388, 78.7378],
    zoom: 12,
    landmarks: [
      { name: 'Lakha Banjara Lake', lat: 23.8350, lng: 78.7350, icon: '🌊' },
      { name: 'Dr Hari Singh Gour Univ', lat: 23.8300, lng: 78.7500, icon: '🎓' },
      { name: 'Rahatgarh Waterfalls', lat: 23.7800, lng: 78.3800, icon: '🌊' },
      { name: 'Gopal Ganj Market', lat: 23.8400, lng: 78.7400, icon: '🛍️' }
    ]
  },
  Chhindwara: {
    center: [22.0574, 78.9382],
    zoom: 12,
    landmarks: [
      { name: 'Patalkot Valley View', lat: 22.4200, lng: 78.7500, icon: '🏔️' },
      { name: 'Deogarh Fort Ruins', lat: 21.8500, lng: 78.8500, icon: '🏰' },
      { name: 'Corn Museum Zone', lat: 22.0600, lng: 78.9400, icon: '🌽' },
      { name: 'Collectorate District', lat: 22.0550, lng: 78.9350, icon: '🏛️' }
    ]
  },
  Bilaspur: {
    center: [22.0797, 82.1391],
    zoom: 12,
    landmarks: [
      { name: 'Kanan Pendari Zoo Park', lat: 22.0950, lng: 82.1050, icon: '🐅' },
      { name: 'Ratanpur Fort Base', lat: 22.3000, lng: 82.1500, icon: '🏰' },
      { name: 'Arpa Riverfront Promenade', lat: 22.0800, lng: 82.1400, icon: '🌊' },
      { name: 'Vyapar Vihar Hub', lat: 22.0750, lng: 82.1450, icon: '🛍️' }
    ]
  },
  Bhilai: {
    center: [21.2167, 81.4333],
    zoom: 12,
    landmarks: [
      { name: 'Civic Center Bhilai', lat: 21.2150, lng: 81.4300, icon: '🛍️' },
      { name: 'Maitri Bagh Zoo Park', lat: 21.1950, lng: 81.3850, icon: '🌳' },
      { name: 'Bhilai Steel Plant Gate', lat: 21.1850, lng: 81.3800, icon: '🏭' },
      { name: 'Surya Treasure Island Mall', lat: 21.2250, lng: 81.4450, icon: '🏢' }
    ]
  },
  Haridwar: {
    center: [29.9457, 78.1642],
    zoom: 12,
    landmarks: [
      { name: 'Har Ki Pauri Ghat', lat: 29.9560, lng: 78.1700, icon: '🌊' },
      { name: 'Chandi Devi Temple', lat: 29.9300, lng: 78.1800, icon: '🛕' },
      { name: 'Mansa Devi Ropeway', lat: 29.9500, lng: 78.1600, icon: '🛕' },
      { name: 'Bara Bazaar Street Market', lat: 29.9520, lng: 78.1680, icon: '🛍️' }
    ]
  },
  Kullu: {
    center: [31.9579, 77.1095],
    zoom: 12,
    landmarks: [
      { name: 'Raghunath Temple', lat: 31.9600, lng: 77.1050, icon: '🛕' },
      { name: 'Bijli Mahadev Hill Base', lat: 31.9300, lng: 77.1500, icon: '🏔️' },
      { name: 'Kullu Shawl Factory', lat: 31.9400, lng: 77.1100, icon: '🧶' },
      { name: 'Beas Riverfront', lat: 31.9550, lng: 77.1080, icon: '🌊' }
    ]
  },
  Palampur: {
    center: [32.1109, 76.5363],
    zoom: 12,
    landmarks: [
      { name: 'Palampur Tea Gardens', lat: 32.1150, lng: 76.5300, icon: '🌿' },
      { name: 'Neugal Khad Chasm', lat: 32.1250, lng: 76.5450, icon: '🌊' },
      { name: 'Tashi Jong Monastery', lat: 32.0800, lng: 76.6200, icon: '🛕' },
      { name: 'Bundla Stream Bridge', lat: 32.1200, lng: 76.5400, icon: '🌉' }
    ]
  },
  Kasauli: {
    center: [30.9013, 76.9649],
    zoom: 12,
    landmarks: [
      { name: 'Monkey Point Apex', lat: 30.8950, lng: 76.9600, icon: '🏔️' },
      { name: 'Kasauli Mall Road', lat: 30.9020, lng: 76.9650, icon: '🛍️' },
      { name: 'Christ Church Heritage', lat: 30.9015, lng: 76.9645, icon: '⛪' },
      { name: 'Gilbert Nature Trail', lat: 30.8980, lng: 76.9550, icon: '🌲' }
    ]
  },
  Kargil: {
    center: [34.5539, 76.1312],
    zoom: 12,
    landmarks: [
      { name: 'Kargil War Memorial Base', lat: 34.4200, lng: 75.7500, icon: '🛡️' },
      { name: 'Suru River Promenade', lat: 34.5500, lng: 76.1300, icon: '🌊' },
      { name: 'Drass Valley Gateway', lat: 34.4300, lng: 75.7600, icon: '🏔️' },
      { name: 'Main Bazaar Kargil', lat: 34.5540, lng: 76.1320, icon: '🛍️' }
    ]
  },
  Rudrapur: {
    center: [28.9800, 79.4000],
    zoom: 12,
    landmarks: [
      { name: 'Atariya Temple', lat: 28.9900, lng: 79.4100, icon: '🛕' },
      { name: 'Metropolis City Mall', lat: 28.9750, lng: 79.3900, icon: '🛍️' },
      { name: 'Pantnagar University Base', lat: 29.0200, lng: 79.4800, icon: '🎓' },
      { name: 'Kumaon Gateway Complex', lat: 28.9850, lng: 79.4050, icon: '🏛️' }
    ]
  },
  Dwarka: {
    center: [22.2442, 68.9685],
    zoom: 12,
    landmarks: [
      { name: 'Dwarkadhish Temple', lat: 22.2370, lng: 68.9670, icon: '🛕' },
      { name: 'Bhet Dwarka Island Ferry', lat: 22.4500, lng: 69.1000, icon: '⛵' },
      { name: 'Rukmini Devi Temple', lat: 22.2550, lng: 68.9850, icon: '🛕' },
      { name: 'Gomti Sangam Ghat', lat: 22.2350, lng: 68.9650, icon: '🌊' }
    ]
  },
  Somnath: {
    center: [20.8880, 70.4012],
    zoom: 12,
    landmarks: [
      { name: 'Somnath Temple Citadel', lat: 20.8880, lng: 70.4012, icon: '🛕' },
      { name: 'Triveni Sangam Somnath', lat: 20.8950, lng: 70.4150, icon: '🌊' },
      { name: 'Veraval Fishing Port', lat: 20.9000, lng: 70.3700, icon: '⛵' },
      { name: 'Chorwad Beach Highway', lat: 21.0200, lng: 70.2200, icon: '🏖️' }
    ]
  },
  Junagadh: {
    center: [21.5222, 70.4579],
    zoom: 12,
    landmarks: [
      { name: 'Girnar Ropeway Apex', lat: 21.5300, lng: 70.5200, icon: '🏔️' },
      { name: 'Uparkot Fort Ruins', lat: 21.5250, lng: 70.4680, icon: '🏰' },
      { name: 'Mahabat Maqbara', lat: 21.5230, lng: 70.4580, icon: '🏛️' },
      { name: 'Damodar Kund Ghats', lat: 21.5270, lng: 70.4850, icon: '🌊' }
    ]
  },
  Porbandar: {
    center: [21.6417, 69.6293],
    zoom: 12,
    landmarks: [
      { name: 'Kirti Mandir Gandhi House', lat: 21.6420, lng: 69.6010, icon: '🏛️' },
      { name: 'Porbandar Beach Promenade', lat: 21.6350, lng: 69.6000, icon: '🏖️' },
      { name: 'Harsiddhi Mata Temple', lat: 21.9000, lng: 69.2300, icon: '🛕' },
      { name: 'Chowpatty Food Court', lat: 21.6380, lng: 69.6050, icon: '🛍️' }
    ]
  },
  Pushkar: {
    center: [26.4897, 74.5511],
    zoom: 12,
    landmarks: [
      { name: 'Brahma Temple Sacred Seat', lat: 26.4880, lng: 74.5500, icon: '🛕' },
      { name: 'Pushkar Sacred Lake Ghats', lat: 26.4900, lng: 74.5520, icon: '🌊' },
      { name: 'Savitri Mata Ropeway', lat: 26.4850, lng: 74.5400, icon: '🏔️' },
      { name: 'Camel Fair Grounds', lat: 26.4950, lng: 74.5600, icon: '🐪' }
    ]
  },
  Sawaimadhopur: {
    center: [26.0006, 76.3506],
    zoom: 12,
    landmarks: [
      { name: 'Ranthambore National Park Gate', lat: 26.0150, lng: 76.5000, icon: '🐅' },
      { name: 'Ranthambore Fort Citadel', lat: 26.0200, lng: 76.4500, icon: '🏰' },
      { name: 'Trinetra Ganesha Temple', lat: 26.0220, lng: 76.4520, icon: '🛕' },
      { name: 'Surwal Lake Birding', lat: 25.9500, lng: 76.4000, icon: '🌊' }
    ]
  },
  Kottayam: {
    center: [9.5915, 76.5222],
    zoom: 12,
    landmarks: [
      { name: 'Vembanad Kumarakom Base', lat: 9.6100, lng: 76.4300, icon: '⛵' },
      { name: 'Thirunakkara Mahadeva Temple', lat: 9.5920, lng: 76.5210, icon: '🛕' },
      { name: 'Illikkal Kallu Peak Base', lat: 9.7700, lng: 76.8200, icon: '🏔️' },
      { name: 'Meenachil River Bridge', lat: 9.6000, lng: 76.5250, icon: '🌉' }
    ]
  },
  Kasaragod: {
    center: [12.5102, 74.9852],
    zoom: 12,
    landmarks: [
      { name: 'Bekal Fort Citadel', lat: 12.3920, lng: 75.0350, icon: '🏰' },
      { name: 'Ananthapura Lake Temple', lat: 12.5850, lng: 74.9800, icon: '🛕' },
      { name: 'Ranipuram Hills Gateway', lat: 12.4200, lng: 75.3500, icon: '🏔️' },
      { name: 'Chandragiri Fort Base', lat: 12.4800, lng: 74.9900, icon: '🏰' }
    ]
  },
  Kurnool: {
    center: [15.8281, 78.0373],
    zoom: 12,
    landmarks: [
      { name: 'Konda Reddy Buroju Fort', lat: 15.8300, lng: 78.0350, icon: '🏰' },
      { name: 'Orvakal Rock Garden', lat: 15.6800, lng: 78.1200, icon: '🪨' },
      { name: 'Rollapadu Sanctuary Base', lat: 15.7500, lng: 78.3700, icon: '🦩' },
      { name: 'Tungabhadra River Ghat', lat: 15.8400, lng: 78.0400, icon: '🌊' }
    ]
  },
  Anantapur: {
    center: [14.6819, 77.6006],
    zoom: 12,
    landmarks: [
      { name: 'ISKCON Temple Anantapur', lat: 14.6750, lng: 77.6100, icon: '🛕' },
      { name: 'Clock Tower Crossing', lat: 14.6820, lng: 77.6000, icon: '🗼' },
      { name: 'Lepakshi Temple Gateway', lat: 13.8000, lng: 77.6000, icon: '🛕' },
      { name: 'Penukonda Fort Base', lat: 14.0800, lng: 77.5800, icon: '🏰' }
    ]
  },
  Belgaum: {
    center: [15.8497, 74.4977],
    zoom: 12,
    landmarks: [
      { name: 'Belgaum Fort & Kamala Basti', lat: 15.8580, lng: 74.5200, icon: '🏰' },
      { name: 'Rajhansgad Yellur Fort', lat: 15.7600, lng: 74.5000, icon: '🏰' },
      { name: 'Gokak Falls Base', lat: 16.1700, lng: 74.8300, icon: '🌊' },
      { name: 'College Road Hub', lat: 15.8500, lng: 74.5050, icon: '🛍️' }
    ]
  },
  Nalgonda: {
    center: [17.0577, 79.2684],
    zoom: 12,
    landmarks: [
      { name: 'Nalgonda Fort Hill Apex', lat: 17.0600, lng: 79.2650, icon: '🏰' },
      { name: 'Nagarjuna Sagar Dam Gate', lat: 16.5700, lng: 79.3100, icon: '🌊' },
      { name: 'Pangali Temple Base', lat: 17.0400, lng: 79.2800, icon: '🛕' },
      { name: 'Clock Tower Nalgonda', lat: 17.0580, lng: 79.2680, icon: '🗼' }
    ]
  },
  Puri: {
    center: [19.8135, 85.8312],
    zoom: 12,
    landmarks: [
      { name: 'Shree Jagannath Temple', lat: 19.8050, lng: 85.8180, icon: '🛕' },
      { name: 'Puri Golden Beach Promenade', lat: 19.7980, lng: 85.8250, icon: '🏖️' },
      { name: 'Swargadwar Market', lat: 19.7950, lng: 85.8200, icon: '🛍️' },
      { name: 'Konark Sun Temple Base', lat: 19.8870, lng: 86.0940, icon: '🛕' }
    ]
  },
  Sambalpur: {
    center: [21.4669, 83.9812],
    zoom: 12,
    landmarks: [
      { name: 'Samaleswari Temple', lat: 21.4600, lng: 83.9700, icon: '🛕' },
      { name: 'Hirakud Dam Promenade', lat: 21.5300, lng: 83.8700, icon: '🌊' },
      { name: 'Lean Tower of Huma Base', lat: 21.2800, lng: 83.9800, icon: '🛕' },
      { name: 'VSSUT Burla Campus', lat: 21.5000, lng: 83.8750, icon: '🎓' }
    ]
  },
  Motihari: {
    center: [26.6469, 84.9089],
    zoom: 12,
    landmarks: [
      { name: 'George Orwell Birthplace', lat: 26.6500, lng: 84.9100, icon: '🏛️' },
      { name: 'Kesaria Stupa Base', lat: 26.3500, lng: 84.8800, icon: '🛕' },
      { name: 'Moti Jheel Lake Promenade', lat: 26.6450, lng: 84.9050, icon: '🌊' },
      { name: 'Main Market Motihari', lat: 26.6480, lng: 84.9090, icon: '🛍️' }
    ]
  },
  Silchar: {
    center: [24.8333, 92.7789],
    zoom: 12,
    landmarks: [
      { name: 'Barak Riverfront Promenade', lat: 24.8350, lng: 92.7800, icon: '🌊' },
      { name: 'Khaspur Kachari Ruins', lat: 24.7800, lng: 92.9500, icon: '🏛️' },
      { name: 'Silchar NIT Campus', lat: 24.7500, lng: 92.7900, icon: '🎓' },
      { name: 'Goldighi Shopping Mall', lat: 24.8300, lng: 92.7750, icon: '🛍️' }
    ]
  },
  Jorhat: {
    center: [26.7509, 94.2037],
    zoom: 12,
    landmarks: [
      { name: 'Tocklai Tea Research Inst', lat: 26.7450, lng: 94.2200, icon: '🌿' },
      { name: 'Majuli Ferry Nimati Ghat', lat: 26.8600, lng: 94.2400, icon: '⛵' },
      { name: 'Jorhat Gymkhana Club', lat: 26.7550, lng: 94.2100, icon: '🏛️' },
      { name: 'Garh Ali Commercial Hub', lat: 26.7500, lng: 94.2050, icon: '🛍️' }
    ]
  },
  Dimapur: {
    center: [25.9060, 93.7271],
    zoom: 12,
    landmarks: [
      { name: 'Kachari Ruins Monoliths', lat: 25.9100, lng: 93.7200, icon: '🗿' },
      { name: 'Dimapur Night Market', lat: 25.9050, lng: 93.7250, icon: '🍢' },
      { name: 'Triple Falls Gateway', lat: 25.8000, lng: 93.8500, icon: '🌊' },
      { name: 'Hong Kong Market Hub', lat: 25.9070, lng: 93.7280, icon: '🛍️' }
    ]
  },
  Diu: {
    center: [20.7144, 70.9874],
    zoom: 12,
    landmarks: [
      { name: 'Diu Fort Citadel', lat: 20.7130, lng: 70.9980, icon: '🏰' },
      { name: 'Nagoa Beach Promenade', lat: 20.7080, lng: 70.9150, icon: '🏖️' },
      { name: 'St Paul Church Heritage', lat: 20.7140, lng: 70.9900, icon: '⛪' },
      { name: 'Gangeshwar Rock Temple', lat: 20.7050, lng: 70.9700, icon: '🌊' }
    ]
  },
  Roorkee: {
    center: [29.8543, 77.8880],
    zoom: 12,
    landmarks: [
      { name: 'IIT Roorkee Main Building', lat: 29.8650, lng: 77.8950, icon: '🎓' },
      { name: 'Solani Aqueduct', lat: 29.8750, lng: 77.9100, icon: '🌊' },
      { name: 'Civil Lines Commercial Hub', lat: 29.8550, lng: 77.8900, icon: '🛍️' },
      { name: 'Roorkee Cantonment', lat: 29.8500, lng: 77.8800, icon: '🏛️' }
    ]
  },
  Solan: {
    center: [30.9084, 77.0999],
    zoom: 12,
    landmarks: [
      { name: 'Shoolini Mata Temple', lat: 30.9100, lng: 77.1050, icon: '🛕' },
      { name: 'Mushroom Research Inst', lat: 30.9200, lng: 77.0900, icon: '🍄' },
      { name: 'Solan Mall Road', lat: 30.9080, lng: 77.1000, icon: '🛍️' },
      { name: 'Mohan Shakti Park Base', lat: 30.9500, lng: 77.1200, icon: '🏛️' }
    ]
  },
  Mandi: {
    center: [31.7087, 76.9319],
    zoom: 12,
    landmarks: [
      { name: 'Bhutnath Temple', lat: 31.7100, lng: 76.9300, icon: '🛕' },
      { name: 'Rewalsar Lake Gateway', lat: 31.6300, lng: 76.8300, icon: '🌊' },
      { name: 'Victoria Suspension Bridge', lat: 31.7120, lng: 76.9350, icon: '🌉' },
      { name: 'Sunken Garden', lat: 31.7080, lng: 76.9320, icon: '🌳' }
    ]
  },
  Dalhousie: {
    center: [32.5387, 75.9710],
    zoom: 12,
    landmarks: [
      { name: 'Khajjiar Mini Switzerland', lat: 32.5450, lng: 76.0600, icon: '🌲' },
      { name: 'Subhash Chowk', lat: 32.5370, lng: 75.9700, icon: '🛍️' },
      { name: 'Gandhi Chowk Mall Road', lat: 32.5390, lng: 75.9720, icon: '🛍️' },
      { name: 'Panchpula Waterfalls', lat: 32.5300, lng: 75.9850, icon: '🌊' }
    ]
  },
  Pathankot: {
    center: [32.2643, 75.6421],
    zoom: 12,
    landmarks: [
      { name: 'Nurpur Fort Gateway', lat: 32.3000, lng: 75.9000, icon: '🏰' },
      { name: 'Mukteshwar Temple Base', lat: 32.3500, lng: 75.6500, icon: '🛕' },
      { name: 'Ranjit Sagar Dam Base', lat: 32.4300, lng: 75.7300, icon: '🌊' },
      { name: 'Main Market Pathankot', lat: 32.2650, lng: 75.6430, icon: '🛍️' }
    ]
  },
  Mehsana: {
    center: [23.5880, 72.3693],
    zoom: 12,
    landmarks: [
      { name: 'Modhera Sun Temple Gateway', lat: 23.5830, lng: 72.1330, icon: '🛕' },
      { name: 'Dudhsagar Dairy Plant', lat: 23.5900, lng: 72.3700, icon: '🥛' },
      { name: 'Toran Water Park', lat: 23.6000, lng: 72.3600, icon: '🌊' },
      { name: 'Mehsana Highway Hub', lat: 23.5850, lng: 72.3750, icon: '🚗' }
    ]
  },
  Patan: {
    center: [23.8493, 72.1266],
    zoom: 12,
    landmarks: [
      { name: 'Rani Ki Vav UNESCO Heritage', lat: 23.8580, lng: 72.1020, icon: '🏛️' },
      { name: 'Patola Weaving House', lat: 23.8500, lng: 72.1250, icon: '🧶' },
      { name: 'Sahastralinga Talav', lat: 23.8600, lng: 72.1080, icon: '🌊' },
      { name: 'Patan Fort Base', lat: 23.8480, lng: 72.1270, icon: '🏰' }
    ]
  },
  Satna: {
    center: [24.6005, 80.8322],
    zoom: 12,
    landmarks: [
      { name: 'Chitrakoot Ghats Gateway', lat: 25.1700, lng: 80.8700, icon: '🌊' },
      { name: 'Maihar Sharada Devi Base', lat: 24.2700, lng: 80.7500, icon: '🛕' },
      { name: 'Bharhut Stupa Ruins', lat: 24.4600, lng: 80.8600, icon: '🏛️' },
      { name: 'Civil Lines Satna', lat: 24.6020, lng: 80.8350, icon: '🛍️' }
    ]
  },
  Godhra: {
    center: [22.7780, 73.6144],
    zoom: 12,
    landmarks: [
      { name: 'Kanelav Lake Promenade', lat: 22.7800, lng: 73.6100, icon: '🌊' },
      { name: 'Panchmahal Collectorate', lat: 22.7750, lng: 73.6200, icon: '🏛️' },
      { name: 'Pavagadh Hill Base', lat: 22.4800, lng: 73.5300, icon: '🏔️' },
      { name: 'Station Road Godhra', lat: 22.7790, lng: 73.6150, icon: '🛍️' }
    ]
  },
  Seoni: {
    center: [22.0850, 79.5440],
    zoom: 12,
    landmarks: [
      { name: 'Pench Safari Gate (Turia)', lat: 21.6500, lng: 79.3500, icon: '🐅' },
      { name: 'Mowgli Land Monument', lat: 22.0900, lng: 79.5400, icon: '🌲' },
      { name: 'Athanor Lake', lat: 22.0800, lng: 79.5500, icon: '🌊' },
      { name: 'Main Market Seoni', lat: 22.0860, lng: 79.5450, icon: '🛍️' }
    ]
  },
  Tirupur: {
    center: [11.1085, 77.3411],
    zoom: 12,
    landmarks: [
      { name: 'Avinashi Temple', lat: 11.1900, lng: 77.2600, icon: '🛕' },
      { name: 'Tirupur Textile Park', lat: 11.1200, lng: 77.3600, icon: '🏭' },
      { name: 'Noyyal Riverfront', lat: 11.1050, lng: 77.3400, icon: '🌊' },
      { name: 'Kumaran Road Market', lat: 11.1090, lng: 77.3420, icon: '🛍️' }
    ]
  },
  Tuticorin: {
    center: [8.7642, 78.1348],
    zoom: 12,
    landmarks: [
      { name: 'Our Lady of Snows Basilica', lat: 8.7950, lng: 78.1550, icon: '⛪' },
      { name: 'Tuticorin Port Trust Gate', lat: 8.7500, lng: 78.1800, icon: '⛵' },
      { name: 'Roche Park Beach', lat: 8.7900, lng: 78.1600, icon: '🏖️' },
      { name: 'VE Road Market', lat: 8.7650, lng: 78.1350, icon: '🛍️' }
    ]
  },
  Hassan: {
    center: [13.0033, 76.1004],
    zoom: 12,
    landmarks: [
      { name: 'Belur Chennakeshava Gateway', lat: 13.1600, lng: 75.8600, icon: '🛕' },
      { name: 'Halebidu Hoysaleswara Gateway', lat: 13.2100, lng: 75.9900, icon: '🛕' },
      { name: 'Hassanamba Temple', lat: 13.0050, lng: 76.1020, icon: '🛕' },
      { name: 'BM Road Commercial Hub', lat: 13.0020, lng: 76.1000, icon: '🛍️' }
    ]
  },
  Tumkur: {
    center: [13.3379, 77.1173],
    zoom: 12,
    landmarks: [
      { name: 'Siddaganga Mutt Sacred Seat', lat: 13.3100, lng: 77.1400, icon: '🛕' },
      { name: 'Devarayanadurga Hill Peak', lat: 13.3700, lng: 77.2100, icon: '🏔️' },
      { name: 'Shivagange Temple Base', lat: 13.1700, lng: 77.2200, icon: '🛕' },
      { name: 'BH Road Thatte Idli Hub', lat: 13.3380, lng: 77.1180, icon: '🥣' }
    ]
  },
  Nagapattinam: {
    center: [10.7672, 79.8449],
    zoom: 12,
    landmarks: [
      { name: 'Velankanni Church Base', lat: 10.6800, lng: 79.8500, icon: '⛪' },
      { name: 'Nagore Dargah Base', lat: 10.8200, lng: 79.8400, icon: '🕌' },
      { name: 'Nagapattinam Beach', lat: 10.7650, lng: 79.8500, icon: '🏖️' },
      { name: 'Chola Port Monument', lat: 10.7680, lng: 79.8460, icon: '🏛️' }
    ]
  },
  Berhampur: {
    center: [19.3150, 84.7941],
    zoom: 12,
    landmarks: [
      { name: 'Gopalpur Beach Promenade', lat: 19.2600, lng: 84.9000, icon: '🏖️' },
      { name: 'Tara Tarini Temple Base', lat: 19.4900, lng: 84.9000, icon: '🛕' },
      { name: 'Silk Market Berhampur', lat: 19.3160, lng: 84.7950, icon: '🧵' },
      { name: 'Girija Square Puri Ghuguni', lat: 19.3140, lng: 84.7930, icon: '🥣' }
    ]
  },
  Kharagpur: {
    center: [22.3460, 87.2320],
    zoom: 12,
    landmarks: [
      { name: 'IIT Kharagpur Main Campus', lat: 22.3200, lng: 87.3100, icon: '🎓' },
      { name: 'Kharagpur Junction Platform', lat: 22.3450, lng: 87.2300, icon: '🚂' },
      { name: 'Hijli Memorial Camp', lat: 22.3150, lng: 87.3050, icon: '🏛️' },
      { name: 'Gole Bazaar Market', lat: 22.3470, lng: 87.2330, icon: '🛍️' }
    ]
  },
  Dibrugarh: {
    center: [27.4728, 94.9120],
    zoom: 12,
    landmarks: [
      { name: 'Bogibeel Bridge Base', lat: 27.4000, lng: 94.7500, icon: '🌉' },
      { name: 'Dibrugarh Tea Estate', lat: 27.4800, lng: 94.9200, icon: '🌿' },
      { name: 'Jalan Outdoor Stadium', lat: 27.4700, lng: 94.9100, icon: '🏟️' },
      { name: 'Chowkidinghee Market', lat: 27.4730, lng: 94.9130, icon: '🛍️' }
    ]
  },
  Tezpur: {
    center: [26.6338, 92.8000],
    zoom: 12,
    landmarks: [
      { name: 'Agnigarh Hill Park', lat: 26.6250, lng: 92.7950, icon: '🏔️' },
      { name: 'Kolia Bhomora Setu', lat: 26.6000, lng: 92.8500, icon: '🌉' },
      { name: 'Cole Park Lake', lat: 26.6350, lng: 92.8050, icon: '🌊' },
      { name: 'Tezpur Central Market', lat: 26.6340, lng: 92.8010, icon: '🛍️' }
    ]
  }

};

function isValidCoord(lat, lng) {
  const la = Number(lat);
  const lo = Number(lng);
  return (
    !Number.isNaN(la) && !Number.isNaN(lo) &&
    Number.isFinite(la) && Number.isFinite(lo) &&
    la !== 0 && lo !== 0 &&
    la >= -90 && la <= 90 &&
    lo >= -180 && lo <= 180
  );
}

export default function CityMap({
  selectedCity,
  restaurants,
  selectedRestaurant,
  onSelectRestaurant,
  selectedLandmark,
  setSelectedLandmark
}) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});
  const landmarkMarkersRef = useRef([]);
  const polylineRef = useRef(null);

  const cityConf = CITY_CONFIG[selectedCity] || CITY_CONFIG.Mumbai;
  const { center: centerCoords, zoom: cityZoom, landmarks } = cityConf;

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;
    try {
      const map = L.map(mapRef.current, {
        center: centerCoords,
        zoom: cityZoom,
        zoomControl: false,
        attributionControl: false,
        fadeAnimation: false,
        markerZoomAnimation: false,
        zoomAnimation: false,
        inertia: false
      });
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd'
      }).addTo(map);
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      mapInstanceRef.current = map;

      // Stop any animation when the container is resized (e.g. hidden -> visible CSS switch)
      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => {
          try {
            if (mapInstanceRef.current) {
              mapInstanceRef.current.stop();
              mapInstanceRef.current.invalidateSize({ animate: false });
            }
          } catch (_) {}
        });
        ro.observe(mapRef.current);
      }
    } catch (e) {
      console.warn('Map init error:', e);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // City change: reposition + swap landmarks
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    try {
      map.stop();
      map.invalidateSize({ animate: false });
      map.setView(centerCoords, cityZoom, { animate: false });
    } catch (e) {
      console.warn('setView error:', e);
    }
    landmarkMarkersRef.current.forEach((m) => { try { map.removeLayer(m); } catch (_) {} });
    landmarkMarkersRef.current = [];
    landmarks.forEach((lm) => {
      if (!isValidCoord(lm.lat, lm.lng)) return;
      try {
        const landmarkIcon = L.divIcon({
          className: 'custom-landmark-icon',
          html: `<div class="bg-slate-900/90 text-amber-300 border border-amber-500/60 shadow-lg px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 backdrop-blur hover:scale-110 transition-transform"><span>${lm.icon}</span><span class="hidden sm:inline">${lm.name}</span></div>`,
          iconSize: [120, 30],
          iconAnchor: [60, 15]
        });
        const m = L.marker([lm.lat, lm.lng], { icon: landmarkIcon }).addTo(map);
        m.bindTooltip(`<b>${lm.name}</b><br/>${selectedCity} Landmark`, { direction: 'top' });
        m.on('click', () => setSelectedLandmark(lm));
        landmarkMarkersRef.current.push(m);
      } catch (e) {
        console.warn('Landmark marker error:', e);
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCity]);

  // Update restaurant markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    Object.values(markersRef.current).forEach((m) => { try { map.removeLayer(m); } catch (_) {} });
    markersRef.current = {};
    const renderList = (() => {
      // Step 1: valid coords only
      const valid = restaurants.filter((r) => isValidCoord(r.latitude, r.longitude));

      // Step 2: name-level dedup — one entry per restaurant name (keep highest rating)
      const byName = new Map();
      for (const r of valid) {
        const key = r.name.trim().toLowerCase();
        if (!byName.has(key) || r.rating > byName.get(key).rating) {
          byName.set(key, r);
        }
      }
      const nameDeduped = Array.from(byName.values());

      // Step 3: spatial-grid dedup — snap to ~27m grid (0.00025°) — one pin per cell
      const GRID = 0.00025;
      const grid = new Map();
      for (const r of nameDeduped) {
        const cellLat = Math.round(r.latitude / GRID);
        const cellLng = Math.round(r.longitude / GRID);
        const cell = `${cellLat}:${cellLng}`;
        if (!grid.has(cell) || r.rating > grid.get(cell).rating) {
          grid.set(cell, r);
        }
      }

      return Array.from(grid.values())
        // Sort by rating descending so the best venues are shown when capped
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 350);
    })();
    renderList.forEach((rest) => {
      try {
        let pinBg = 'bg-amber-500 text-black';
        let border = 'border-amber-300';
        if (rest.rooftop) { pinBg = 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'; border = 'border-orange-300'; }
        else if (rest.rating >= 4.5) { pinBg = 'bg-gradient-to-r from-emerald-500 to-teal-400 text-black font-extrabold'; border = 'border-emerald-200'; }
        const iconHtml = `<div class="w-7 h-7 rounded-full ${pinBg} border-2 ${border} flex items-center justify-center text-[10px] font-bold shadow-md hover:scale-125 transition-transform">${rest.rating}</div>`;
        const customIcon = L.divIcon({ className: 'custom-venue-pin', html: iconHtml, iconSize: [28, 28], iconAnchor: [14, 14] });
        const marker = L.marker([Number(rest.latitude), Number(rest.longitude)], { icon: customIcon }).addTo(map);
        const popupDiv = document.createElement('div');
        popupDiv.className = 'w-64 p-3 bg-[#131927] text-white rounded-xl space-y-2';
        popupDiv.innerHTML = `
          <div class="relative h-28 w-full rounded-lg overflow-hidden mb-2">
            <img src="${rest.images[0]}" class="w-full h-full object-cover" />
            <div class="absolute top-1.5 right-1.5 bg-amber-500 text-black font-extrabold text-[10px] px-1.5 py-0.5 rounded">\u2b50 ${rest.rating}</div>
          </div>
          <h4 class="font-bold text-sm text-white line-clamp-1">${rest.name}</h4>
          <p class="text-xs text-slate-400 font-medium">\ud83d\udccd ${rest.area} (${rest.city})</p>
          <div class="flex items-center justify-between text-xs text-amber-400 font-semibold pt-1 border-t border-slate-800">
            <span>\u20b9${rest.cost} for 2</span>
            <span class="text-[10px] text-slate-400 font-normal">${rest.cuisines.slice(0,2).join(', ')}</span>
          </div>
          <button id="view-btn-${rest.id}" class="w-full mt-2 bg-amber-500 hover:bg-amber-400 text-black font-bold py-1.5 rounded-lg text-xs transition-colors flex items-center justify-center gap-1">
            <span>View Details &amp; Directions</span>
          </button>
        `;
        marker.bindPopup(popupDiv);
        marker.on('click', () => {
          onSelectRestaurant(rest);
          setTimeout(() => {
            const btn = document.getElementById(`view-btn-${rest.id}`);
            if (btn) btn.onclick = () => onSelectRestaurant(rest);
          }, 100);
        });
        markersRef.current[rest.id] = marker;
      } catch (e) {
        console.warn('Marker error:', rest.name, e);
      }
    });
  }, [restaurants, selectedCity]);

  // Fly to selected restaurant
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedRestaurant) return;
    if (!isValidCoord(selectedRestaurant.latitude, selectedRestaurant.longitude)) return;
    try {
      map.stop();
      map.invalidateSize({ animate: false });
      map.setView([Number(selectedRestaurant.latitude), Number(selectedRestaurant.longitude)], 15, { animate: false });
      const m = markersRef.current[selectedRestaurant.id];
      if (m) m.openPopup();
      if (selectedLandmark && isValidCoord(selectedLandmark.lat, selectedLandmark.lng)) {
        if (polylineRef.current) { try { map.removeLayer(polylineRef.current); } catch (_) {} }
        polylineRef.current = L.polyline(
          [[Number(selectedRestaurant.latitude), Number(selectedRestaurant.longitude)], [Number(selectedLandmark.lat), Number(selectedLandmark.lng)]],
          { color: '#f59e0b', weight: 3, dashArray: '6, 8', opacity: 0.8 }
        ).addTo(map);
      }
    } catch (e) {
      console.warn('setView/polyline error:', e);
    }
  }, [selectedRestaurant, selectedLandmark]);

  return (
    <div className="relative w-full h-full min-h-[400px]">
      <div ref={mapRef} className="w-full h-full z-10" />
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar pointer-events-auto">
        <span className="bg-black/70 backdrop-blur text-slate-300 text-[10px] font-bold px-2.5 py-1.5 rounded-lg border border-slate-800 shrink-0">
          {selectedCity} Landmarks:
        </span>
        {landmarks.map((lm) => {
          const isSelected = selectedLandmark?.name === lm.name;
          return (
            <button
              key={lm.name}
              onClick={() => setSelectedLandmark(isSelected ? null : lm)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold backdrop-blur transition-all shrink-0 flex items-center gap-1 border ${isSelected ? 'bg-amber-500 text-black border-amber-300 shadow-md font-bold' : 'bg-slate-900/80 text-slate-200 border-slate-800 hover:bg-slate-800'}`}
            >
              <span>{lm.icon}</span>
              <span>{lm.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
