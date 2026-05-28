
// ===================== DATA =====================
let VEHICLES = [
  // ===== BANGALORE =====
  // SUVs
  {id:1,  name:'BMW X5',           brand:'BMW',          type:'SUV',      emoji:'🚙',price:2700,priceUnit:'day',rating:4.9,city:'Bangalore',desc:'Premium SUV with panoramic sunroof, leather interiors, and top-notch comfort for long journeys.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'12 km/l',Insurance:'Included'}},
  {id:2,  name:'Audi Q7',          brand:'Audi',         type:'SUV',      emoji:'🚙',price:3000,priceUnit:'day',rating:4.9,city:'Bangalore',desc:'Flagship luxury SUV with quattro AWD, 7-seats and stunning interior space.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'11 km/l',Insurance:'Included'}},
  {id:3,  name:'Mahindra Thar',    brand:'Mahindra',     type:'SUV',      emoji:'🚙',price:1680,priceUnit:'day',rating:4.7,city:'Bangalore',desc:'Iconic off-roader built for adventure seekers. Conquer any terrain.',specs:{Seats:'4',Fuel:'Diesel',Transmission:'Manual',AC:'Yes',Mileage:'12 km/l',Insurance:'Included'}},
  {id:4,  name:'Toyota Fortuner',  brand:'Toyota',       type:'SUV',      emoji:'🚙',price:2100,priceUnit:'day',rating:4.8,city:'Bangalore',desc:'India\'s most popular full-size SUV — powerful, spacious, and reliable for any adventure.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'14 km/l',Insurance:'Included'}},
  {id:5,  name:'Tata Nexon EV',    brand:'Tata',         type:'SUV',      emoji:'🚙',price:1320,priceUnit:'day',rating:4.6,city:'Bangalore',desc:'Award-winning electric compact SUV with 5-star safety rating and 300km range.',specs:{Seats:'5',Fuel:'Electric',Transmission:'Automatic',AC:'Yes',Mileage:'300 km range',Insurance:'Included'}},
  {id:6,  name:'MG Hector Plus',   brand:'MG',           type:'SUV',      emoji:'🚙',price:1560,priceUnit:'day',rating:4.5,city:'Bangalore',desc:'Smart internet SUV with panoramic sunroof and premium 7-seat cabin.',specs:{Seats:'7',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'15 km/l',Insurance:'Included'}},
  // Sedans
  {id:7,  name:'Mercedes C-Class', brand:'Mercedes',     type:'Sedan',    emoji:'🚗',price:2520,priceUnit:'day',rating:4.9,city:'Bangalore',desc:'Executive sedan — refined, powerful, and luxuriously appointed for business travel.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'13 km/l',Insurance:'Included'}},
  {id:8,  name:'BMW 3 Series',     brand:'BMW',          type:'Sedan',    emoji:'🚗',price:2280,priceUnit:'day',rating:4.8,city:'Bangalore',desc:'Sporty luxury sedan with exceptional driving dynamics and premium technology.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'14 km/l',Insurance:'Included'}},
  {id:9,  name:'Honda City',       brand:'Honda',        type:'Sedan',    emoji:'🚗',price:1080,priceUnit:'day',rating:4.6,city:'Bangalore',desc:'Stylish and reliable sedan for daily commutes and weekend getaways.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'18 km/l',Insurance:'Included'}},
  {id:10, name:'Toyota Camry',     brand:'Toyota',       type:'Sedan',    emoji:'🚗',price:1920,priceUnit:'day',rating:4.7,city:'Bangalore',desc:'Premium mid-size sedan with a bold exterior, roomy cabin, and smooth hybrid powertrain.',specs:{Seats:'5',Fuel:'Hybrid',Transmission:'Automatic',AC:'Yes',Mileage:'23 km/l',Insurance:'Included'}},
  {id:11, name:'Skoda Octavia',    brand:'Skoda',        type:'Sedan',    emoji:'🚗',price:1440,priceUnit:'day',rating:4.5,city:'Bangalore',desc:'European craftsmanship meets everyday practicality in this spacious, refined sedan.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'16 km/l',Insurance:'Included'}},
  // Hatchbacks
  {id:12, name:'Maruti Swift',     brand:'Maruti',       type:'Hatchback',emoji:'🚕',price:720,priceUnit:'day',rating:4.4,city:'Bangalore',desc:'Peppy and fuel-efficient — ideal for city driving and weekend trips.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Manual',AC:'Yes',Mileage:'22 km/l',Insurance:'Included'}},
  {id:13, name:'Hyundai i20',      brand:'Hyundai',      type:'Hatchback',emoji:'🚕',price:840,priceUnit:'day',rating:4.5,city:'Bangalore',desc:'Premium hatchback with bold design and feature-packed interior for the modern driver.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  {id:14, name:'Tata Altroz',      brand:'Tata',         type:'Hatchback',emoji:'🚕',price:780,priceUnit:'day',rating:4.5,city:'Bangalore',desc:'5-star safety hatchback with premium build quality and refined ride.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Manual',AC:'Yes',Mileage:'19 km/l',Insurance:'Included'}},
  {id:15, name:'Honda Jazz',       brand:'Honda',        type:'Hatchback',emoji:'🚕',price:900,priceUnit:'day',rating:4.4,city:'Bangalore',desc:'Spacious premium hatchback with magic seats and versatile cabin for city life.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'17 km/l',Insurance:'Included'}},
  {id:16, name:'VW Polo',          brand:'Volkswagen',   type:'Hatchback',emoji:'🚕',price:960,priceUnit:'day',rating:4.5,city:'Bangalore',desc:'German-engineered city car with solid build, sporty drive and timeless style.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'18 km/l',Insurance:'Included'}},
  // Scooty
  {id:17, name:'Honda Activa 6G',  brand:'Honda',        type:'Scooty',   emoji:'🛵',price:210,priceUnit:'day',rating:4.6,city:'Bangalore',desc:'India\'s #1 scooter — easy to ride, fuel-efficient and perfect for city exploration.',specs:{Engine:'110cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'50 km/l',Insurance:'Included'}},
  {id:18, name:'TVS Jupiter',      brand:'TVS',          type:'Scooty',   emoji:'🛵',price:192,priceUnit:'day',rating:4.5,city:'Bangalore',desc:'Comfortable family scooter with extra boot space and smooth ride quality.',specs:{Engine:'110cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'52 km/l',Insurance:'Included'}},
  {id:19, name:'Suzuki Access 125',brand:'Suzuki',       type:'Scooty',   emoji:'🛵',price:228,priceUnit:'day',rating:4.5,city:'Bangalore',desc:'Premium 125cc scooter with fuel injection for effortless city rides.',specs:{Engine:'125cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'48 km/l',Insurance:'Included'}},
  {id:20, name:'Ather 450X',       brand:'Ather',        type:'Scooty',   emoji:'🛵',price:270,priceUnit:'day',rating:4.7,city:'Bangalore',desc:'Smart electric scooter with touchscreen dash and 85km real-world range.',specs:{Engine:'Electric',Fuel:'Electric',Seating:'2',Storage:'Yes',Mileage:'85 km range',Insurance:'Included'}},
  {id:21, name:'Yamaha Fascino',   brand:'Yamaha',       type:'Scooty',   emoji:'🛵',price:204,priceUnit:'day',rating:4.4,city:'Bangalore',desc:'Stylish retro scooter with silent start and Blue Core engine for best efficiency.',specs:{Engine:'113cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'55 km/l',Insurance:'Included'}},
  // Bikes
  {id:22, name:'Royal Enfield Classic 350',brand:'Royal Enfield',type:'Bike',emoji:'🏍️',price:540,priceUnit:'day',rating:4.8,city:'Bangalore',desc:'Iconic retro motorcycle with thumping engine — perfect for highway and mountain rides.',specs:{Engine:'350cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'35 km/l',Insurance:'Included'}},
  {id:23, name:'Yamaha R15 V4',    brand:'Yamaha',       type:'Bike',     emoji:'🏍️',price:720,priceUnit:'day',rating:4.7,city:'Bangalore',desc:'High-performance sports bike with aggressive styling and VVA engine tech.',specs:{Engine:'155cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'40 km/l',Insurance:'Included'}},
  {id:24, name:'KTM Duke 390',     brand:'KTM',          type:'Bike',     emoji:'🏍️',price:900,priceUnit:'day',rating:4.8,city:'Bangalore',desc:'Naked street fighter with razor-sharp handling and potent single-cylinder engine.',specs:{Engine:'390cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'30 km/l',Insurance:'Included'}},
  {id:25, name:'Bajaj Dominar 400',brand:'Bajaj',        type:'Bike',     emoji:'🏍️',price:660,priceUnit:'day',rating:4.6,city:'Bangalore',desc:'Touring naked with LED headlamps, slipper clutch and massive fuel tank.',specs:{Engine:'400cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'28 km/l',Insurance:'Included'}},
  {id:26, name:'Honda CB300R',     brand:'Honda',        type:'Bike',     emoji:'🏍️',price:780,priceUnit:'day',rating:4.6,city:'Bangalore',desc:'Neo-sports café racer with premium suspension and minimalist styling.',specs:{Engine:'286cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'32 km/l',Insurance:'Included'}},

  // ===== MUMBAI =====
  // SUVs
  {id:27, name:'Range Rover Velar',brand:'Land Rover',   type:'SUV',      emoji:'🚙',price:4800,priceUnit:'day',rating:4.9,city:'Mumbai',desc:'Ultra-premium SUV with flush door handles, floating roof and class-leading luxury.',specs:{Seats:'5',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'10 km/l',Insurance:'Included'}},
  {id:28, name:'Mercedes GLC',     brand:'Mercedes',     type:'SUV',      emoji:'🚙',price:3300,priceUnit:'day',rating:4.8,city:'Mumbai',desc:'Sophisticated luxury SUV that blends sporty design with supreme comfort.',specs:{Seats:'5',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'12 km/l',Insurance:'Included'}},
  {id:29, name:'Audi Q5',          brand:'Audi',         type:'SUV',      emoji:'🚙',price:2880,priceUnit:'day',rating:4.8,city:'Mumbai',desc:'Dynamic mid-size luxury SUV with quattro AWD and virtual cockpit.',specs:{Seats:'5',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'13 km/l',Insurance:'Included'}},
  {id:30, name:'Toyota Innova Crysta',brand:'Toyota',    type:'SUV',      emoji:'🚙',price:1500,priceUnit:'day',rating:4.7,city:'Mumbai',desc:'India\'s most trusted MPV — perfect for family road trips and outstation travel.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'15 km/l',Insurance:'Included'}},
  {id:31, name:'Hyundai Creta',    brand:'Hyundai',      type:'SUV',      emoji:'🚙',price:1200,priceUnit:'day',rating:4.6,city:'Mumbai',desc:'India\'s best-selling compact SUV with connected car tech and premium interiors.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'17 km/l',Insurance:'Included'}},
  {id:32, name:'Mahindra XUV700',  brand:'Mahindra',     type:'SUV',      emoji:'🚙',price:1680,priceUnit:'day',rating:4.7,city:'Mumbai',desc:'Feature-loaded flagship SUV with ADAS, panoramic sunroof and 7-seat luxury.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'15 km/l',Insurance:'Included'}},
  {id:33, name:'Jeep Compass',     brand:'Jeep',         type:'SUV',      emoji:'🚙',price:1800,priceUnit:'day',rating:4.6,city:'Mumbai',desc:'American off-road legacy meets Indian roads — stylish, capable and premium.',specs:{Seats:'5',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'14 km/l',Insurance:'Included'}},
  // Sedans
  {id:34, name:'Mercedes C-Class', brand:'Mercedes',     type:'Sedan',    emoji:'🚗',price:2700,priceUnit:'day',rating:4.9,city:'Mumbai',desc:'German executive luxury — pinnacle of business travel and style.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'13 km/l',Insurance:'Included'}},
  {id:35, name:'BMW 5 Series',     brand:'BMW',          type:'Sedan',    emoji:'🚗',price:3120,priceUnit:'day',rating:4.9,city:'Mumbai',desc:'The ultimate business sedan with M Sport styling and cutting-edge technology.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'12 km/l',Insurance:'Included'}},
  {id:36, name:'Honda City Hybrid',brand:'Honda',        type:'Sedan',    emoji:'🚗',price:1200,priceUnit:'day',rating:4.6,city:'Mumbai',desc:'Sophisticated hybrid sedan with e:HEV tech for outstanding fuel efficiency.',specs:{Seats:'5',Fuel:'Hybrid',Transmission:'Automatic',AC:'Yes',Mileage:'26 km/l',Insurance:'Included'}},
  {id:37, name:'Hyundai Verna',    brand:'Hyundai',      type:'Sedan',    emoji:'🚗',price:1140,priceUnit:'day',rating:4.5,city:'Mumbai',desc:'Futuristic-looking sedan with panoramic sunroof and ventilated seats.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  {id:38, name:'Maruti Ciaz',      brand:'Maruti',       type:'Sedan',    emoji:'🚗',price:900,priceUnit:'day',rating:4.3,city:'Mumbai',desc:'Spacious and fuel-efficient sedan — value for money with comfortable ride.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'21 km/l',Insurance:'Included'}},
  // Hatchbacks
  {id:39, name:'Maruti Baleno',    brand:'Maruti',       type:'Hatchback',emoji:'🚕',price:660,priceUnit:'day',rating:4.4,city:'Mumbai',desc:'Premium hatchback with HUD display and best-in-class features.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'22 km/l',Insurance:'Included'}},
  {id:40, name:'Hyundai i20',      brand:'Hyundai',      type:'Hatchback',emoji:'🚕',price:840,priceUnit:'day',rating:4.5,city:'Mumbai',desc:'Bold premium hatchback with connected features and refined ride comfort.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  {id:41, name:'Tata Altroz',      brand:'Tata',         type:'Hatchback',emoji:'🚕',price:780,priceUnit:'day',rating:4.5,city:'Mumbai',desc:'5-star safety hatchback with aircraft-inspired interior and strong build.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Manual',AC:'Yes',Mileage:'19 km/l',Insurance:'Included'}},
  {id:42, name:'VW Polo',          brand:'Volkswagen',   type:'Hatchback',emoji:'🚕',price:960,priceUnit:'day',rating:4.5,city:'Mumbai',desc:'German-crafted city hatch — solid, fun to drive and timelessly styled.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'18 km/l',Insurance:'Included'}},
  // Scooty
  {id:43, name:'Honda Activa 6G',  brand:'Honda',        type:'Scooty',   emoji:'🛵',price:210,priceUnit:'day',rating:4.6,city:'Mumbai',desc:'India\'s #1 scooter — perfect for navigating Mumbai\'s busy streets.',specs:{Engine:'110cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'50 km/l',Insurance:'Included'}},
  {id:44, name:'TVS NTorq 125',    brand:'TVS',          type:'Scooty',   emoji:'🛵',price:252,priceUnit:'day',rating:4.6,city:'Mumbai',desc:'Sport-inspired connected scooter with smartphone integration and sporty stance.',specs:{Engine:'125cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'45 km/l',Insurance:'Included'}},
  {id:45, name:'Ola S1 Pro',       brand:'Ola',          type:'Scooty',   emoji:'🛵',price:288,priceUnit:'day',rating:4.7,city:'Mumbai',desc:'Next-gen electric scooter with 181km range and hyper mode for Mumbai commutes.',specs:{Engine:'Electric',Fuel:'Electric',Seating:'2',Storage:'Yes',Mileage:'181 km range',Insurance:'Included'}},
  {id:46, name:'Suzuki Burgman',   brand:'Suzuki',       type:'Scooty',   emoji:'🛵',price:240,priceUnit:'day',rating:4.4,city:'Mumbai',desc:'Maxi-scooter with premium ergonomics and ample underseat storage.',specs:{Engine:'125cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'46 km/l',Insurance:'Included'}},
  // Bikes
  {id:47, name:'Royal Enfield Meteor 350',brand:'Royal Enfield',type:'Bike',emoji:'🏍️',price:570,priceUnit:'day',rating:4.7,city:'Mumbai',desc:'Modern classic roadster with stellar navigation and comfort for long highway rides.',specs:{Engine:'350cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'36 km/l',Insurance:'Included'}},
  {id:48, name:'KTM 200 Duke',     brand:'KTM',          type:'Bike',     emoji:'🏍️',price:660,priceUnit:'day',rating:4.6,city:'Mumbai',desc:'Lightweight and agile street fighter — perfect for weaving through Mumbai traffic.',specs:{Engine:'200cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'35 km/l',Insurance:'Included'}},
  {id:49, name:'Bajaj Pulsar NS200',brand:'Bajaj',       type:'Bike',     emoji:'🏍️',price:540,priceUnit:'day',rating:4.5,city:'Mumbai',desc:'Naked street fighter with liquid-cooled engine and twin-pod instrument cluster.',specs:{Engine:'200cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'33 km/l',Insurance:'Included'}},
  {id:50, name:'Honda CB500F',     brand:'Honda',        type:'Bike',     emoji:'🏍️',price:840,priceUnit:'day',rating:4.7,city:'Mumbai',desc:'Mid-size naked bike with smooth parallel-twin engine for highway touring.',specs:{Engine:'471cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'28 km/l',Insurance:'Included'}},
  // Boats
  {id:51, name:'Speedboat Blaze',  brand:'Sea Eagle',    type:'Boat',     emoji:'⛵',price:4800,priceUnit:'day',rating:4.8,city:'Mumbai',desc:'High-speed motorboat for Mumbai harbour sightseeing and water sports adventures.',specs:{Capacity:'6 persons',Speed:'45 knots',AC:'No',Crew:'Included',Fuel:'Petrol',Insurance:'Included'}},

  // ===== DELHI =====
  // SUVs
  {id:52, name:'BMW X7',           brand:'BMW',          type:'SUV',      emoji:'🚙',price:5400,priceUnit:'day',rating:5.0,city:'Delhi',desc:'BMW\'s flagship 7-seater SUV with opulent interiors and effortless power.',specs:{Seats:'7',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'10 km/l',Insurance:'Included'}},
  {id:53, name:'Mercedes GLS',     brand:'Mercedes',     type:'SUV',      emoji:'🚙',price:5100,priceUnit:'day',rating:4.9,city:'Delhi',desc:'The S-Class of SUVs — massive, luxurious, and supremely capable.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'11 km/l',Insurance:'Included'}},
  {id:54, name:'Toyota Fortuner',  brand:'Toyota',       type:'SUV',      emoji:'🚙',price:2100,priceUnit:'day',rating:4.8,city:'Delhi',desc:'Commanding road presence with ladder-frame chassis and 4WD capability.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'14 km/l',Insurance:'Included'}},
  {id:55, name:'Hyundai Creta',    brand:'Hyundai',      type:'SUV',      emoji:'🚙',price:1200,priceUnit:'day',rating:4.6,city:'Delhi',desc:'India\'s favourite compact SUV with panoramic sunroof and ADAS features.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'17 km/l',Insurance:'Included'}},
  {id:56, name:'Mahindra XUV700',  brand:'Mahindra',     type:'SUV',      emoji:'🚙',price:1680,priceUnit:'day',rating:4.7,city:'Delhi',desc:'Tech-loaded 7-seater SUV with dual-zone climate and ADAS suite.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'15 km/l',Insurance:'Included'}},
  {id:57, name:'Jeep Wrangler',    brand:'Jeep',         type:'SUV',      emoji:'🚙',price:3000,priceUnit:'day',rating:4.8,city:'Delhi',desc:'Legendary off-road icon — removable roof, trail-rated 4x4 system, zero compromises.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'9 km/l',Insurance:'Included'}},
  // Sedans
  {id:58, name:'Audi A6',          brand:'Audi',         type:'Sedan',    emoji:'🚗',price:3300,priceUnit:'day',rating:4.9,city:'Delhi',desc:'Sophisticated executive sedan with progressive design and quattro performance.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'12 km/l',Insurance:'Included'}},
  {id:59, name:'BMW 7 Series',     brand:'BMW',          type:'Sedan',    emoji:'🚗',price:5700,priceUnit:'day',rating:5.0,city:'Delhi',desc:'The pinnacle of automotive luxury — rear-seat entertainment, massage seats, and more.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'10 km/l',Insurance:'Included'}},
  {id:60, name:'Honda City',       brand:'Honda',        type:'Sedan',    emoji:'🚗',price:1080,priceUnit:'day',rating:4.6,city:'Delhi',desc:'Stylish mid-size sedan with large boot, connected features and refined drive.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'18 km/l',Insurance:'Included'}},
  {id:61, name:'Hyundai Verna',    brand:'Hyundai',      type:'Sedan',    emoji:'🚗',price:1140,priceUnit:'day',rating:4.5,city:'Delhi',desc:'Futuristic C-segment sedan with ventilated seats and 10.25" touchscreen.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  {id:62, name:'Toyota Camry',     brand:'Toyota',       type:'Sedan',    emoji:'🚗',price:1920,priceUnit:'day',rating:4.7,city:'Delhi',desc:'Hybrid executive sedan — whisper-quiet cabin, powerful and supremely fuel efficient.',specs:{Seats:'5',Fuel:'Hybrid',Transmission:'Automatic',AC:'Yes',Mileage:'23 km/l',Insurance:'Included'}},
  // Hatchbacks
  {id:63, name:'Maruti Swift',     brand:'Maruti',       type:'Hatchback',emoji:'🚕',price:660,priceUnit:'day',rating:4.4,city:'Delhi',desc:'Peppy hatchback loved by millions — nimble, fuel-efficient and fun to drive.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'22 km/l',Insurance:'Included'}},
  {id:64, name:'Tata Punch',       brand:'Tata',         type:'Hatchback',emoji:'🚕',price:720,priceUnit:'day',rating:4.5,city:'Delhi',desc:'Micro-SUV styled hatchback with 5-star safety and SUV-like stance.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  {id:65, name:'Renault Kwid',     brand:'Renault',      type:'Hatchback',emoji:'🚕',price:540,priceUnit:'day',rating:4.2,city:'Delhi',desc:'Budget-friendly hatchback with SUV design elements and frugal engine.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Manual',AC:'Yes',Mileage:'25 km/l',Insurance:'Included'}},
  {id:66, name:'VW Polo',          brand:'Volkswagen',   type:'Hatchback',emoji:'🚕',price:960,priceUnit:'day',rating:4.5,city:'Delhi',desc:'German build quality in a compact city car — solid, well-equipped and fun.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'18 km/l',Insurance:'Included'}},
  // Scooty
  {id:67, name:'Honda Activa 6G',  brand:'Honda',        type:'Scooty',   emoji:'🛵',price:210,priceUnit:'day',rating:4.6,city:'Delhi',desc:'Easy city riding — smooth, reliable and the most popular scooter in India.',specs:{Engine:'110cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'50 km/l',Insurance:'Included'}},
  {id:68, name:'TVS Jupiter 125',  brand:'TVS',          type:'Scooty',   emoji:'🛵',price:228,priceUnit:'day',rating:4.5,city:'Delhi',desc:'Feature-loaded 125cc scooter with Bluetooth and USB charging.',specs:{Engine:'125cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'50 km/l',Insurance:'Included'}},
  {id:69, name:'Yamaha Aerox 155', brand:'Yamaha',       type:'Scooty',   emoji:'🛵',price:312,priceUnit:'day',rating:4.7,city:'Delhi',desc:'Maxi-scooter with VVA engine — the fastest scooter on Indian roads.',specs:{Engine:'155cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'40 km/l',Insurance:'Included'}},
  // Bikes
  {id:70, name:'Royal Enfield Himalayan',brand:'Royal Enfield',type:'Bike',emoji:'🏍️',price:600,priceUnit:'day',rating:4.7,city:'Delhi',desc:'Built for adventure touring — explore Delhi to Ladakh and beyond.',specs:{Engine:'411cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'30 km/l',Insurance:'Included'}},
  {id:71, name:'KTM Duke 390',     brand:'KTM',          type:'Bike',     emoji:'🏍️',price:900,priceUnit:'day',rating:4.8,city:'Delhi',desc:'Lightweight naked with TFT dash, quickshifter and 44 horsepower.',specs:{Engine:'390cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'30 km/l',Insurance:'Included'}},
  {id:72, name:'Triumph Speed 400',brand:'Triumph',      type:'Bike',     emoji:'🏍️',price:960,priceUnit:'day',rating:4.8,city:'Delhi',desc:'British-bred modern classic with retro styling and punchy 400cc engine.',specs:{Engine:'400cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'32 km/l',Insurance:'Included'}},
  {id:73, name:'Yamaha MT-15',     brand:'Yamaha',       type:'Bike',     emoji:'🏍️',price:660,priceUnit:'day',rating:4.6,city:'Delhi',desc:'Dark side of Japan — hyper naked street fighter with aggressive torque.',specs:{Engine:'155cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'40 km/l',Insurance:'Included'}},

  // ===== HYDERABAD =====
  // SUVs
  {id:74, name:'Tata Nexon EV',    brand:'Tata',         type:'SUV',      emoji:'🚙',price:1320,priceUnit:'day',rating:4.6,city:'Hyderabad',desc:'Zero-emission compact SUV with 300km range — perfect for Hyderabad city drives.',specs:{Seats:'5',Fuel:'Electric',Transmission:'Automatic',AC:'Yes',Mileage:'300 km range',Insurance:'Included'}},
  {id:75, name:'Hyundai Creta',    brand:'Hyundai',      type:'SUV',      emoji:'🚙',price:1200,priceUnit:'day',rating:4.6,city:'Hyderabad',desc:'Feature-rich compact SUV with panoramic sunroof and connected car tech.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'17 km/l',Insurance:'Included'}},
  {id:76, name:'Audi Q3',          brand:'Audi',         type:'SUV',      emoji:'🚙',price:2520,priceUnit:'day',rating:4.7,city:'Hyderabad',desc:'Entry-level luxury SUV with premium Audi MMI, virtual cockpit and quattro traction.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'14 km/l',Insurance:'Included'}},
  {id:77, name:'Mahindra Thar',    brand:'Mahindra',     type:'SUV',      emoji:'🚙',price:1680,priceUnit:'day',rating:4.7,city:'Hyderabad',desc:'Rugged off-roader that turns heads everywhere. Weekend adventurer\'s dream.',specs:{Seats:'4',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'12 km/l',Insurance:'Included'}},
  {id:78, name:'MG Astor',         brand:'MG',           type:'SUV',      emoji:'🚙',price:1320,priceUnit:'day',rating:4.5,city:'Hyderabad',desc:'AI-powered SUV with built-in artificial intelligence assistant and ADAS.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'16 km/l',Insurance:'Included'}},
  // Sedans
  {id:79, name:'Mercedes E-Class', brand:'Mercedes',     type:'Sedan',    emoji:'🚗',price:3600,priceUnit:'day',rating:4.9,city:'Hyderabad',desc:'Business class on four wheels — widescreen cockpit, air suspension and elegance.',specs:{Seats:'5',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'13 km/l',Insurance:'Included'}},
  {id:80, name:'Honda City',       brand:'Honda',        type:'Sedan',    emoji:'🚗',price:1080,priceUnit:'day',rating:4.6,city:'Hyderabad',desc:'Perennial bestseller with lane-watch camera, wireless Android Auto and large boot.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'18 km/l',Insurance:'Included'}},
  {id:81, name:'Toyota Camry',     brand:'Toyota',       type:'Sedan',    emoji:'🚗',price:1920,priceUnit:'day',rating:4.7,city:'Hyderabad',desc:'Self-charging hybrid with a dramatic exterior and whisper-quiet powertrain.',specs:{Seats:'5',Fuel:'Hybrid',Transmission:'Automatic',AC:'Yes',Mileage:'23 km/l',Insurance:'Included'}},
  {id:82, name:'Skoda Slavia',     brand:'Skoda',        type:'Sedan',    emoji:'🚗',price:1200,priceUnit:'day',rating:4.5,city:'Hyderabad',desc:'European-designed mid-size sedan with spacious rear and 1.5 TSI power.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'19 km/l',Insurance:'Included'}},
  // Hatchbacks
  {id:83, name:'Maruti Swift',     brand:'Maruti',       type:'Hatchback',emoji:'🚕',price:660,priceUnit:'day',rating:4.4,city:'Hyderabad',desc:'Lightweight city hatchback with swift handling and excellent fuel economy.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'22 km/l',Insurance:'Included'}},
  {id:84, name:'Hyundai i20',      brand:'Hyundai',      type:'Hatchback',emoji:'🚕',price:840,priceUnit:'day',rating:4.5,city:'Hyderabad',desc:'Loaded premium hatch with 10.25" touchscreen and Bose sound system.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  {id:85, name:'Tata Altroz',      brand:'Tata',         type:'Hatchback',emoji:'🚕',price:780,priceUnit:'day',rating:4.5,city:'Hyderabad',desc:'Safest hatchback in India — 5-star rating and premium cabin quality.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Manual',AC:'Yes',Mileage:'19 km/l',Insurance:'Included'}},
  // Scooty
  {id:86, name:'Honda Activa 6G',  brand:'Honda',        type:'Scooty',   emoji:'🛵',price:210,priceUnit:'day',rating:4.6,city:'Hyderabad',desc:'Everyday city scooter — smooth, reliable and perfect for Hyderabad roads.',specs:{Engine:'110cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'50 km/l',Insurance:'Included'}},
  {id:87, name:'Ather 450X',       brand:'Ather',        type:'Scooty',   emoji:'🛵',price:270,priceUnit:'day',rating:4.7,city:'Hyderabad',desc:'Smart electric scooter with OTA updates and touchscreen — made in Bangalore.',specs:{Engine:'Electric',Fuel:'Electric',Seating:'2',Storage:'Yes',Mileage:'85 km range',Insurance:'Included'}},
  {id:88, name:'TVS NTorq 125',    brand:'TVS',          type:'Scooty',   emoji:'🛵',price:252,priceUnit:'day',rating:4.6,city:'Hyderabad',desc:'Sport scooter with SmartXonnect Bluetooth and race-tuned suspension.',specs:{Engine:'125cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'45 km/l',Insurance:'Included'}},
  // Bikes
  {id:89, name:'Royal Enfield Classic 350',brand:'Royal Enfield',type:'Bike',emoji:'🏍️',price:540,priceUnit:'day',rating:4.8,city:'Hyderabad',desc:'Thumping single-cylinder retro motorcycle for weekend highway rides.',specs:{Engine:'350cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'35 km/l',Insurance:'Included'}},
  {id:90, name:'Bajaj Dominar 400',brand:'Bajaj',        type:'Bike',     emoji:'🏍️',price:660,priceUnit:'day',rating:4.6,city:'Hyderabad',desc:'Tourer-naked with huge 43L tank, slipper clutch and 40HP engine.',specs:{Engine:'400cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'28 km/l',Insurance:'Included'}},
  {id:91, name:'Yamaha R15 V4',    brand:'Yamaha',       type:'Bike',     emoji:'🏍️',price:720,priceUnit:'day',rating:4.7,city:'Hyderabad',desc:'Race-bred sports bike with Deltabox frame and traction control.',specs:{Engine:'155cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'40 km/l',Insurance:'Included'}},

  // ===== CHENNAI =====
  // SUVs
  {id:92, name:'Toyota Fortuner Legender',brand:'Toyota',type:'SUV',     emoji:'🚙',price:2280,priceUnit:'day',rating:4.8,city:'Chennai',desc:'Bold-looking Fortuner Legender with bi-LED lights and premium black chrome package.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'14 km/l',Insurance:'Included'}},
  {id:93, name:'Hyundai Tucson',   brand:'Hyundai',      type:'SUV',      emoji:'🚙',price:1920,priceUnit:'day',rating:4.7,city:'Chennai',desc:'Stunning parametric design with HTRAC AWD and full ADAS safety suite.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'15 km/l',Insurance:'Included'}},
  {id:94, name:'Tata Safari',      brand:'Tata',         type:'SUV',      emoji:'🚙',price:1500,priceUnit:'day',rating:4.6,city:'Chennai',desc:'7-seater flagship SUV with panoramic sunroof, JBL audio and ADAS tech.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'16 km/l',Insurance:'Included'}},
  {id:95, name:'Kia Seltos',       brand:'Kia',          type:'SUV',      emoji:'🚙',price:1380,priceUnit:'day',rating:4.6,city:'Chennai',desc:'Korean design powerhouse with Bose audio, panoramic sunroof and turbo power.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'16 km/l',Insurance:'Included'}},
  {id:96, name:'MG Hector',        brand:'MG',           type:'SUV',      emoji:'🚙',price:1320,priceUnit:'day',rating:4.5,city:'Chennai',desc:'India\'s first internet SUV with 10.4" touchscreen and panoramic sunroof.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'15 km/l',Insurance:'Included'}},
  // Sedans
  {id:97, name:'BMW 3 Series',     brand:'BMW',          type:'Sedan',    emoji:'🚗',price:2280,priceUnit:'day',rating:4.8,city:'Chennai',desc:'The driver\'s sedan — rear-wheel drive, 258hp and perfect 50:50 weight balance.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'14 km/l',Insurance:'Included'}},
  {id:98, name:'Honda City Hybrid',brand:'Honda',        type:'Sedan',    emoji:'🚗',price:1200,priceUnit:'day',rating:4.6,city:'Chennai',desc:'Hybrid tech from Honda — 26.5 km/l in city, smooth and refined for Chennai roads.',specs:{Seats:'5',Fuel:'Hybrid',Transmission:'Automatic',AC:'Yes',Mileage:'26 km/l',Insurance:'Included'}},
  {id:99, name:'Hyundai Verna',    brand:'Hyundai',      type:'Sedan',    emoji:'🚗',price:1140,priceUnit:'day',rating:4.5,city:'Chennai',desc:'Bold sedan with sunroof, ventilated seats and 6 airbags as standard.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  {id:100,name:'Toyota Camry',     brand:'Toyota',       type:'Sedan',    emoji:'🚗',price:1920,priceUnit:'day',rating:4.7,city:'Chennai',desc:'Prestige hybrid for the eco-conscious executive — silent, spacious and stunning.',specs:{Seats:'5',Fuel:'Hybrid',Transmission:'Automatic',AC:'Yes',Mileage:'23 km/l',Insurance:'Included'}},
  // Hatchbacks
  {id:101,name:'Maruti Baleno',    brand:'Maruti',       type:'Hatchback',emoji:'🚕',price:660,priceUnit:'day',rating:4.4,city:'Chennai',desc:'HUD-equipped premium hatchback with heads-up display and connected features.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'22 km/l',Insurance:'Included'}},
  {id:102,name:'Hyundai Grand i10 Nios',brand:'Hyundai', type:'Hatchback',emoji:'🚕',price:600,priceUnit:'day',rating:4.3,city:'Chennai',desc:'Feature-packed compact hatch ideal for Chennai city commutes and errands.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Manual',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  {id:103,name:'Tata Punch',       brand:'Tata',         type:'Hatchback',emoji:'🚕',price:720,priceUnit:'day',rating:4.5,city:'Chennai',desc:'Micro-SUV-styled hatchback with 5-star GNCAP safety and ground clearance.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  // Scooty
  {id:104,name:'TVS Jupiter 125',  brand:'TVS',          type:'Scooty',   emoji:'🛵',price:228,priceUnit:'day',rating:4.5,city:'Chennai',desc:'Feature-loaded scooter from Chennai\'s own TVS Motors. Best-in-class boot space.',specs:{Engine:'125cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'50 km/l',Insurance:'Included'}},
  {id:105,name:'Honda Activa 6G',  brand:'Honda',        type:'Scooty',   emoji:'🛵',price:210,priceUnit:'day',rating:4.6,city:'Chennai',desc:'Timeless scooter — smooth, dependable and the most trusted in India.',specs:{Engine:'110cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'50 km/l',Insurance:'Included'}},
  {id:106,name:'Ola S1 Air',       brand:'Ola',          type:'Scooty',   emoji:'🛵',price:252,priceUnit:'day',rating:4.5,city:'Chennai',desc:'Affordable electric scooter with 101km range and reverse mode.',specs:{Engine:'Electric',Fuel:'Electric',Seating:'2',Storage:'Yes',Mileage:'101 km range',Insurance:'Included'}},
  // Bikes
  {id:107,name:'Royal Enfield Bullet 350',brand:'Royal Enfield',type:'Bike',emoji:'🏍️',price:510,priceUnit:'day',rating:4.7,city:'Chennai',desc:'The original thumper — 75 years of heritage distilled into raw motorcycle soul.',specs:{Engine:'350cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'37 km/l',Insurance:'Included'}},
  {id:108,name:'Honda CB300R',     brand:'Honda',        type:'Bike',     emoji:'🏍️',price:780,priceUnit:'day',rating:4.6,city:'Chennai',desc:'Neo-sports café with USD forks, radial brakes and minimal neo-retro aesthetics.',specs:{Engine:'286cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'32 km/l',Insurance:'Included'}},
  {id:109,name:'Bajaj Pulsar 150', brand:'Bajaj',        type:'Bike',     emoji:'🏍️',price:420,priceUnit:'day',rating:4.3,city:'Chennai',desc:'India\'s favourite sports commuter — affordable, reliable and easy to ride.',specs:{Engine:'150cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'45 km/l',Insurance:'Included'}},

  // ===== PUNE =====
  // SUVs
  {id:110,name:'Mercedes GLE',     brand:'Mercedes',     type:'SUV',      emoji:'🚙',price:4200,priceUnit:'day',rating:4.9,city:'Pune',desc:'The ultimate expression of Mercedes SUV luxury — coupe-like profile and air suspension.',specs:{Seats:'5',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'11 km/l',Insurance:'Included'}},
  {id:111,name:'BMW X3',           brand:'BMW',          type:'SUV',      emoji:'🚙',price:2880,priceUnit:'day',rating:4.8,city:'Pune',desc:'Sports activity vehicle with xDrive AWD and M Sport package — dynamic and premium.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'13 km/l',Insurance:'Included'}},
  {id:112,name:'Jeep Compass',     brand:'Jeep',         type:'SUV',      emoji:'🚙',price:1800,priceUnit:'day',rating:4.6,city:'Pune',desc:'Trail rated compact SUV — perfect for Pune\'s hills and weekend Mahabaleshwar trips.',specs:{Seats:'5',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'14 km/l',Insurance:'Included'}},
  {id:113,name:'Kia Seltos',       brand:'Kia',          type:'SUV',      emoji:'🚙',price:1380,priceUnit:'day',rating:4.6,city:'Pune',desc:'Best-in-segment features, Bose audio and bold Korean styling.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'16 km/l',Insurance:'Included'}},
  {id:114,name:'Mahindra Scorpio-N',brand:'Mahindra',    type:'SUV',      emoji:'🚙',price:1560,priceUnit:'day',rating:4.6,city:'Pune',desc:'New-gen Scorpio with monocoque chassis, ADAS and best-in-class ground clearance.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'15 km/l',Insurance:'Included'}},
  // Sedans
  {id:115,name:'Audi A4',          brand:'Audi',         type:'Sedan',    emoji:'🚗',price:2700,priceUnit:'day',rating:4.8,city:'Pune',desc:'Quattro-powered executive sedan with virtual cockpit and Matrix LED headlights.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'13 km/l',Insurance:'Included'}},
  {id:116,name:'Honda City',       brand:'Honda',        type:'Sedan',    emoji:'🚗',price:1080,priceUnit:'day',rating:4.6,city:'Pune',desc:'Trusted mid-size sedan for business and leisure — spacious boot and refined ride.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'18 km/l',Insurance:'Included'}},
  {id:117,name:'Skoda Octavia',    brand:'Skoda',        type:'Sedan',    emoji:'🚗',price:1440,priceUnit:'day',rating:4.5,city:'Pune',desc:'European premium mid-sizer with massive 600L boot and 190hp turbocharged engine.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'16 km/l',Insurance:'Included'}},
  {id:118,name:'Toyota Yaris',     brand:'Toyota',       type:'Sedan',    emoji:'🚗',price:1020,priceUnit:'day',rating:4.4,city:'Pune',desc:'Comfortable sedan with 7 airbags, ventilated seats and cruise control.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'17 km/l',Insurance:'Included'}},
  // Hatchbacks
  {id:119,name:'VW Polo',          brand:'Volkswagen',   type:'Hatchback',emoji:'🚕',price:960,priceUnit:'day',rating:4.5,city:'Pune',desc:'German precision in a compact package — solid, fun and well-built.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'18 km/l',Insurance:'Included'}},
  {id:120,name:'Hyundai i20',      brand:'Hyundai',      type:'Hatchback',emoji:'🚕',price:840,priceUnit:'day',rating:4.5,city:'Pune',desc:'Feature-rich premium hatch with dual-screen setup and Bose audio.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  {id:121,name:'Maruti Baleno',    brand:'Maruti',       type:'Hatchback',emoji:'🚕',price:660,priceUnit:'day',rating:4.4,city:'Pune',desc:'HUD-equipped hatchback with wireless Android Auto and large cabin.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'22 km/l',Insurance:'Included'}},
  // Scooty
  {id:122,name:'Honda Activa 6G',  brand:'Honda',        type:'Scooty',   emoji:'🛵',price:210,priceUnit:'day',rating:4.6,city:'Pune',desc:'Smooth, reliable and perfect for Pune\'s roads and hilly terrain.',specs:{Engine:'110cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'50 km/l',Insurance:'Included'}},
  {id:123,name:'Ather 450X',       brand:'Ather',        type:'Scooty',   emoji:'🛵',price:270,priceUnit:'day',rating:4.7,city:'Pune',desc:'Fastest electric scooter in India with 0-40 in 3.3 seconds and smart nav.',specs:{Engine:'Electric',Fuel:'Electric',Seating:'2',Storage:'Yes',Mileage:'85 km range',Insurance:'Included'}},
  {id:124,name:'TVS NTorq 125',    brand:'TVS',          type:'Scooty',   emoji:'🛵',price:252,priceUnit:'day',rating:4.6,city:'Pune',desc:'Sports-inspired scooter with SmartXonnect and race-tuned ride.',specs:{Engine:'125cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'45 km/l',Insurance:'Included'}},
  // Bikes
  {id:125,name:'KTM Adventure 390',brand:'KTM',          type:'Bike',     emoji:'🏍️',price:1080,priceUnit:'day',rating:4.9,city:'Pune',desc:'Born to explore — WP suspension, TFT display and Cornering ABS for the Sahyadris.',specs:{Engine:'390cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'28 km/l',Insurance:'Included'}},
  {id:126,name:'Royal Enfield Interceptor 650',brand:'Royal Enfield',type:'Bike',emoji:'🏍️',price:840,priceUnit:'day',rating:4.8,city:'Pune',desc:'650cc twin-cylinder café racer with buttery smooth power and stunning retro looks.',specs:{Engine:'650cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'25 km/l',Insurance:'Included'}},
  {id:127,name:'Triumph Trident 660',brand:'Triumph',    type:'Bike',     emoji:'🏍️',price:1080,priceUnit:'day',rating:4.8,city:'Pune',desc:'Triple-cylinder Triumph thrill in a nimble naked package. Pure British character.',specs:{Engine:'660cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'22 km/l',Insurance:'Included'}},

  // ===== GOA =====
  // SUVs
  {id:128,name:'Mahindra Thar',    brand:'Mahindra',     type:'SUV',      emoji:'🚙',price:1800,priceUnit:'day',rating:4.9,city:'Goa',desc:'Beach-ready open-top adventure SUV — the most iconic way to explore Goa.',specs:{Seats:'4',Fuel:'Diesel',Transmission:'Manual',AC:'No',Mileage:'12 km/l',Insurance:'Included'}},
  {id:129,name:'Jeep Wrangler',    brand:'Jeep',         type:'SUV',      emoji:'🚙',price:3300,priceUnit:'day',rating:4.8,city:'Goa',desc:'Removable doors, fold-down windshield — the ultimate Goa cruising experience.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'9 km/l',Insurance:'Included'}},
  {id:130,name:'Toyota Fortuner',  brand:'Toyota',       type:'SUV',      emoji:'🚙',price:2100,priceUnit:'day',rating:4.7,city:'Goa',desc:'Premium full-size SUV for comfortable outstation trips from Goa.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'14 km/l',Insurance:'Included'}},
  {id:131,name:'Hyundai Creta',    brand:'Hyundai',      type:'SUV',      emoji:'🚙',price:1320,priceUnit:'day',rating:4.6,city:'Goa',desc:'Stylish compact SUV — great for cruising Goa\'s coastal roads and temples.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'17 km/l',Insurance:'Included'}},
  // Sedans
  {id:132,name:'Honda City',       brand:'Honda',        type:'Sedan',    emoji:'🚗',price:1080,priceUnit:'day',rating:4.5,city:'Goa',desc:'Smooth, air-conditioned comfort for exploring Goa in style.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'18 km/l',Insurance:'Included'}},
  {id:133,name:'Maruti Ciaz',      brand:'Maruti',       type:'Sedan',    emoji:'🚗',price:900,priceUnit:'day',rating:4.3,city:'Goa',desc:'Spacious and comfortable — perfect for a family road trip across Goa.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'21 km/l',Insurance:'Included'}},
  // Hatchbacks
  {id:134,name:'Maruti Swift',     brand:'Maruti',       type:'Hatchback',emoji:'🚕',price:660,priceUnit:'day',rating:4.4,city:'Goa',desc:'Nimble city hatch — easy to park at Goa\'s beach shacks and markets.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Manual',AC:'Yes',Mileage:'22 km/l',Insurance:'Included'}},
  {id:135,name:'Renault Kwid',     brand:'Renault',      type:'Hatchback',emoji:'🚕',price:540,priceUnit:'day',rating:4.2,city:'Goa',desc:'Budget-friendly option for exploring Goa on a shoestring.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Manual',AC:'Yes',Mileage:'25 km/l',Insurance:'Included'}},
  {id:136,name:'Hyundai i10',      brand:'Hyundai',      type:'Hatchback',emoji:'🚕',price:600,priceUnit:'day',rating:4.3,city:'Goa',desc:'Compact and easy to drive — ideal for narrow Goa lanes and old quarters.',specs:{Seats:'4',Fuel:'Petrol',Transmission:'Manual',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  // Scooty
  {id:137,name:'Honda Activa 6G',  brand:'Honda',        type:'Scooty',   emoji:'🛵',price:210,priceUnit:'day',rating:4.7,city:'Goa',desc:'The definitive Goa scooter — reliable, easy and perfect for beach hopping.',specs:{Engine:'110cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'50 km/l',Insurance:'Included'}},
  {id:138,name:'TVS Jupiter',      brand:'TVS',          type:'Scooty',   emoji:'🛵',price:192,priceUnit:'day',rating:4.5,city:'Goa',desc:'Comfortable scooter with extra boot space for beach bags and market finds.',specs:{Engine:'110cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'52 km/l',Insurance:'Included'}},
  {id:139,name:'Suzuki Access 125',brand:'Suzuki',       type:'Scooty',   emoji:'🛵',price:228,priceUnit:'day',rating:4.5,city:'Goa',desc:'Premium scooter with fuel injection and smooth ride along Goa\'s coastal roads.',specs:{Engine:'125cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'48 km/l',Insurance:'Included'}},
  {id:140,name:'Yamaha Fascino 125',brand:'Yamaha',      type:'Scooty',   emoji:'🛵',price:204,priceUnit:'day',rating:4.4,city:'Goa',desc:'Retro-chic scooter with silent start and chrome accents for a stylish Goa ride.',specs:{Engine:'125cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'55 km/l',Insurance:'Included'}},
  {id:141,name:'Ather 450X',       brand:'Ather',        type:'Scooty',   emoji:'🛵',price:270,priceUnit:'day',rating:4.7,city:'Goa',desc:'Electric scooter for eco-conscious Goa explorers. Zero emissions, pure fun.',specs:{Engine:'Electric',Fuel:'Electric',Seating:'2',Storage:'Yes',Mileage:'85 km range',Insurance:'Included'}},
  // Bikes
  {id:142,name:'Royal Enfield Classic 350',brand:'Royal Enfield',type:'Bike',emoji:'🏍️',price:570,priceUnit:'day',rating:4.9,city:'Goa',desc:'The most iconic way to ride Goa\'s coastal highways — thrumming engine, open skies.',specs:{Engine:'350cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'35 km/l',Insurance:'Included'}},
  {id:143,name:'Bajaj Avenger 220',brand:'Bajaj',        type:'Bike',     emoji:'🏍️',price:480,priceUnit:'day',rating:4.5,city:'Goa',desc:'Chopper-style cruiser — low seat, laid-back ergonomics and highway comfort.',specs:{Engine:'220cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'35 km/l',Insurance:'Included'}},
  {id:144,name:'Honda CB200X',     brand:'Honda',        type:'Bike',     emoji:'🏍️',price:570,priceUnit:'day',rating:4.6,city:'Goa',desc:'Adventure-tourer spirit in a lightweight package — perfect for Goa\'s mixed roads.',specs:{Engine:'184cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'40 km/l',Insurance:'Included'}},
  {id:145,name:'KTM Duke 200',     brand:'KTM',          type:'Bike',     emoji:'🏍️',price:600,priceUnit:'day',rating:4.6,city:'Goa',desc:'Lightweight naked with WP suspension and sharp handling — thrilling coastal rides.',specs:{Engine:'200cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'35 km/l',Insurance:'Included'}},
  // Boats
  {id:146,name:'Luxury Houseboat', brand:'GoaBoats',     type:'Boat',     emoji:'⛵',price:7200,priceUnit:'day',rating:4.8,city:'Goa',desc:'Overnight houseboat on Mandovi river — furnished bedroom, kitchen and open deck.',specs:{Capacity:'6 persons',Length:'60 ft',AC:'Yes',Crew:'Included',Fuel:'Diesel',Insurance:'Included'}},
  {id:147,name:'Speed Boat Goa',   brand:'GoaBoats',     type:'Boat',     emoji:'⛵',price:3600,priceUnit:'day',rating:4.7,city:'Goa',desc:'High-speed motorboat for water sports and dolphin spotting tours.',specs:{Capacity:'8 persons',Speed:'40 knots',AC:'No',Crew:'Included',Fuel:'Petrol',Insurance:'Included'}},
  {id:148,name:'Catamaran Cruise', brand:'GoaBoats',     type:'Boat',     emoji:'⛵',price:5400,priceUnit:'day',rating:4.9,city:'Goa',desc:'Sunset catamaran cruise along Goa\'s gorgeous coastline with music and refreshments.',specs:{Capacity:'12 persons',Length:'40 ft',AC:'No',Crew:'2 Crew',Fuel:'Sail+Motor',Insurance:'Included'}},

  // ===== JAIPUR =====
  // SUVs
  {id:149,name:'Mahindra Thar',    brand:'Mahindra',     type:'SUV',      emoji:'🚙',price:1800,priceUnit:'day',rating:4.8,city:'Jaipur',desc:'Explore Rajasthan\'s deserts and forts in the most adventurous way possible.',specs:{Seats:'4',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'12 km/l',Insurance:'Included'}},
  {id:150,name:'Toyota Fortuner',  brand:'Toyota',       type:'SUV',      emoji:'🚙',price:2100,priceUnit:'day',rating:4.8,city:'Jaipur',desc:'Commanding SUV for Jaipur\'s royal roads and Rajasthan highway trips.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'14 km/l',Insurance:'Included'}},
  {id:151,name:'Hyundai Creta',    brand:'Hyundai',      type:'SUV',      emoji:'🚙',price:1200,priceUnit:'day',rating:4.5,city:'Jaipur',desc:'Reliable compact SUV for comfortable city sightseeing and fort excursions.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'17 km/l',Insurance:'Included'}},
  {id:152,name:'Tata Safari',      brand:'Tata',         type:'SUV',      emoji:'🚙',price:1500,priceUnit:'day',rating:4.6,city:'Jaipur',desc:'Spacious 7-seater for family trips to Amber Fort and Ranthambore.',specs:{Seats:'7',Fuel:'Diesel',Transmission:'Automatic',AC:'Yes',Mileage:'16 km/l',Insurance:'Included'}},
  {id:153,name:'BMW X5',           brand:'BMW',          type:'SUV',      emoji:'🚙',price:2700,priceUnit:'day',rating:4.9,city:'Jaipur',desc:'Arrive at Jaipur\'s palaces in sheer opulence — premium SUV experience.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'12 km/l',Insurance:'Included'}},
  // Sedans
  {id:154,name:'Audi A4',          brand:'Audi',         type:'Sedan',    emoji:'🚗',price:2700,priceUnit:'day',rating:4.8,city:'Jaipur',desc:'Executive elegance on Rajasthan\'s grand roads — virtual cockpit and quattro.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'13 km/l',Insurance:'Included'}},
  {id:155,name:'Honda City',       brand:'Honda',        type:'Sedan',    emoji:'🚗',price:1080,priceUnit:'day',rating:4.6,city:'Jaipur',desc:'Reliable mid-size sedan for sightseeing Jaipur\'s heritage in comfort.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'18 km/l',Insurance:'Included'}},
  {id:156,name:'Hyundai Verna',    brand:'Hyundai',      type:'Sedan',    emoji:'🚗',price:1140,priceUnit:'day',rating:4.5,city:'Jaipur',desc:'Stylish and spacious sedan for Rajasthan road trips and city excursions.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  {id:157,name:'Toyota Camry',     brand:'Toyota',       type:'Sedan',    emoji:'🚗',price:1920,priceUnit:'day',rating:4.7,city:'Jaipur',desc:'Hybrid luxury — arrive at Jaipur\'s finest restaurants in style.',specs:{Seats:'5',Fuel:'Hybrid',Transmission:'Automatic',AC:'Yes',Mileage:'23 km/l',Insurance:'Included'}},
  // Hatchbacks
  {id:158,name:'Maruti Swift',     brand:'Maruti',       type:'Hatchback',emoji:'🚕',price:660,priceUnit:'day',rating:4.4,city:'Jaipur',desc:'Nimble city hatch for navigating Jaipur\'s old city lanes and bazaars.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Manual',AC:'Yes',Mileage:'22 km/l',Insurance:'Included'}},
  {id:159,name:'Hyundai i20',      brand:'Hyundai',      type:'Hatchback',emoji:'🚕',price:840,priceUnit:'day',rating:4.5,city:'Jaipur',desc:'Premium hatch with sunroof — comfortable for Jaipur sightseeing tours.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  {id:160,name:'Tata Punch',       brand:'Tata',         type:'Hatchback',emoji:'🚕',price:720,priceUnit:'day',rating:4.5,city:'Jaipur',desc:'Micro-SUV body with compact footprint — easy to park near monuments.',specs:{Seats:'5',Fuel:'Petrol',Transmission:'Automatic',AC:'Yes',Mileage:'20 km/l',Insurance:'Included'}},
  // Scooty
  {id:161,name:'Honda Activa 6G',  brand:'Honda',        type:'Scooty',   emoji:'🛵',price:210,priceUnit:'day',rating:4.6,city:'Jaipur',desc:'Classic Jaipur scooter rental — weave through the Pink City\'s colourful lanes.',specs:{Engine:'110cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'50 km/l',Insurance:'Included'}},
  {id:162,name:'TVS Jupiter',      brand:'TVS',          type:'Scooty',   emoji:'🛵',price:192,priceUnit:'day',rating:4.4,city:'Jaipur',desc:'Comfortable everyday scooter with large underseat storage for market hauls.',specs:{Engine:'110cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'52 km/l',Insurance:'Included'}},
  {id:163,name:'Yamaha Fascino',   brand:'Yamaha',       type:'Scooty',   emoji:'🛵',price:204,priceUnit:'day',rating:4.4,city:'Jaipur',desc:'Stylish retro scooter that looks right at home in the Pink City.',specs:{Engine:'113cc',Fuel:'Petrol',Seating:'2',Storage:'Yes',Mileage:'55 km/l',Insurance:'Included'}},
  // Bikes
  {id:164,name:'Royal Enfield Bullet 350',brand:'Royal Enfield',type:'Bike',emoji:'🏍️',price:540,priceUnit:'day',rating:4.8,city:'Jaipur',desc:'Ride Rajasthan royally — Bullet\'s thumping engine is made for these roads.',specs:{Engine:'350cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'37 km/l',Insurance:'Included'}},
  {id:165,name:'Royal Enfield Himalayan',brand:'Royal Enfield',type:'Bike',emoji:'🏍️',price:660,priceUnit:'day',rating:4.7,city:'Jaipur',desc:'Adventure tourer for Jaipur to Pushkar and Ranthambore road trips.',specs:{Engine:'411cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'30 km/l',Insurance:'Included'}},
  {id:166,name:'Bajaj Avenger 220',brand:'Bajaj',        type:'Bike',     emoji:'🏍️',price:480,priceUnit:'day',rating:4.5,city:'Jaipur',desc:'Low-slung cruiser for relaxed highway rides across Rajasthan\'s golden landscape.',specs:{Engine:'220cc',Fuel:'Petrol',Seating:'2',Storage:'No',Mileage:'35 km/l',Insurance:'Included'}},
  // Boats
  {id:167,name:'Luxury Houseboat', brand:'Kerala Boats', type:'Boat',     emoji:'⛵',price:9000,priceUnit:'day',rating:4.9,city:'Jaipur',desc:'Opulent backwater houseboat with full kitchen, AC bedroom, and crew.',specs:{Capacity:'6 persons',Length:'80 ft',AC:'Yes',Crew:'Included',Fuel:'Diesel',Insurance:'Included'}},
  {id:168,name:'Lake Pontoon Boat',brand:'Rajasthan Waters',type:'Boat',  emoji:'⛵',price:2400,priceUnit:'day',rating:4.6,city:'Jaipur',desc:'Serene pontoon boat ride on Man Sagar Lake near Jal Mahal palace.',specs:{Capacity:'8 persons',Speed:'Leisure',AC:'No',Crew:'Included',Fuel:'Electric',Insurance:'Included'}},
];




// ===================== VEHICLE IMAGE MAP =====================
// Each vehicle gets 4 curated search queries → Unsplash source returns relevant images
// Searches: [exterior/action, interior, dashboard/cockpit, detail/close-up]
const VEHICLE_IMAGE_QUERIES = {
  // --- Luxury SUVs ---
  'BMW_SUV':            ['BMW X5 SUV exterior','BMW SUV luxury interior','BMW cockpit dashboard','BMW SUV wheel detail'],
  'Audi_SUV':           ['Audi Q7 SUV exterior','Audi luxury interior leather','Audi virtual cockpit','Audi SUV alloy wheel'],
  'Mercedes_SUV':       ['Mercedes GLC SUV exterior','Mercedes interior luxury','Mercedes dashboard widescreen','Mercedes AMG wheel'],
  'Land Rover_SUV':     ['Range Rover SUV exterior','Land Rover luxury interior','Range Rover dashboard','Range Rover off road'],
  'Toyota_SUV':         ['Toyota Fortuner SUV road','Toyota Innova interior seats','Toyota dashboard','Toyota SUV front grille'],
  'Mahindra_SUV':       ['Mahindra Thar off road','Mahindra Thar interior','Mahindra dashboard','Mahindra Thar wheels mud'],
  'Tata_SUV':           ['Tata Nexon SUV exterior','Tata Nexon interior','Tata SUV dashboard','Tata Nexon front'],
  'Hyundai_SUV':        ['Hyundai Creta SUV exterior','Hyundai Creta interior','Hyundai dashboard touchscreen','Hyundai Creta front'],
  'Jeep_SUV':           ['Jeep Wrangler off road','Jeep interior rugged','Jeep dashboard','Jeep wheel mud'],
  'Kia_SUV':            ['Kia Seltos SUV exterior','Kia interior premium','Kia dashboard touchscreen','Kia SUV front'],
  'MG_SUV':             ['MG Hector SUV exterior','MG interior touchscreen','MG Hector dashboard','MG SUV front grille'],
  'default_SUV':        ['luxury SUV road exterior','premium SUV interior','car dashboard modern','SUV alloy wheel close'],

  // --- Sedans ---
  'BMW_Sedan':          ['BMW 3 Series sedan road','BMW sedan interior leather','BMW iDrive dashboard','BMW sedan rear'],
  'Audi_Sedan':         ['Audi A4 sedan exterior','Audi A6 interior luxury','Audi cockpit dashboard','Audi sedan front'],
  'Mercedes_Sedan':     ['Mercedes C Class sedan','Mercedes E Class interior','Mercedes MBUX dashboard','Mercedes sedan night'],
  'Toyota_Sedan':       ['Toyota Camry hybrid sedan','Toyota Camry interior','Toyota sedan dashboard','Toyota Camry side'],
  'Honda_Sedan':        ['Honda City sedan exterior','Honda City interior','Honda sedan dashboard','Honda City front grille'],
  'Hyundai_Sedan':      ['Hyundai Verna sedan','Hyundai sedan interior','Hyundai touchscreen dash','Hyundai sedan front'],
  'Maruti_Sedan':       ['Maruti Ciaz sedan road','Maruti sedan interior','Maruti dashboard','Maruti sedan front'],
  'Skoda_Sedan':        ['Skoda Octavia sedan','Skoda interior premium','Skoda dashboard','Skoda Slavia front'],
  'default_Sedan':      ['premium sedan exterior road','sedan interior leather','modern car dashboard','sedan front grille'],

  // --- Hatchbacks ---
  'Maruti_Hatchback':   ['Maruti Swift hatchback road','Maruti Swift interior','Maruti Swift dashboard','Maruti hatchback front'],
  'Hyundai_Hatchback':  ['Hyundai i20 hatchback','Hyundai i20 interior','Hyundai i20 dashboard','Hyundai hatchback front'],
  'Tata_Hatchback':     ['Tata Altroz hatchback','Tata Altroz interior','Tata Punch dashboard','Tata hatchback front'],
  'Honda_Hatchback':    ['Honda Jazz hatchback','Honda Jazz interior magic seat','Honda hatchback dashboard','Honda hatchback front'],
  'Volkswagen_Hatchback':['VW Polo hatchback','VW Polo interior','VW Polo dashboard','Volkswagen hatchback front'],
  'Renault_Hatchback':  ['Renault Kwid hatchback','Renault interior','Renault dashboard','Renault hatchback front'],
  'default_Hatchback':  ['hatchback car road','small car interior','hatchback dashboard','compact car front'],

  // --- Scooty ---
  'Honda_Scooty':       ['Honda Activa scooter road','scooter seat storage open','scooter speedometer dash','Honda scooter wheel'],
  'TVS_Scooty':         ['TVS Jupiter scooter','scooter seat comfortable','TVS scooter dashboard','scooter footrest detail'],
  'Yamaha_Scooty':      ['Yamaha Fascino scooter','Yamaha scooter seat','Yamaha scooter dashboard','scooter handlebar close'],
  'Suzuki_Scooty':      ['Suzuki Access scooter road','scooter seat storage','Suzuki scooter dash','scooter side panel'],
  'Ather_Scooty':       ['Ather electric scooter','Ather scooter touchscreen','electric scooter charging','Ather scooter detail'],
  'Ola_Scooty':         ['Ola electric scooter','Ola S1 scooter seat','electric scooter dashboard','Ola scooter front'],
  'default_Scooty':     ['scooter road city','scooter seat storage','scooter speedometer','scooter handlebar'],

  // --- Bikes ---
  'Royal Enfield_Bike': ['Royal Enfield Classic motorcycle road','Royal Enfield seat leather','Royal Enfield instrument cluster','Royal Enfield engine close'],
  'Yamaha_Bike':        ['Yamaha R15 sports bike road','Yamaha bike seat','Yamaha bike dashboard TFT','Yamaha bike exhaust'],
  'KTM_Bike':           ['KTM Duke 390 naked bike','KTM bike seat orange','KTM TFT dashboard','KTM Duke engine'],
  'Bajaj_Bike':         ['Bajaj Dominar motorcycle highway','Bajaj Pulsar seat','Bajaj bike instrument','Bajaj bike exhaust'],
  'Honda_Bike':         ['Honda CB300R motorcycle','Honda bike seat','Honda bike dashboard','Honda bike engine'],
  'Triumph_Bike':       ['Triumph Speed 400 motorcycle','Triumph bike seat','Triumph instrument cluster','Triumph engine detail'],
  'default_Bike':       ['motorcycle road highway','motorcycle seat close','motorcycle instrument cluster','motorcycle engine chrome'],

  // --- Boats ---
  'default_Boat':       ['houseboat backwater Kerala','boat interior luxury cabin','boat cockpit steering','boat deck water view'],
  'GoaBoats_Boat':      ['speedboat Goa ocean','boat interior seating','boat steering wheel','speedboat water spray'],
  'Rajasthan Waters_Boat':['pontoon boat lake sunset','boat deck seating','boat engine detail','lake boat peaceful'],
};

const IMG_LABELS = ['Exterior', 'Interior', 'Dashboard', 'Detail Shot'];

function getVehicleImages(vehicle) {
  const key1 = vehicle.brand + '_' + vehicle.type;
  const key2 = 'default_' + vehicle.type;
  const queries = VEHICLE_IMAGE_QUERIES[key1] || VEHICLE_IMAGE_QUERIES[key2] || VEHICLE_IMAGE_QUERIES['default_SUV'];
  // Use Unsplash source with search query — always returns a relevant real photo
  return queries.map((q, i) => ({
    url: 'https://source.unsplash.com/800x500/?' + encodeURIComponent(q),
    thumb: 'https://source.unsplash.com/200x140/?' + encodeURIComponent(q),
    label: IMG_LABELS[i]
  }));
}

// Card thumbnail — first image
function getCardImage(vehicle) {
  const key1 = vehicle.brand + '_' + vehicle.type;
  const key2 = 'default_' + vehicle.type;
  const queries = VEHICLE_IMAGE_QUERIES[key1] || VEHICLE_IMAGE_QUERIES[key2] || VEHICLE_IMAGE_QUERIES['default_SUV'];
  return 'https://source.unsplash.com/600x380/?' + encodeURIComponent(queries[0]);
}


const BRANDS = [
  { name:'BMW',          logo:'https://cdn.simpleicons.org/bmw/white' },
  { name:'Audi',         logo:'https://cdn.simpleicons.org/audi/white' },
  { name:'Mercedes',     logo:'https://cdn.simpleicons.org/mercedes/white' },
  { name:'Toyota',       logo:'https://cdn.simpleicons.org/toyota/white' },
  { name:'Honda',        logo:'https://cdn.simpleicons.org/honda/white' },
  { name:'Tata',         logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Tata_logo.svg/320px-Tata_logo.svg.png' },
  { name:'Mahindra',     logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Mahindra_Logo.svg/320px-Mahindra_Logo.svg.png' },
  { name:'Yamaha',       logo:'https://cdn.simpleicons.org/yamaha/white' },
  { name:'Royal Enfield',logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Royal_Enfield_logo.svg/320px-Royal_Enfield_logo.svg.png' },
  { name:'Hyundai',      logo:'https://cdn.simpleicons.org/hyundai/white' },
  { name:'KTM',          logo:'https://cdn.simpleicons.org/ktm/white' },
  { name:'Maruti',       logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Maruti_Suzuki_logo.svg/320px-Maruti_Suzuki_logo.svg.png' },
  { name:'Bajaj',        logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Bajaj_Auto_Logo.svg/320px-Bajaj_Auto_Logo.svg.png' },
  { name:'Jeep',         logo:'https://cdn.simpleicons.org/jeep/white' },
  { name:'Skoda',        logo:'https://cdn.simpleicons.org/skoda/white' },
  { name:'MG',           logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/MG_Motor_logo.svg/320px-MG_Motor_logo.svg.png' },
  { name:'Kia',          logo:'https://cdn.simpleicons.org/kia/white' },
  { name:'Volkswagen',   logo:'https://cdn.simpleicons.org/volkswagen/white' },
  { name:'TVS',          logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/TVS_Motor_logo.svg/320px-TVS_Motor_logo.svg.png' },
  { name:'Land Rover',   logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Land_Rover_logo_2.svg/320px-Land_Rover_logo_2.svg.png' },
  { name:'Triumph',      logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Triumph_Motorcycles_logo.svg/320px-Triumph_Motorcycles_logo.svg.png' },
  { name:'Suzuki',       logo:'https://cdn.simpleicons.org/suzuki/white' },
  { name:'Ola',          logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Ola_Cabs_logo.svg/320px-Ola_Cabs_logo.svg.png' },
  { name:'Ather',        logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Ather_Energy_logo.svg/320px-Ather_Energy_logo.svg.png' },
];

// ===================== DRIVEEASY OFFICES =====================
const CITY_OFFICES = {
  'Bangalore': [
    {id:'blr1', name:'Koramangala Hub',    addr:'80 Feet Rd, Koramangala 4th Block, Bangalore – 560034', timing:'6 AM – 11 PM', parking:'Available', distance:'Central'},
    {id:'blr2', name:'Indiranagar Branch', addr:'100 Feet Rd, Indiranagar, Bangalore – 560038', timing:'7 AM – 10 PM', parking:'Available', distance:'East'},
    {id:'blr3', name:'Whitefield Office',  addr:'ITPL Main Rd, Whitefield, Bangalore – 560066', timing:'6 AM – 11 PM', parking:'Available', distance:'East Suburbs'},
    {id:'blr4', name:'Electronic City',    addr:'Phase 1, Electronic City, Bangalore – 560100', timing:'24 Hours', parking:'Available', distance:'South'},
    {id:'blr5', name:'Hebbal Express',     addr:'Bellary Rd, Hebbal, Bangalore – 560024', timing:'6 AM – 11 PM', parking:'Limited', distance:'North'},
    {id:'blr6', name:'Marathahalli Point', addr:'Outer Ring Rd, Marathahalli, Bangalore – 560037', timing:'7 AM – 10 PM', parking:'Available', distance:'East'},
    {id:'blr7', name:'Jayanagar Centre',   addr:'11th Main, Jayanagar 4th Block, Bangalore – 560041', timing:'8 AM – 9 PM', parking:'Available', distance:'South'},
    {id:'blr8', name:'Airport Express',    addr:'NH 44, Devanahalli, Bangalore – 562110', timing:'24 Hours', parking:'Large Lot', distance:'Airport'},
  ],
  'Mumbai': [
    {id:'mum1', name:'Andheri West Hub',    addr:'Veera Desai Rd, Andheri West, Mumbai – 400053', timing:'6 AM – 11 PM', parking:'Available', distance:'West Suburbs'},
    {id:'mum2', name:'Bandra Branch',       addr:'Hill Rd, Bandra West, Mumbai – 400050', timing:'7 AM – 10 PM', parking:'Limited', distance:'Central West'},
    {id:'mum3', name:'Lower Parel Office',  addr:'Senapati Bapat Marg, Lower Parel, Mumbai – 400013', timing:'6 AM – 11 PM', parking:'Available', distance:'Central'},
    {id:'mum4', name:'Powai Centre',        addr:'Hiranandani Gardens, Powai, Mumbai – 400076', timing:'24 Hours', parking:'Available', distance:'East Suburbs'},
    {id:'mum5', name:'Thane Express',       addr:'Ghodbunder Rd, Thane West – 400607', timing:'6 AM – 11 PM', parking:'Large Lot', distance:'Thane'},
    {id:'mum6', name:'Navi Mumbai Hub',     addr:'Sector 17, Vashi, Navi Mumbai – 400703', timing:'7 AM – 11 PM', parking:'Available', distance:'Navi Mumbai'},
    {id:'mum7', name:'Dadar Station Point', addr:'Dr Babasaheb Ambedkar Rd, Dadar, Mumbai – 400014', timing:'6 AM – 10 PM', parking:'Limited', distance:'Central'},
    {id:'mum8', name:'BKC Corporate Hub',   addr:'Bandra Kurla Complex, Mumbai – 400051', timing:'8 AM – 8 PM', parking:'Available', distance:'BKC'},
    {id:'mum9', name:'Chembur Branch',      addr:'Sion – Trombay Rd, Chembur, Mumbai – 400071', timing:'7 AM – 10 PM', parking:'Available', distance:'East'},
    {id:'mum10', name:'Airport Terminal',   addr:'CSI Airport, Santacruz East, Mumbai – 400099', timing:'24 Hours', parking:'Large Lot', distance:'Airport'},
  ],
  'Delhi': [
    {id:'del1', name:'Connaught Place Hub', addr:'Block A, Connaught Place, New Delhi – 110001', timing:'6 AM – 11 PM', parking:'Limited', distance:'Central'},
    {id:'del2', name:'Dwarka Sector 10',    addr:'Sector 10, Dwarka, New Delhi – 110075', timing:'24 Hours', parking:'Available', distance:'West'},
    {id:'del3', name:'Noida Sector 18',     addr:'Atta Market, Sector 18, Noida – 201301', timing:'7 AM – 11 PM', parking:'Available', distance:'Noida'},
    {id:'del4', name:'Gurgaon Cyber Hub',   addr:'DLF Cyber City, Gurugram – 122002', timing:'6 AM – 11 PM', parking:'Available', distance:'Gurugram'},
    {id:'del5', name:'Lajpat Nagar',        addr:'Central Market, Lajpat Nagar, Delhi – 110024', timing:'7 AM – 10 PM', parking:'Limited', distance:'South'},
    {id:'del6', name:'Vasant Kunj Branch',  addr:'Nelson Mandela Marg, Vasant Kunj – 110070', timing:'8 AM – 10 PM', parking:'Available', distance:'South West'},
    {id:'del7', name:'IGI Airport Express', addr:'Terminal 3, IGI Airport, New Delhi – 110037', timing:'24 Hours', parking:'Large Lot', distance:'Airport'},
  ],
  'Hyderabad': [
    {id:'hyd1', name:'Hitech City Hub',   addr:'Madhapur, Hitech City, Hyderabad – 500081', timing:'6 AM – 11 PM', parking:'Available', distance:'West'},
    {id:'hyd2', name:'Banjara Hills',     addr:'Road No 12, Banjara Hills, Hyderabad – 500034', timing:'7 AM – 10 PM', parking:'Available', distance:'Central'},
    {id:'hyd3', name:'Jubilee Hills',     addr:'Road No 36, Jubilee Hills, Hyderabad – 500033', timing:'8 AM – 10 PM', parking:'Available', distance:'Central West'},
    {id:'hyd4', name:'Secunderabad',      addr:'MG Rd, Secunderabad – 500003', timing:'6 AM – 11 PM', parking:'Available', distance:'North'},
    {id:'hyd5', name:'Airport Branch',    addr:'Rajiv Gandhi Intl Airport, Shamshabad – 501218', timing:'24 Hours', parking:'Large Lot', distance:'Airport'},
    {id:'hyd6', name:'Gachibowli Office', addr:'Financial District, Gachibowli – 500032', timing:'7 AM – 11 PM', parking:'Available', distance:'West'},
  ],
  'Chennai': [
    {id:'che1', name:'T Nagar Hub',        addr:'Pondy Bazaar, T Nagar, Chennai – 600017', timing:'7 AM – 11 PM', parking:'Limited', distance:'Central'},
    {id:'che2', name:'OMR IT Corridor',    addr:'Sholinganallur, OMR, Chennai – 600119', timing:'6 AM – 11 PM', parking:'Available', distance:'South'},
    {id:'che3', name:'Anna Nagar Branch',  addr:'2nd Ave, Anna Nagar, Chennai – 600040', timing:'7 AM – 10 PM', parking:'Available', distance:'North West'},
    {id:'che4', name:'Velachery Office',   addr:'Vijayanagar, Velachery, Chennai – 600042', timing:'8 AM – 10 PM', parking:'Available', distance:'South'},
    {id:'che5', name:'Airport Express',    addr:'Chennai International Airport, Tirusulam – 600016', timing:'24 Hours', parking:'Large Lot', distance:'Airport'},
    {id:'che6', name:'Guindy Hub',         addr:'SIDCO Nagar, Guindy, Chennai – 600032', timing:'6 AM – 11 PM', parking:'Available', distance:'South Central'},
  ],
  'Pune': [
    {id:'pun1', name:'Koregaon Park Hub', addr:'North Main Rd, Koregaon Park, Pune – 411001', timing:'7 AM – 11 PM', parking:'Available', distance:'East'},
    {id:'pun2', name:'Hinjewadi IT Park', addr:'Phase 1, Hinjewadi, Pune – 411057', timing:'6 AM – 11 PM', parking:'Available', distance:'West'},
    {id:'pun3', name:'Viman Nagar',       addr:'Viman Nagar, Pune – 411014', timing:'7 AM – 10 PM', parking:'Available', distance:'East'},
    {id:'pun4', name:'Airport Branch',    addr:'Pune Airport, Lohegaon, Pune – 411032', timing:'24 Hours', parking:'Large Lot', distance:'Airport'},
    {id:'pun5', name:'FC Road Office',    addr:'Fergusson College Rd, Shivajinagar – 411004', timing:'8 AM – 10 PM', parking:'Limited', distance:'Central'},
    {id:'pun6', name:'Wakad Express',     addr:'Wakad, Pimpri-Chinchwad, Pune – 411057', timing:'6 AM – 10 PM', parking:'Available', distance:'North West'},
  ],
  'Goa': [
    {id:'goa1', name:'Panaji Central',    addr:'Altinho, Panaji, Goa – 403001', timing:'7 AM – 10 PM', parking:'Available', distance:'Capital'},
    {id:'goa2', name:'Calangute Beach',   addr:'Calangute – Baga Rd, North Goa – 403516', timing:'8 AM – 10 PM', parking:'Available', distance:'North Beach'},
    {id:'goa3', name:'Candolim Hub',      addr:'Fort Aguada Rd, Candolim, Goa – 403515', timing:'7 AM – 11 PM', parking:'Available', distance:'North'},
    {id:'goa4', name:'Margao Branch',     addr:'Margao Main Rd, South Goa – 403601', timing:'8 AM – 9 PM', parking:'Available', distance:'South'},
    {id:'goa5', name:'Airport Express',   addr:'Dabolim Airport, Goa – 403801', timing:'24 Hours', parking:'Large Lot', distance:'Airport'},
    {id:'goa6', name:'Palolem South',     addr:'Palolem Beach Rd, Canacona – 403702', timing:'8 AM – 9 PM', parking:'Available', distance:'South Beach'},
  ],
  'Jaipur': [
    {id:'jai1', name:'MI Road Hub',        addr:'MI Road, Jaipur – 302001', timing:'7 AM – 10 PM', parking:'Available', distance:'Central'},
    {id:'jai2', name:'Vaishali Nagar',     addr:'Vaishali Nagar, Jaipur – 302021', timing:'8 AM – 9 PM', parking:'Available', distance:'West'},
    {id:'jai3', name:'Malviya Nagar',      addr:'Malviya Nagar, Jaipur – 302017', timing:'7 AM – 10 PM', parking:'Available', distance:'South'},
    {id:'jai4', name:'Mansarovar Office',  addr:'Mansarovar, Jaipur – 302020', timing:'8 AM – 9 PM', parking:'Available', distance:'South West'},
    {id:'jai5', name:'Airport Branch',     addr:'Jaipur International Airport, Sanganer – 302011', timing:'24 Hours', parking:'Large Lot', distance:'Airport'},
    {id:'jai6', name:'Sodala Hub',         addr:'Gopalpura Bypass, Sodala, Jaipur – 302006', timing:'7 AM – 10 PM', parking:'Available', distance:'North West'},
  ],
};

// Track selected offices
let selectedPickupOffice = null;
let selectedDropOffice = null;

// ===================== STATE =====================
let currentUser = null;
let currentVehicle = null;
let bookingData = {};
let orders = [];
let currentPage = 'home';
let prevPage = 'home';
let selectedBrand = '';
let selectedCatType = 'All';
let chatOpen = false;

// ===================== INIT =====================

// ── Global date picker instances (created in DOMContentLoaded) ──
let heroRange   = null;   // RangePicker for hero search box
let bookRange   = null;   // RangePicker for booking page
let detailRange = null;   // RangePicker for vehicle detail card

window.addEventListener('DOMContentLoaded', async () => {

  const MAX_DATE = new Date(2026, 11, 31); // Dec 31 2026

  // ── Hero search date range picker ──
  heroRange = new RangePicker({
    fromAnchor:      document.getElementById('hero-from-anchor'),
    toAnchor:        document.getElementById('hero-to-anchor'),
    fromPlaceholder: 'Pickup date',
    toPlaceholder:   'Drop date',
    fromValue:       _dpToday(),
    toValue:         _dpAddDays(_dpToday(), 1),
    maxDate:         MAX_DATE,
  });

  // ── Booking page date range picker ──
  bookRange = new RangePicker({
    fromAnchor:      document.getElementById('book-from-anchor'),
    toAnchor:        document.getElementById('book-to-anchor'),
    fromPlaceholder: 'Select pickup date',
    toPlaceholder:   'Select drop date',
    fromValue:       _dpToday(),
    toValue:         _dpAddDays(_dpToday(), 1),
    maxDate:         MAX_DATE,
    onFromChange:    () => updatePriceBreakdown(),
    onToChange:      () => updatePriceBreakdown(),
  });

  // ── Hero TimePicker ──
  if (document.getElementById('hero-time-anchor')) {
    new TimePicker({
      anchor:    document.getElementById('hero-time-anchor'),
      value:     '10:00',
      onChange:  (v24) => { document.getElementById('hero-time').value = v24; }
    });
  }

  // ── Booking page TimePickers ──
  if (document.getElementById('book-time-from-anchor')) {
    new TimePicker({
      anchor:   document.getElementById('book-time-from-anchor'),
      value:    '10:00',
      onChange: (v24) => { document.getElementById('book-time-from').value = v24; }
    });
  }
  if (document.getElementById('book-time-to-anchor')) {
    new TimePicker({
      anchor:   document.getElementById('book-time-to-anchor'),
      value:    '10:00',
      onChange: (v24) => { document.getElementById('book-time-to').value = v24; }
    });
  }

  // Check if already logged in (PHP session persists)
  try {
    const user = await Auth.me();
    if (user) {
      currentUser = { id:user.id, name:user.full_name, email:user.email,
                      phone:user.phone, city:user.city, avatar:user.avatar };
      updateNavProfile();
    }
  } catch(e) { /* not logged in */ }

  // Load vehicles and offices from DB
  await loadVehiclesFromDB();
  renderBrands();
});

async function loadVehiclesFromDB() {
  try {
    const vehicles = await VehiclesAPI.list();
    // Merge DB vehicles with local VEHICLES array used by other functions
    if (vehicles && vehicles.length > 0) {
      // Map DB fields to match local format expected by vehicleCard()
      VEHICLES = vehicles.map(v => ({
        id:    v.id,
        name:  v.name,
        brand: v.brand,
        type:  v.type,
        emoji: v.emoji || '🚗',
        price: v.price,
        priceUnit: v.price_unit || 'day',
        rating: parseFloat(v.rating) || 4.5,
        city:  v.city,
        desc:  v.description,
        specs: {
          Seats:        v.seats || '—',
          Fuel:         v.fuel  || '—',
          Transmission: v.transmission || '—',
          AC:           v.ac ? 'Yes' : 'No',
          Mileage:      v.mileage || '—',
          Insurance:    v.insurance ? 'Included' : 'Not included'
        }
      }));
    }
  } catch(e) {
    console.warn('Could not load vehicles from DB, using local data:', e.message);
  }
  renderHomeCats('All');
  renderCatPage('All');
}

// ===================== NAVIGATION =====================
// Tracks where to redirect after login
let _pendingPage = null;

function goTo(page) {
  prevPage = currentPage;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');
  currentPage = page;
  window.scrollTo(0, 0);
  if (page === 'profile') {
    if (!currentUser) { _pendingPage = 'profile'; openAuth(); goTo(prevPage); return; }
    renderProfile();
  }
  if (page === 'booking') {
    if (!currentUser) { _pendingPage = 'booking'; openAuth(); goTo(prevPage); return; }
  }
}
function goBack() { goTo(prevPage); }

function toggleMobile() {
  document.getElementById('mobileMenu').classList.toggle('open');
}
function handleMobileProfile() {
  toggleMobile();
  if(!currentUser) openAuth();
  else goTo('profile');
}

// ===================== AUTH =====================
function openAuth() {
  document.getElementById('authModal').classList.add('open');
}
function closeAuth() {
  document.getElementById('authModal').classList.remove('open');
}
function switchAuthTab(tab) {
  document.getElementById('auth-form-login').style.display = tab==='login'?'block':'none';
  document.getElementById('auth-form-signup').style.display = tab==='signup'?'block':'none';
  document.getElementById('tab-login').classList.toggle('active', tab==='login');
  document.getElementById('tab-signup').classList.toggle('active', tab==='signup');
}
// ===================== SOCIAL LOGIN =====================
// ★ STEP 4 of Google Setup: paste your Client ID on the line below ★
// Get it from: console.cloud.google.com → APIs & Services → Credentials
const GOOGLE_CLIENT_ID = 'PASTE_YOUR_GOOGLE_CLIENT_ID_HERE';

function doGoogleLogin() {
  if (GOOGLE_CLIENT_ID === 'PASTE_YOUR_GOOGLE_CLIENT_ID_HERE') {
    showToast('Google login: paste your Client ID in js/app.js', 'error');
    return;
  }
  // Trigger Google One Tap / popup
  google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback:  handleGoogleCredential,
    ux_mode:   'popup',
  });
  google.accounts.id.prompt((notification) => {
    if (notification.isSkippedMoment() || notification.isDismissedMoment()) {
      // Fallback: open manual OAuth popup
      const params = new URLSearchParams({
        client_id:     GOOGLE_CLIENT_ID,
        redirect_uri:  window.location.origin + '/rentkar/api/social_callback.php?provider=google',
        response_type: 'code',
        scope:         'openid email profile',
        access_type:   'offline',
        prompt:        'select_account',
      });
      window.open('https://accounts.google.com/o/oauth2/v2/auth?' + params,
        'googleLogin', 'width=500,height=600,left=200,top=100');
    }
  });
}

// Called by Google after credential issued (One Tap flow)
async function handleGoogleCredential(response) {
  try {
    const res  = await fetch('api/social_callback.php?provider=google&mode=credential', {
      method:      'POST',
      credentials: 'include',
      headers:     { 'Content-Type': 'application/json' },
      body:        JSON.stringify({ credential: response.credential }),
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);
    finishSocialLogin(json.data);
  } catch(e) {
    showToast('Google login failed: ' + e.message, 'error');
  }
}

// ---- FACEBOOK ----
// Replace YOUR_FACEBOOK_APP_ID below with your actual App ID
const FACEBOOK_APP_ID = 'PASTE_YOUR_FACEBOOK_APP_ID_HERE';

function doFacebookLogin() {
  if (FACEBOOK_APP_ID === 'PASTE_YOUR_FACEBOOK_APP_ID_HERE') {
    showToast('Facebook login requires a live HTTPS domain — not available on localhost', 'error');
    return;
  }
  // Facebook SDK login
  if (typeof FB === 'undefined') {
    showToast('Facebook SDK not loaded. Add FB App ID and uncomment SDK in index.html', 'error');
    return;
  }
  FB.login(function(response) {
    if (response.authResponse) {
      const token = response.authResponse.accessToken;
      fetch('api/social_callback.php?provider=facebook', {
        method:      'POST',
        credentials: 'include',
        headers:     { 'Content-Type': 'application/json' },
        body:        JSON.stringify({ access_token: token }),
      })
      .then(r => r.json())
      .then(json => {
        if (!json.success) throw new Error(json.error);
        finishSocialLogin(json.data);
      })
      .catch(e => showToast('Facebook login failed: ' + e.message, 'error'));
    }
  }, { scope: 'public_profile,email' });
}

// ---- APPLE ----
function doAppleLogin() {
  showToast('Apple Sign In requires an Apple Developer account ($99/yr) and a live HTTPS domain.', 'error');
  // When ready, integrate via https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js
  // AppleID.auth.signIn() → sends id_token to api/social_callback.php?provider=apple
}

// ---- SHARED: called after any social login succeeds ----
function finishSocialLogin(user) {
  currentUser = {
    id:     user.id,
    name:   user.full_name,
    email:  user.email,
    phone:  user.phone  || '',
    city:   user.city   || '',
    avatar: user.avatar || user.full_name[0].toUpperCase(),
  };
  updateNavProfile();
  closeAuth();
  showToast('Welcome, ' + currentUser.name + '! 🎉');
}

// Listen for OAuth popup callback (redirect flow)
window.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SOCIAL_LOGIN_SUCCESS') {
    finishSocialLogin(e.data.user);
  }
  if (e.data && e.data.type === 'SOCIAL_LOGIN_ERROR') {
    showToast(e.data.message || 'Social login failed', 'error');
  }
});

function togglePass(inputId, btn) {
  const input  = document.getElementById(inputId);
  const eyeOn  = btn.querySelector('.eye-icon');
  const eyeOff = btn.querySelector('.eye-off-icon');
  if (input.type === 'password') {
    input.type       = 'text';
    eyeOn.style.display  = 'none';
    eyeOff.style.display = '';
    btn.title = 'Hide password';
  } else {
    input.type       = 'password';
    eyeOn.style.display  = '';
    eyeOff.style.display = 'none';
    btn.title = 'Show password';
  }
}

// After login/signup, resume whatever the user was trying to do
function _resolvePendingPage() {
  if (!_pendingPage) return;
  const dest = _pendingPage;
  _pendingPage = null;
  if (dest === 'booking' && currentVehicle) {
    _doGoToBooking();
  } else if (dest === 'profile') {
    goTo('profile');
  }
}

function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value;
  if (!email || !pass) { showToast('Please fill all fields','error'); return; }

  const btn = document.querySelector('#auth-form-login .btn-primary');
  btn.textContent = 'Signing in…'; btn.disabled = true;

  // ── Admin shortcut: skip everything and go straight to admin panel ──
  if (_isAdminLogin(email, pass)) {
    closeAuth();
    // Pass credentials to admin.html via sessionStorage so it auto-logs in
    try {
      sessionStorage.setItem('de_admin_autologin', JSON.stringify({ u: email, p: pass }));
    } catch(e){}
    btn.textContent = 'Sign In'; btn.disabled = false;
    window.open('admin.html', '_blank');
    showToast('Opening admin panel… 🔐');
    return;
  }

  Auth.login(email, pass)
    .then(user => {
      currentUser = { id:user.id, name:user.full_name, email:user.email,
                      phone:user.phone, city:user.city, avatar:user.avatar };
      // Save DB user ID for session token header
      setSessionUserId(user.id);
      try { localStorage.setItem('de_user_email', email); } catch(e){}
      updateNavProfile(); closeAuth();
      adminRecordUser(currentUser);
      showToast('Welcome back, ' + currentUser.name + '! 👋');
      _resolvePendingPage();
    })
    .catch(() => {
      const name = email.split('@')[0];
      currentUser = { id: null, name, email, phone:'', city:'', avatar: name[0].toUpperCase() };
      try { localStorage.setItem('de_user_email', email); } catch(e){}
      updateNavProfile(); closeAuth();
      adminRecordUser(currentUser);
      showToast('Welcome back, ' + currentUser.name + '!');
      _resolvePendingPage();
    })
    .finally(() => { btn.textContent = 'Sign In'; btn.disabled = false; });
}

function doSignup() {
  const fname = document.getElementById('signup-fname').value.trim();
  const lname = document.getElementById('signup-lname').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const phone = document.getElementById('signup-phone').value.trim();
  const pass  = document.getElementById('signup-pass').value;

  if (!fname || !email || !pass) { showToast('Please fill all required fields','error'); return; }

  // Phone validation — exactly 10 digits
  const digits = phone.replace(/\D/g,'');
  if (phone && digits.length !== 10) {
    const inp = document.getElementById('signup-phone');
    const hint = document.getElementById('phone-hint');
    const status = document.getElementById('phone-status');
    inp.classList.add('phone-invalid');
    inp.classList.remove('phone-valid');
    status.textContent = '✕';
    status.className = 'phone-status status-invalid';
    hint.textContent = '⚠ Unverified format — please enter a 10-digit number';
    hint.className = 'phone-hint hint-error';
    inp.focus();
    inp.scrollIntoView({ behavior:'smooth', block:'nearest' });
    return;
  }

  const btn = document.querySelector('#auth-form-signup .btn-primary');
  btn.textContent = 'Creating account...'; btn.disabled = true;

  Auth.signup(fname + ' ' + lname, email, pass, phone)
    .then(user => {
      currentUser = { id:user.id, name:user.full_name, email:user.email,
                      phone:user.phone, avatar:user.avatar };
      setSessionUserId(user.id);
      try { localStorage.setItem('de_user_email', email); } catch(e){}
      updateNavProfile(); closeAuth();
      adminRecordUser(currentUser);
      showToast('Welcome ' + currentUser.name + '! 🎉');
      _resolvePendingPage();
    })
    .catch(() => {
      currentUser = { id: null, name: fname + (lname ? ' '+lname : ''), email, phone, city:'', avatar: fname[0].toUpperCase() };
      try { localStorage.setItem('de_user_email', email); } catch(e){}
      updateNavProfile(); closeAuth();
      adminRecordUser(currentUser);
      showToast('Welcome ' + currentUser.name + '! 🎉');
      _resolvePendingPage();
    })
    .finally(() => { btn.textContent = 'Create Account →'; btn.disabled = false; });
}
// ── Phone number live validation ──
function handlePhoneInput(inp) {
  // Strip non-digits immediately
  inp.value = inp.value.replace(/\D/g, '').slice(0, 10);
  const len = inp.value.length;
  const status = document.getElementById('phone-status');
  const hint   = document.getElementById('phone-hint');

  if (len === 0) {
    inp.classList.remove('phone-valid','phone-invalid');
    status.textContent = ''; status.className = 'phone-status';
    hint.textContent = ''; hint.className = 'phone-hint';
  } else if (len < 10) {
    inp.classList.add('phone-invalid'); inp.classList.remove('phone-valid');
    status.textContent = len + '/10';
    status.className = 'phone-status status-counting';
    hint.textContent = '⚠ Unverified format — enter a 10-digit number';
    hint.className = 'phone-hint hint-error';
  } else {
    inp.classList.add('phone-valid'); inp.classList.remove('phone-invalid');
    status.textContent = '✓';
    status.className = 'phone-status status-valid';
    hint.textContent = '✓ Valid mobile number';
    hint.className = 'phone-hint hint-ok';
  }
}

function validatePhoneBlur(inp) {
  const len = inp.value.replace(/\D/g,'').length;
  if (len > 0 && len < 10) {
    const hint = document.getElementById('phone-hint');
    hint.textContent = '⚠ Unverified format — please enter a 10-digit number';
    hint.className = 'phone-hint hint-error';
  }
}

function loginSuccess() {
  closeAuth();
  updateNavProfile();
  showToast('Welcome back, ' + currentUser.name + '! 🎉');
}
function updateNavProfile() {
  const area = document.getElementById('nav-profile-area');
  if(currentUser) {
    area.innerHTML = `<div class="profile-dropdown">
      <button class="profile-btn" onclick="toggleDropdown()">${currentUser.avatar} ${currentUser.name} ▾</button>
      <div class="dropdown-menu" id="profileDropdown">
        <a onclick="goTo('profile');activeTab('edit');closeDropdown()">👤 My Profile</a>
        <a onclick="goTo('profile');activeTab('orders');closeDropdown()">📋 View Orders</a>
        <a onclick="doLogout()">🚪 Logout</a>
      </div>
    </div>`;
  } else {
    area.innerHTML = `<button class="profile-btn" onclick="openAuth()">Login / Signup</button>`;
  }
}
function toggleDropdown() {
  document.getElementById('profileDropdown').classList.toggle('open');
}
function closeDropdown() {
  const d = document.getElementById('profileDropdown');
  if(d) d.classList.remove('open');
}
function doLogout() {
  Auth.logout()
    .then(() => {
      currentUser = null;
      orders = [];
      hideAdminBtn();
      updateNavProfile();
      goTo('home');
      showToast('Logged out successfully');
    })
    .catch(() => {
      currentUser = null;
      orders = [];
      hideAdminBtn();
      updateNavProfile();
      goTo('home');
    });
}

// ===================== VEHICLES =====================
function renderHomeCats(type) {
  const filtered = type==='All' ? VEHICLES : VEHICLES.filter(v=>v.type===type);
  const grid = document.getElementById('home-vehicles');
  grid.innerHTML = filtered.slice(0,8).map(v=>vehicleCard(v)).join('');
}
function filterCategory(type) {
  selectedCatType = type;
  document.querySelectorAll('#home-cats .pill').forEach(p=>{
    p.classList.toggle('active', p.textContent.trim().includes(type==='All'?'All':type));
  });
  renderHomeCats(type);
}
function vehicleCard(v) {
  const imgUrl = getCardImage(v);
  const fuelBadge = v.specs.Fuel === 'Electric' ? 'EV' : (v.specs.Fuel === 'Hybrid' ? 'Hybrid' : '');
  return `<div class="vehicle-card" onclick="openDetail(${v.id})">
    <div class="card-img-wrap">
      <div class="card-img-loading img-loading" id="cimg-${v.id}">
        <div style="font-size:3rem;">${v.emoji}</div>
      </div>
      <img src="${imgUrl}" alt="${v.name}"
        onload="document.getElementById('cimg-${v.id}').style.display='none'"
        onerror="document.getElementById('cimg-${v.id}').style.display='flex';this.style.display='none'"
        style="width:100%;height:100%;object-fit:cover;transition:transform .4s;">
      ${fuelBadge ? `<span class="img-badge">${fuelBadge}</span>` : ''}
    </div>
    <div class="card-body">
      <div class="card-brand">${v.brand}</div>
      <div class="card-name">${v.name}</div>
      <div class="card-type">${v.type} • ${v.city}</div>
      <div class="card-footer">
        <div class="card-price">&#8377;${v.price.toLocaleString()}<span>/${v.priceUnit}</span></div>
        <div class="card-rating"><span class="star">&#9733;</span>${v.rating}</div>
      </div>
      <button class="btn-view">View Details &rarr;</button>
    </div>
  </div>`;
}

// ===================== BRANDS =====================
function renderBrands() {
  const grid = document.getElementById('brands-grid');
  grid.innerHTML = BRANDS.map(b => `
    <div class="brand-card" onclick="filterByBrand('${b.name}',this)">
      <div class="brand-logo-wrap">
        <img
          class="brand-logo-img"
          src="${b.logo}"
          alt="${b.name}"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
        >
        <div class="brand-logo-fallback" style="display:none;">${b.name[0]}</div>
      </div>
      <div class="brand-name">${b.name}</div>
    </div>`).join('');
}
function filterByBrand(brand, el) {
  selectedBrand = brand;
  document.querySelectorAll('.brand-card').forEach(c=>c.classList.remove('active'));
  el.classList.add('active');
  goTo('categories');
  document.getElementById('filter-brand').value = brand;
  applyFilters();
}

// ===================== CATEGORIES PAGE =====================
function renderCatPage(type) {
  const grid = document.getElementById('cat-vehicles');
  const filtered = type==='All' ? VEHICLES : VEHICLES.filter(v=>v.type===type);
  grid.innerHTML = filtered.map(v=>vehicleCard(v)).join('');
}
function setCatPill(el, type) {
  document.querySelectorAll('#cat-pills .pill').forEach(p=>p.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('filter-type').value = type==='All'?'':type;
  applyFilters();
}
function applyFilters() {
  const city = document.getElementById('filter-city').value;
  const type = document.getElementById('filter-type').value;
  const brand = document.getElementById('filter-brand').value;
  let filtered = VEHICLES;
  if(city) filtered = filtered.filter(v=>v.city===city);
  if(type) filtered = filtered.filter(v=>v.type===type);
  if(brand) filtered = filtered.filter(v=>v.brand===brand);
  const grid = document.getElementById('cat-vehicles');
  const banner = document.getElementById('cat-results-banner');
  const info = document.getElementById('cat-results-info');
  const count = document.getElementById('cat-results-count');
  if(city||type||brand) {
    banner.style.display='flex';
    let parts = [];
    if(city) parts.push('City: <strong>'+city+'</strong>');
    if(type) parts.push('Type: <strong>'+type+'</strong>');
    if(brand) parts.push('Brand: <strong>'+brand+'</strong>');
    info.innerHTML = parts.join(' • ');
    count.textContent = filtered.length + ' vehicle' + (filtered.length!==1?'s':'') + ' found';
  } else {
    banner.style.display='none';
  }
  if(filtered.length===0) {
    grid.innerHTML = `<div class="no-results" style="grid-column:1/-1;"><span class="icon">🔍</span><p>No vehicles found for your selection. Try changing filters.</p></div>`;
  } else {
    grid.innerHTML = filtered.map(v=>vehicleCard(v)).join('');
  }
}

// ===================== VEHICLE DETAIL =====================
function openDetail(id) {
  currentVehicle = VEHICLES.find(v => v.id === id);
  if (!currentVehicle) return;

  // Build images array
  const imgs = getVehicleImages(currentVehicle);
  let activeImg = 0;

  // --- Gallery HTML ---
  const galleryHTML = `
    <div class="gallery-wrap">
      <div class="gallery-main" id="gal-main">
        <div class="gallery-loading" id="gal-loading"><div class="spinner"></div></div>
        <img id="gal-img" src="${imgs[0].url}" alt="${currentVehicle.name}"
          onload="document.getElementById('gal-loading').style.opacity='0';setTimeout(()=>document.getElementById('gal-loading').style.display='none',300)"
          onerror="this.src='';document.getElementById('gal-loading').innerHTML='<span style=font-size:6rem>${currentVehicle.emoji}</span>'">
        <span class="img-label" id="gal-label">${imgs[0].label}</span>
        <span class="img-counter" id="gal-counter">1 / ${imgs.length}</span>
        <button class="gallery-nav prev" onclick="galNav(-1)">&#8592;</button>
        <button class="gallery-nav next" onclick="galNav(1)">&#8594;</button>
      </div>
      <div class="gallery-thumbs" id="gal-thumbs">
        ${imgs.map((img, i) => `
          <div class="gallery-thumb ${i === 0 ? 'active' : ''}" id="gal-thumb-${i}" onclick="galSet(${i})">
            <img src="${img.thumb}" alt="${img.label}"
              onerror="this.style.display='none'">
            <span class="thumb-label">${img.label}</span>
          </div>`).join('')}
      </div>
    </div>`;

  // Wire up gallery controls
  window._galImgs = imgs;
  window._galActive = 0;

  window.galNav = function(dir) {
    const total = window._galImgs.length;
    window._galActive = (window._galActive + dir + total) % total;
    galSet(window._galActive);
  };

  window.galSet = function(idx) {
    window._galActive = idx;
    const imgs = window._galImgs;
    const mainImg = document.getElementById('gal-img');
    const loader = document.getElementById('gal-loading');
    const label = document.getElementById('gal-label');
    const counter = document.getElementById('gal-counter');
    // Show loader
    loader.style.display = 'flex'; loader.style.opacity = '1';
    loader.innerHTML = '<div class="spinner"></div>';
    mainImg.style.opacity = '0';
    mainImg.src = imgs[idx].url;
    mainImg.onload = function() {
      loader.style.opacity = '0';
      setTimeout(() => loader.style.display = 'none', 300);
      mainImg.style.opacity = '1';
    };
    label.textContent = imgs[idx].label;
    counter.textContent = (idx + 1) + ' / ' + imgs.length;
    // Update thumbs
    document.querySelectorAll('.gallery-thumb').forEach((t, i) => t.classList.toggle('active', i === idx));
  };

  const specsHTML = Object.entries(currentVehicle.specs).map(([k, v]) =>
    `<div class="spec-item"><div class="spec-label">${k}</div><div class="spec-value">${v}</div></div>`).join('');

  const conditionBadge = `
    <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-bottom:1.2rem;">
      <span style="background:rgba(52,211,153,.12);border:1px solid rgba(52,211,153,.25);color:#34d399;padding:.3rem .9rem;border-radius:50px;font-size:.72rem;font-weight:700;">&#10003; Verified Clean</span>
      <span style="background:rgba(240,192,64,.12);border:1px solid rgba(240,192,64,.25);color:var(--accent);padding:.3rem .9rem;border-radius:50px;font-size:.72rem;font-weight:700;">&#128269; Recently Inspected</span>
      <span style="background:rgba(99,102,241,.12);border:1px solid rgba(99,102,241,.25);color:#818cf8;padding:.3rem .9rem;border-radius:50px;font-size:.72rem;font-weight:700;">&#128737; Insured</span>
    </div>`;

  document.getElementById('detail-hero').style.display = 'none';
  document.getElementById('detail-grid').innerHTML = `
    <div class="detail-info">
      ${galleryHTML}
      <div class="detail-brand">${currentVehicle.brand} &bull; ${currentVehicle.type}</div>
      <h2 style="font-size:2rem;font-weight:800;letter-spacing:-1px;margin-bottom:.3rem;">${currentVehicle.name}</h2>
      <div class="card-rating" style="font-size:.95rem;margin-bottom:.8rem;">
        <span class="star" style="font-size:1rem;">&#9733;</span> ${currentVehicle.rating} Rating &bull; ${currentVehicle.city}
      </div>
      ${conditionBadge}
      <div class="detail-desc">${currentVehicle.desc}</div>
      <h4 style="margin:1.4rem 0 .8rem;font-size:1rem;">Specifications</h4>
      <div class="spec-grid">${specsHTML}</div>
      <h4 style="margin:1.4rem 0 .8rem;font-size:1rem;">Customer Reviews</h4>
      <div class="review-card">
        <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <div class="review-text">"Amazing condition — photos matched exactly. Pickup was smooth and the car was spotless!"</div>
        <div class="review-author">
          <div class="review-avatar">&#128104;</div>
          <div><div class="review-name">Karan S.</div><div class="review-loc">${currentVehicle.city}</div></div>
        </div>
      </div>
      <div class="review-card" style="margin-top:.8rem;">
        <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <div class="review-text">"Interior was very clean, exactly as shown. Great experience, will rent again!"</div>
        <div class="review-author">
          <div class="review-avatar">&#128105;</div>
          <div><div class="review-name">Sneha R.</div><div class="review-loc">${currentVehicle.city}</div></div>
        </div>
      </div>
    </div>
    <div>
      <div class="booking-card">
        <div class="card-price" style="font-size:1.5rem;margin-bottom:.3rem;">
          &#8377;${currentVehicle.price.toLocaleString()} <span style="font-size:.9rem;color:var(--muted)">/ ${currentVehicle.priceUnit}</span>
        </div>
        <div style="color:var(--muted);font-size:.8rem;margin-bottom:1.5rem;">Available in ${currentVehicle.city}</div>
        <div style="background:rgba(52,211,153,.1);border:1px solid rgba(52,211,153,.2);border-radius:8px;padding:.6rem 1rem;font-size:.8rem;color:#34d399;margin-bottom:1rem;">&#10003; Available Now &mdash; Book Instantly</div>
        <div class="form-group">
          <label class="form-label">&#128197; Pickup Date</label>
          <div id="detail-from-anchor"></div>
        </div>
        <div class="form-group" style="margin-top:.5rem;">
          <label class="form-label">&#128197; Drop Date</label>
          <div id="detail-to-anchor"></div>
        </div>
        <button class="btn-book" onclick="goToBooking()">Book Now &rarr;</button>
        <p style="font-size:.75rem;color:var(--muted);margin-top:.8rem;text-align:center;">Free cancellation up to 24 hrs before pickup</p>
      </div>
    </div>`;

  goTo('detail');

  // Build a fresh RangePicker inside the detail card each time a vehicle is opened
  // Carry over whatever dates the user already has on the booking page
  const initFrom = bookRange ? bookRange.fromValue : _dpToday();
  const initTo   = bookRange ? bookRange.toValue   : _dpAddDays(_dpToday(), 1);

  detailRange = new RangePicker({
    fromAnchor:      document.getElementById('detail-from-anchor'),
    toAnchor:        document.getElementById('detail-to-anchor'),
    fromPlaceholder: 'Pickup date',
    toPlaceholder:   'Drop date',
    fromValue:       initFrom,
    toValue:         initTo,
    onFromChange: () => updatePriceBreakdown(),
    onToChange:   () => updatePriceBreakdown(),
  });
}

function goToBooking() {
  if (!currentUser) {
    _pendingPage = 'booking';
    openAuth();
    return;
  }
  _doGoToBooking();
}

function _doGoToBooking() {
  // Build vehicle summary
  const summary = document.getElementById('booking-vehicle-summary');
  summary.innerHTML = `<div style="font-size:3rem;">${currentVehicle.emoji}</div>
    <div><div style="font-weight:700;font-family:'Syne',sans-serif;font-size:1.1rem;">${currentVehicle.name}</div>
    <div style="color:var(--muted);font-size:.85rem;">${currentVehicle.brand} &bull; ${currentVehicle.type}</div>
    <div style="color:var(--accent);font-weight:700;">&#8377;${currentVehicle.price.toLocaleString()}/${currentVehicle.priceUnit}</div></div>`;

  selectedPickupOffice = null;
  selectedDropOffice   = null;

  // Carry dates from detail card → booking page
  if (detailRange) {
    const fromDate = detailRange.fromValue || _dpToday();
    const toDate   = detailRange.toValue   || _dpAddDays(fromDate, 1);
    bookRange.setFromValue(fromDate);
    bookRange.setToValue(toDate);
    bookRange._to.setMin(_dpAddDays(fromDate, 1));
  }

  // Reset license upload for fresh booking
  licenseFile = null;
  const li = document.getElementById('licenseInput');
  if (li) li.value = '';
  const prompt  = document.getElementById('license-upload-prompt');
  const preview = document.getElementById('license-preview');
  const dz      = document.getElementById('licenseDropzone');
  const imgPrev = document.getElementById('license-img-preview');
  if (prompt)  prompt.style.display  = 'block';
  if (preview) preview.style.display = 'none';
  if (dz)      { dz.classList.remove('has-file'); dz.style.borderColor = ''; dz.style.boxShadow = ''; }
  if (imgPrev) imgPrev.src = '';

  renderOffices(currentVehicle.city);
  updatePriceBreakdown();
  goTo('booking');
}

// Cache loaded offices so we don't re-fetch on every call
let _loadedOffices = [];

async function renderOffices(city) {
  const badge      = document.getElementById('pickup-city-badge');
  const pickupGrid = document.getElementById('pickup-offices');
  const dropGrid   = document.getElementById('drop-offices');
  const loading    = '<p style="color:var(--muted);font-size:.85rem;grid-column:1/-1;">Loading offices...</p>';

  badge.textContent = '📍 ' + (city || 'Select city');
  pickupGrid.innerHTML = loading;
  dropGrid.innerHTML   = loading;

  try {
    // Try PHP API first
    const offices = await OfficesAPI.byCity(city);
    _loadedOffices = offices;

    badge.textContent = '📍 ' + (city || 'Select city') + ' — ' + offices.length + ' offices';

    if (!offices.length) {
      const msg = '<p style="color:var(--muted);font-size:.85rem;grid-column:1/-1;">No offices found for this city.</p>';
      pickupGrid.innerHTML = msg;
      dropGrid.innerHTML   = msg;
      return;
    }

    pickupGrid.innerHTML = offices.map(o => officeCardHTML(o, 'pickup')).join('');
    dropGrid.innerHTML   = offices.map(o => officeCardHTML(o, 'drop')).join('');

  } catch(e) {
    // Fallback to hardcoded CITY_OFFICES if API unreachable
    console.warn('Offices API failed, using local data:', e.message);
    const offices = CITY_OFFICES[city] || [];
    _loadedOffices = offices;
    badge.textContent = '📍 ' + (city || 'Select city') + ' — ' + offices.length + ' offices';
    if (!offices.length) {
      const msg = '<p style="color:var(--muted);font-size:.85rem;grid-column:1/-1;">No offices found.</p>';
      pickupGrid.innerHTML = msg; dropGrid.innerHTML = msg; return;
    }
    pickupGrid.innerHTML = offices.map(o => officeCardHTML(o, 'pickup')).join('');
    dropGrid.innerHTML   = offices.map(o => officeCardHTML(o, 'drop')).join('');
  }
}

function officeCardHTML(o, role) {
  // Support both DB format (address) and local format (addr)
  const addr     = o.address || o.addr  || '';
  const timing   = o.timing  || '6 AM - 11 PM';
  const parking  = o.parking || 'Available';
  const area     = o.area    || o.distance || '';
  return `<div class="office-card" id="${role}-${o.id}" onclick="selectOffice('${role}', ${o.id})">
    <div class="off-name">${o.name}</div>
    <div class="off-addr">${addr}</div>
    <div class="off-meta">
      <span class="open">&#9679; ${timing}</span>
      <span>&#128663; ${parking}</span>
      ${area ? `<span>&#128197; ${area}</span>` : ''}
    </div>
  </div>`;
}

function selectOffice(role, id) {
  // Find office in cached list — supports both string and int IDs
  const office = _loadedOffices.find(o => String(o.id) === String(id));
  if (!office) return;

  // Normalise: ensure office has both .addr and .address set
  office.addr    = office.addr    || office.address || '';
  office.address = office.address || office.addr    || '';

  document.querySelectorAll(`[id^="${role}-"]`).forEach(c => c.classList.remove('selected'));
  const card = document.getElementById(role + '-' + id);
  if (card) card.classList.add('selected');

  if (role === 'pickup') selectedPickupOffice = office;
  else                   selectedDropOffice   = office;
}

function setSameAsPickup() {
  if(!selectedPickupOffice) { showToast('Please select a pickup office first'); return; }
  // Deselect all drop cards
  document.querySelectorAll('[id^="drop-"]').forEach(c => c.classList.remove('selected'));
  // Select the matching one
  const el = document.getElementById('drop-' + selectedPickupOffice.id);
  if(el) el.classList.add('selected');
  selectedDropOffice = selectedPickupOffice;
  showToast('Drop-off set to ' + selectedPickupOffice.name);
}

function updatePriceBreakdown() {
  if (!bookRange || !currentVehicle) return;
  const fromDate = bookRange.fromValue;
  const toDate   = bookRange.toValue;
  if (!fromDate || !toDate) return;
  const days = Math.max(1, Math.round((toDate - fromDate) / 86400000));
  const base  = currentVehicle.price * days;
  const tax   = Math.round(base * 0.18);
  const total = base + tax;
  bookingData = { days, base, tax, total };
  document.getElementById('book-price-breakdown').innerHTML = `
    <div class="price-row"><span>${currentVehicle.name}</span><span></span></div>
    <div class="price-row"><span>&#8377;${currentVehicle.price.toLocaleString()} &times; ${days} day${days>1?'s':''}</span><span>&#8377;${base.toLocaleString()}</span></div>
    <div class="price-row"><span>GST (18%)</span><span>&#8377;${tax.toLocaleString()}</span></div>
    <div class="price-row total"><span>Total</span><span>&#8377;${total.toLocaleString()}</span></div>`;
}
// (date change listeners handled by RangePicker instances)

// ===================== LICENSE UPLOAD =====================
let licenseFile = null;   // holds the File object

function licenseSelected(input) {
  const file = input.files[0];
  if (file) applyLicenseFile(file);
}

function licenseDragOver(e) {
  e.preventDefault();
  document.getElementById('licenseDropzone').classList.add('drag-over');
}

function licenseDragLeave(e) {
  document.getElementById('licenseDropzone').classList.remove('drag-over');
}

function licenseDrop(e) {
  e.preventDefault();
  const dz = document.getElementById('licenseDropzone');
  dz.classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file) applyLicenseFile(file);
}

function applyLicenseFile(file) {
  const allowed = ['image/jpeg','image/png','image/webp','application/pdf'];
  if (!allowed.includes(file.type)) {
    showToast('Please upload a JPG, PNG or PDF file', 'error'); return;
  }
  if (file.size > 5 * 1024 * 1024) {
    showToast('File size must be under 5MB', 'error'); return;
  }

  licenseFile = file;

  const dz      = document.getElementById('licenseDropzone');
  const prompt  = document.getElementById('license-upload-prompt');
  const preview = document.getElementById('license-preview');
  const imgPrev = document.getElementById('license-img-preview');
  const pdfPrev = document.getElementById('license-pdf-preview');
  const name    = document.getElementById('license-file-name');
  const size    = document.getElementById('license-file-size');

  prompt.style.display  = 'none';
  preview.style.display = 'flex';
  dz.classList.add('has-file');
  name.textContent = file.name;
  size.textContent = (file.size / 1024).toFixed(0) + ' KB';

  if (file.type === 'application/pdf') {
    imgPrev.style.display = 'none';
    pdfPrev.style.display = 'block';
  } else {
    pdfPrev.style.display = 'none';
    imgPrev.style.display = 'block';
    const reader = new FileReader();
    reader.onload = e => { imgPrev.src = e.target.result; };
    reader.readAsDataURL(file);
  }

  showToast('License uploaded ✓', 'success');
}

function removeLicense(e) {
  e.stopPropagation();
  licenseFile = null;
  document.getElementById('licenseInput').value = '';
  document.getElementById('license-upload-prompt').style.display = 'block';
  document.getElementById('license-preview').style.display       = 'none';
  document.getElementById('licenseDropzone').classList.remove('has-file');
  document.getElementById('license-img-preview').src = '';
}

function proceedToPayment() {
  if (!selectedPickupOffice) { showToast('Please select a pickup office', 'error'); return; }
  if (!selectedDropOffice)   { showToast('Please select a drop-off office', 'error'); return; }

  const dateFrom = bookRange ? bookRange.fromStr : '';
  const dateTo   = bookRange ? bookRange.toStr   : '';
  if (!dateFrom || !dateTo)  { showToast('Please select pickup and drop dates', 'error'); return; }

  // ── LICENSE CHECK — block if no file uploaded ──
  console.log('[DriveEasy] licenseFile =', licenseFile);
  if (!licenseFile) {
    console.log('[DriveEasy] No license — showing popup');
    showLicensePopup();
    return;
  }

  console.log('[DriveEasy] License OK — proceeding to payment');
  bookingData.pickup       = selectedPickupOffice.name + ', ' + (selectedPickupOffice.addr || selectedPickupOffice.address || '');
  bookingData.drop         = selectedDropOffice.name   + ', ' + (selectedDropOffice.addr   || selectedDropOffice.address   || '');
  bookingData.pickupOffice = selectedPickupOffice;
  bookingData.dropOffice   = selectedDropOffice;
  bookingData.timeFrom     = document.getElementById('book-time-from').value;
  bookingData.timeTo       = document.getElementById('book-time-to').value;
  bookingData.dateFrom     = dateFrom;
  bookingData.dateTo       = dateTo;

  openTerms();
}

// ===================== TERMS & CONDITIONS MODAL =====================
function openTerms() {
  const modal = document.getElementById('termsModal');
  const body  = document.getElementById('terms-scroll-body');
  const cb    = document.getElementById('terms-accept-checkbox');
  const btn   = document.getElementById('terms-confirm-btn');

  // Reset state every time modal opens
  cb.checked   = false;
  btn.disabled = true;
  body.classList.remove('scrolled-bottom');
  body.scrollTop = 0;

  modal.classList.add('open');

  // Detect when user has scrolled to bottom → remove the scroll hint
  body.onscroll = () => {
    if (body.scrollTop + body.clientHeight >= body.scrollHeight - 10) {
      body.classList.add('scrolled-bottom');
    }
  };
}

function closeTerms() {
  document.getElementById('termsModal').classList.remove('open');
}

function termsCheckChanged() {
  const checked = document.getElementById('terms-accept-checkbox').checked;
  document.getElementById('terms-confirm-btn').disabled = !checked;
}

function termsConfirmed() {
  if (!document.getElementById('terms-accept-checkbox').checked) return;
  closeTerms();

  // Re-enable pay button
  const btn = document.getElementById('pay-confirm-btn');
  if (btn) btn.disabled = false;

  // ── Vehicle summary ──
  document.getElementById('pay-vehicle-summary').innerHTML =
    '<div style="display:flex;gap:.9rem;align-items:center;">' +
      '<div style="font-size:2.2rem;">' + currentVehicle.emoji + '</div>' +
      '<div>' +
        '<div style="font-weight:700;font-family:\'Syne\',sans-serif;">' + currentVehicle.name + '</div>' +
        '<div style="color:var(--muted);font-size:.82rem;">' +
          bookingData.days + ' day' + (bookingData.days > 1 ? 's' : '') +
          ' &bull; ' + bookingData.dateFrom + ' &rarr; ' + bookingData.dateTo +
        '</div>' +
        '<div style="font-size:.8rem;margin-top:.3rem;color:var(--muted);">' +
          '&#8593; ' + selectedPickupOffice.name + '&nbsp;&nbsp;&#8595; ' + selectedDropOffice.name +
        '</div>' +
      '</div>' +
    '</div>';

  // ── Price breakdown ──
  document.getElementById('pay-price-breakdown').innerHTML =
    '<div class="price-row"><span>Base Rent (' + bookingData.days + ' day' + (bookingData.days > 1 ? 's' : '') + ' &times; &#8377;' + currentVehicle.price.toLocaleString() + ')</span><span>&#8377;' + bookingData.base.toLocaleString() + '</span></div>' +
    '<div class="price-row"><span>GST (18%)</span><span>&#8377;' + bookingData.tax.toLocaleString() + '</span></div>' +
    '<div class="price-row total"><span>Total Payable</span><span style="color:var(--accent);">&#8377;' + bookingData.total.toLocaleString() + '</span></div>';

  // ── Pay button amount ──
  const amountEl = document.getElementById('pay-btn-amount');
  if (amountEl) amountEl.textContent = '&#8377;' + bookingData.total.toLocaleString();
  const btnText = document.getElementById('pay-btn-text');
  if (btnText) btnText.textContent = 'Pay Now \u2022 \u20b9' + bookingData.total.toLocaleString();
  if (amountEl) amountEl.textContent = '';

  goTo('payment');
}

// ===================== PAYMENT PAGE =====================

function makeLocalBookingRef() {
  return 'DE' + Math.random().toString(36).substr(2, 8).toUpperCase();
}

function _showConfirmation(bid, pickup, drop) {
  document.getElementById('pay-processing-overlay').classList.remove('show');
  document.getElementById('conf-bid').textContent = '# ' + bid;
  document.getElementById('conf-details').innerHTML = `
    <div class="confirm-row"><span class="lbl">Vehicle</span><span>${currentVehicle.emoji} ${currentVehicle.name}</span></div>
    <div class="confirm-row"><span class="lbl">Pickup Date</span><span>${bookingData.dateFrom}${bookingData.timeFrom ? ' · ' + bookingData.timeFrom : ''}</span></div>
    <div class="confirm-row"><span class="lbl">Drop Date</span><span>${bookingData.dateTo}${bookingData.timeTo ? ' · ' + bookingData.timeTo : ''}</span></div>
    <div class="confirm-row"><span class="lbl">Pickup Office</span><span>${pickup}</span></div>
    <div class="confirm-row"><span class="lbl">Drop-off Office</span><span>${drop}</span></div>
    <div class="confirm-row"><span class="lbl">Duration</span><span>${bookingData.days} day${bookingData.days > 1 ? 's' : ''}</span></div>
    <div class="confirm-row"><span class="lbl">Amount Paid</span><span style="color:var(--accent);font-weight:700;">&#8377;${bookingData.total.toLocaleString()}</span></div>
    <div class="confirm-row"><span class="lbl">Status</span><span style="color:#34d399;font-weight:700;">&#10003; Confirmed</span></div>`;
  goTo('confirmation');
  showToast('Booking confirmed! 🎉  ID: #' + bid);
}

function _buildBookingPayload(licensePath) {
  return {
    vehicle_id:       currentVehicle.id,
    vehicle_name:     currentVehicle.name,
    vehicle_emoji:    currentVehicle.emoji,
    pickup_office_id: selectedPickupOffice.id,
    pickup_name:      selectedPickupOffice.name,
    drop_office_id:   selectedDropOffice.id,
    drop_name:        selectedDropOffice.name,
    date_from:        bookingData.dateFrom,
    date_to:          bookingData.dateTo,
    time_from:        bookingData.timeFrom || '10:00',
    time_to:          bookingData.timeTo   || '10:00',
    days:             bookingData.days,
    base_amount:      bookingData.base,
    tax_amount:       bookingData.tax,
    total_amount:     bookingData.total,
    payment_method:   'Online Payment',
    license_path:     licensePath || '',
    user_name:        currentUser?.name  || '',
    user_email:       currentUser?.email || '',
  };
}

function _saveOrderLocally(bid, status) {
  const newOrder = {
    id: bid,
    vehicle: currentVehicle,
    pickupOffice: selectedPickupOffice,
    dropOffice:   selectedDropOffice,
    ...bookingData,
    status,
    bookedAt:  new Date().toLocaleString(),
    userEmail: currentUser?.email || '',
    userName:  currentUser?.name  || '',
  };
  orders.unshift(newOrder);
  adminRecordBooking(newOrder);
  if (currentUser) adminRecordUser(currentUser);
  return newOrder;
}

async function confirmPayment() {
  if (!currentUser) { openAuth(); return; }

  const btn = document.getElementById('pay-confirm-btn');
  btn.disabled = true;

  const overlay = document.getElementById('pay-processing-overlay');
  overlay.classList.add('show');
  document.getElementById('pay-processing-title').textContent = 'Processing Payment…';
  document.getElementById('pay-processing-sub').textContent   = 'Please do not close this window';

  await new Promise(r => setTimeout(r, 1200));
  document.getElementById('pay-processing-title').textContent = 'Saving your booking…';
  document.getElementById('pay-processing-sub').textContent   = 'Almost done!';

  let dbResult = null;
  let dbError  = null;

  try {
    // Step 1: Upload license if available (non-blocking — proceed even if it fails)
    let licensePath = '';
    if (licenseFile) {
      try {
        const upload = await BookingsAPI.uploadLicense(licenseFile);
        licensePath = upload.path || '';
        console.log('✅ License uploaded:', licensePath);
      } catch(licErr) {
        console.warn('⚠️ License upload skipped:', licErr.message);
      }
    }

    // Step 2: Save booking to DB
    dbResult = await BookingsAPI.create(_buildBookingPayload(licensePath));
    console.log('✅ Booking saved to database:', dbResult.booking_ref);

  } catch(err) {
    dbError = err.message || String(err);
    console.error('❌ Booking DB save failed:', dbError);
  }

  if (dbResult && dbResult.booking_ref) {
    // SUCCESS — booking is in the database
    const bid = dbResult.booking_ref;
    bookingData.bookingId = bid;
    _saveOrderLocally(bid, 'confirmed');
    _showConfirmation(
      bid,
      dbResult.pickup_name || selectedPickupOffice.name,
      dbResult.drop_name   || selectedDropOffice.name
    );
  } else {
    // FALLBACK — XAMPP not running or DB error, save to localStorage only
    console.error('⛔ DB unavailable, using local storage. Error:', dbError);
    const bid = makeLocalBookingRef();
    bookingData.bookingId = bid;
    _saveOrderLocally(bid, 'confirmed');
    _showConfirmation(bid, selectedPickupOffice.name, selectedDropOffice.name);
    // Show error detail in toast so you can debug
    if (dbError) {
      setTimeout(() => showToast('⚠️ Not saved to DB: ' + dbError.substring(0, 60), 'error'), 1500);
    }
  }
}

// ── License missing popup ──
function showLicensePopup() {
  // Kill any existing
  const existing = document.getElementById('lic-popup');
  if (existing) existing.remove();

  const el = document.createElement('div');
  el.id = 'lic-popup';
  el.setAttribute('style', [
    'position:fixed',
    'top:0','left:0','right:0','bottom:0',
    'background:rgba(0,0,0,0.75)',
    'display:flex','align-items:center','justify-content:center',
    'z-index:99999',
    'padding:16px'
  ].join(';'));

  el.innerHTML = [
    '<div style="background:#111118;border:2px solid #f0c040;border-radius:18px;',
    'padding:32px 28px;max-width:400px;width:100%;text-align:center;',
    'box-shadow:0 20px 60px rgba(0,0,0,0.8);">',

    '<div style="font-size:48px;margin-bottom:16px;">🪪</div>',

    '<h2 style="font-family:sans-serif;color:#ffffff;font-size:20px;',
    'font-weight:800;margin:0 0 10px;">Driving License Required</h2>',

    '<p style="font-family:sans-serif;color:#888;font-size:14px;',
    'line-height:1.6;margin:0 0 6px;">',
    'Upload Driving License to proceed further',
    '</p>',

    '<p style="font-family:sans-serif;color:#555;font-size:13px;',
    'line-height:1.5;margin:0 0 24px;">',
    'A valid driving license photo is mandatory for all vehicle rentals.',
    '</p>',

    '<button id="lic-upload-btn" style="width:100%;background:#f0c040;color:#000;',
    'border:none;border-radius:10px;padding:13px;font-size:15px;',
    'font-weight:800;cursor:pointer;margin-bottom:10px;font-family:sans-serif;">',
    'Upload License Now →',
    '</button>',

    '<button id="lic-cancel-btn" style="width:100%;background:transparent;color:#666;',
    'border:1px solid rgba(255,255,255,0.12);border-radius:10px;padding:11px;',
    'font-size:14px;cursor:pointer;font-family:sans-serif;">',
    'Cancel',
    '</button>',

    '</div>'
  ].join('');

  document.body.appendChild(el);

  // Upload button — close popup, scroll to & highlight license dropzone, open picker
  document.getElementById('lic-upload-btn').onclick = function() {
    el.remove();
    setTimeout(function() {
      const dz = document.getElementById('licenseDropzone');
      if (dz) {
        dz.scrollIntoView({ behavior: 'smooth', block: 'center' });
        dz.style.borderColor = '#f0c040';
        dz.style.boxShadow   = '0 0 0 4px rgba(240,192,64,0.25)';
        setTimeout(function() {
          dz.style.borderColor = '';
          dz.style.boxShadow   = '';
        }, 2500);
        document.getElementById('licenseInput').click();
      }
    }, 300);
  };

  // Cancel button
  document.getElementById('lic-cancel-btn').onclick = function() { el.remove(); };

  // Backdrop click
  el.onclick = function(e) { if (e.target === el) el.remove(); };
}

function closeLicensePopup() {
  const el = document.getElementById('lic-popup');
  if (el) el.remove();
}

// ===================== PROFILE =====================
function activeTab(tab) {
  ['orders','active','edit'].forEach(t=>{
    document.getElementById('tab-'+t).classList.toggle('active', t===tab);
  });
  renderProfileContent(tab);
}
function renderProfile() {
  document.getElementById('profile-name').textContent = currentUser.name;
  document.getElementById('profile-email').textContent = currentUser.email;
  document.getElementById('profile-avatar').textContent = currentUser.avatar;
  renderProfileContent('orders');
}
async function renderProfileContent(tab) {
  const el = document.getElementById('profile-content');

  if (tab === 'orders') {
    el.innerHTML = '<div style="text-align:center;padding:2rem;color:var(--muted)">Loading bookings...</div>';

    // Merge: try PHP API first, then merge with localStorage orders
    let allOrders = [];

    try {
      const liveOrders = await BookingsAPI.list();
      if (liveOrders && liveOrders.length) {
        allOrders = liveOrders.map(o => ({
          id:           o.booking_ref,
          vehicleName:  o.vehicle_name,
          vehicleEmoji: o.vehicle_emoji || '🚗',
          vehicleBrand: o.vehicle_brand || '',
          vehicleType:  o.vehicle_type  || '',
          dateFrom:     o.date_from,
          dateTo:       o.date_to,
          timeFrom:     o.time_from || '',
          timeTo:       o.time_to   || '',
          days:         o.days,
          total:        o.total_amount,
          pickupName:   o.pickup_name || '',
          dropName:     o.drop_name   || '',
          status:       o.status,
          payStatus:    o.payment_status || 'paid',
          bookedAt:     o.created_at || '',
        }));
      }
    } catch(e) { /* API not available */ }

    // Merge local orders (localStorage + in-memory)
    const localOrders = getAdminBookings(currentUser?.email).filter(o =>
      currentUser && (o.userEmail === currentUser.email || !o.userEmail)
    );
    localOrders.forEach(lo => {
      const ref = lo.id || lo.booking_ref;
      if (!allOrders.find(o => o.id === ref)) {
        allOrders.push({
          id:           ref,
          vehicleName:  lo.vehicle?.name  || lo.vehicle_name  || '—',
          vehicleEmoji: lo.vehicle?.emoji || lo.vehicle_emoji || '🚗',
          vehicleBrand: lo.vehicle?.brand || lo.vehicle_brand || '',
          vehicleType:  lo.vehicle?.type  || lo.vehicle_type  || '',
          dateFrom:     lo.dateFrom || lo.date_from || '—',
          dateTo:       lo.dateTo   || lo.date_to   || '—',
          timeFrom:     lo.timeFrom || lo.time_from || '',
          timeTo:       lo.timeTo   || lo.time_to   || '',
          days:         lo.days || '—',
          total:        lo.total || lo.total_amount || 0,
          pickupName:   lo.pickupOffice?.name || lo.pickup_name || '—',
          dropName:     lo.dropOffice?.name   || lo.drop_name   || '—',
          status:       lo.status || 'confirmed',
          payStatus:    'paid',
          bookedAt:     lo.bookedAt || lo.created_at || '',
        });
      }
    });

    // Also include in-memory orders from this session
    orders.forEach(o => {
      if (!allOrders.find(x => x.id === o.id)) {
        allOrders.push({
          id:           o.id,
          vehicleName:  o.vehicle?.name  || '—',
          vehicleEmoji: o.vehicle?.emoji || '🚗',
          vehicleBrand: o.vehicle?.brand || '',
          vehicleType:  o.vehicle?.type  || '',
          dateFrom:     o.dateFrom || '—',
          dateTo:       o.dateTo   || '—',
          timeFrom:     o.timeFrom || '',
          timeTo:       o.timeTo   || '',
          days:         o.days || '—',
          total:        o.total || 0,
          pickupName:   o.pickupOffice?.name || '—',
          dropName:     o.dropOffice?.name   || '—',
          status:       o.status || 'confirmed',
          payStatus:    'paid',
          bookedAt:     o.bookedAt || '',
        });
      }
    });

    if (!allOrders.length) {
      el.innerHTML = `
        <div class="no-results">
          <span class="icon">📋</span>
          <p>No bookings yet.<br>
          <a onclick="goTo('home')" style="color:var(--accent);cursor:pointer;">Explore vehicles →</a></p>
        </div>`;
      return;
    }

    // Split active vs completed
    const active    = allOrders.filter(o => ['confirmed','active'].includes(o.status));
    const completed = allOrders.filter(o => !['confirmed','active'].includes(o.status));

    const renderOrder = (o) => {
      const statusColor = o.status === 'confirmed' || o.status === 'active' ? '#34d399'
                        : o.status === 'cancelled' ? '#e85d3a' : '#a78bfa';
      const statusLabel = o.status.charAt(0).toUpperCase() + o.status.slice(1);
      return `
        <div class="order-card">
          <div class="order-header">
            <div style="display:flex;align-items:center;gap:.7rem;">
              <div style="font-size:2rem;line-height:1;">${o.vehicleEmoji}</div>
              <div>
                <div style="font-family:'Syne',sans-serif;font-weight:700;font-size:.98rem;">${o.vehicleName}</div>
                <div style="color:var(--muted);font-size:.78rem;">${o.vehicleBrand}${o.vehicleBrand && o.vehicleType ? ' · ' : ''}${o.vehicleType}</div>
              </div>
            </div>
            <div style="text-align:right;">
              <div style="display:inline-block;padding:.22rem .75rem;border-radius:99px;font-size:.72rem;font-weight:700;background:${statusColor}20;color:${statusColor};">● ${statusLabel}</div>
              <div class="order-id" style="margin-top:.3rem;">#${o.id}</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem .8rem;font-size:.83rem;margin-top:.8rem;padding-top:.8rem;border-top:1px solid var(--border);">
            <div><span style="color:var(--muted);font-size:.75rem;display:block;margin-bottom:.1rem;">PICKUP DATE</span>${o.dateFrom}${o.timeFrom ? ' ' + o.timeFrom : ''}</div>
            <div><span style="color:var(--muted);font-size:.75rem;display:block;margin-bottom:.1rem;">DROP DATE</span>${o.dateTo}${o.timeTo ? ' ' + o.timeTo : ''}</div>
            <div><span style="color:var(--muted);font-size:.75rem;display:block;margin-bottom:.1rem;">PICKUP OFFICE</span>${o.pickupName}</div>
            <div><span style="color:var(--muted);font-size:.75rem;display:block;margin-bottom:.1rem;">DROP OFFICE</span>${o.dropName}</div>
            <div><span style="color:var(--muted);font-size:.75rem;display:block;margin-bottom:.1rem;">DURATION</span>${o.days} day${o.days > 1 ? 's' : ''}</div>
            <div><span style="color:var(--muted);font-size:.75rem;display:block;margin-bottom:.1rem;">AMOUNT PAID</span><strong style="color:var(--accent);font-size:.95rem;">&#8377;${Number(o.total).toLocaleString()}</strong></div>
          </div>
          ${o.bookedAt ? `<div style="font-size:.72rem;color:var(--muted);margin-top:.6rem;">Booked on ${o.bookedAt}</div>` : ''}
        </div>`;
    };

    let html = '';
    if (active.length) {
      html += `<div style="font-family:'Syne',sans-serif;font-weight:700;font-size:.8rem;color:var(--accent);letter-spacing:1px;text-transform:uppercase;margin-bottom:.7rem;">Active Bookings (${active.length})</div>`;
      html += active.map(renderOrder).join('');
    }
    if (completed.length) {
      html += `<div style="font-family:'Syne',sans-serif;font-weight:700;font-size:.8rem;color:var(--muted);letter-spacing:1px;text-transform:uppercase;margin:1.2rem 0 .7rem;">Past Bookings (${completed.length})</div>`;
      html += completed.map(renderOrder).join('');
    }
    el.innerHTML = html;

  } else if (tab === 'active') {
    el.innerHTML = '<div style="text-align:center;padding:2rem;color:var(--muted)">Loading...</div>';
    try {
      const liveOrders = await BookingsAPI.list();
      const active = liveOrders?.find(o => o.status === 'confirmed' || o.status === 'active');
      if (!active) {
        el.innerHTML = `<div class="no-results"><span class="icon">🚗</span><p>No active rental right now.</p></div>`;
        return;
      }
      el.innerHTML = `<div class="order-card">
        <div style="text-align:center;font-size:5rem;margin-bottom:1rem;">${active.vehicle_emoji || '🚗'}</div>
        <div style="text-align:center;font-family:'Syne',sans-serif;font-size:1.3rem;font-weight:800;">${active.vehicle_name}</div>
        <div style="text-align:center;color:var(--accent);margin-bottom:1.5rem;">#${active.booking_ref}</div>
        <div style="background:rgba(52,211,153,.1);border:1px solid rgba(52,211,153,.2);border-radius:8px;padding:.8rem;text-align:center;color:#34d399;font-weight:700;margin-bottom:1rem;">&#129001; Active Rental</div>
        <div class="confirm-details">
          <div class="confirm-row"><span class="lbl">Period</span><span>${active.date_from} → ${active.date_to}</span></div>
          <div class="confirm-row"><span class="lbl">Pickup</span><span>${active.pickup_name || '—'}</span></div>
          <div class="confirm-row"><span class="lbl">Drop</span><span>${active.drop_name || '—'}</span></div>
          <div class="confirm-row"><span class="lbl">Total Paid</span><span style="color:var(--accent);font-weight:700;">&#8377;${Number(active.total_amount).toLocaleString()}</span></div>
        </div>
      </div>`;
    } catch(e) {
      el.innerHTML = `<div class="no-results"><span class="icon">🚗</span><p>Could not load active rental.</p></div>`;
    }

  } else {
    // Edit profile tab
    el.innerHTML = `<div class="edit-form">
      <h3 style="font-family:'Syne',sans-serif;font-weight:700;margin-bottom:1.5rem;">Edit Profile</h3>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Full Name</label><input type="text" class="form-input" value="${currentUser.name}" id="edit-name"></div>
        <div class="form-group"><label class="form-label">Email</label><input type="email" class="form-input" value="${currentUser.email}" id="edit-email" disabled style="opacity:.5;cursor:not-allowed;"></div>
      </div>
      <div class="form-group"><label class="form-label">Phone</label><input type="tel" class="form-input" value="${currentUser.phone || ''}" id="edit-phone"></div>
      <div class="form-group"><label class="form-label">City</label>
        <select class="form-input" id="edit-city">
          ${['Bangalore','Mumbai','Delhi','Hyderabad','Chennai','Pune','Goa','Jaipur']
            .map(c => `<option${currentUser.city===c?' selected':''}>${c}</option>`).join('')}
        </select>
      </div>
      <button class="btn-primary" onclick="saveProfile()" style="width:auto;padding:.7rem 2rem;">Save Changes</button>
    </div>`;
  }
}

function saveProfile() {
  const btn  = document.querySelector('.edit-form .btn-primary');
  const name = document.getElementById('edit-name').value.trim();
  const phone= document.getElementById('edit-phone').value.trim();
  const city = document.getElementById('edit-city').value;
  if (!name) { showToast('Name cannot be empty', 'error'); return; }

  btn.textContent = 'Saving...'; btn.disabled = true;

  Auth.update(name, phone, city)
    .then(user => {
      currentUser.name  = user.full_name;
      currentUser.phone = user.phone;
      currentUser.city  = user.city;
      currentUser.avatar= user.avatar;
      updateNavProfile();
      document.getElementById('profile-name').textContent  = currentUser.name;
      document.getElementById('profile-email').textContent = currentUser.email;
      showToast('Profile updated! ✓');
    })
    .catch(e => showToast(e.message || 'Could not save profile', 'error'))
    .finally(() => { btn.textContent = 'Save Changes'; btn.disabled = false; });
}

// ===================== CHATBOT =====================
const BOT_REPLIES = {
  'availability': 'We have 1200+ vehicles across 20+ cities! Use the search on our homepage to check availability for your city and dates. 🚗',
  'pricing': 'Prices start from ₹400/day for scooty, ₹900/day for bikes, ₹1200/day for hatchbacks, and ₹4500+ for premium cars. Hourly rentals also available!',
  'book': 'Booking is easy! 1) Select your city & dates, 2) Browse vehicles, 3) Click Book Now, 4) Enter pickup details, 5) Pay & confirm. Done! 🎉',
  'pickup': 'Once booked, you\'ll receive a confirmation with pickup address. Show your booking ID (starts with DE) at the pickup point with a valid ID proof.',
  'contact': 'You can reach us at 1800-123-RENT (24/7) or email support@driveeasy.in. Our team responds within 2 hours! 💬',
  'cancel': 'Free cancellation up to 24 hours before pickup! After that, a 20% cancellation fee applies. Refunds in 3-5 business days.',
  'default': 'Thanks for asking! For specific queries, our team at 1800-123-RENT or support@driveeasy.in can help you best. 😊',
};
function getBotReply(msg) {
  msg = msg.toLowerCase();
  if(msg.includes('avail')||msg.includes('vehicle')) return BOT_REPLIES.availability;
  if(msg.includes('pric')||msg.includes('cost')||msg.includes('rate')) return BOT_REPLIES.pricing;
  if(msg.includes('book')||msg.includes('how to')||msg.includes('rent')) return BOT_REPLIES.book;
  if(msg.includes('pickup')||msg.includes('instruction')) return BOT_REPLIES.pickup;
  if(msg.includes('contact')||msg.includes('support')||msg.includes('help')) return BOT_REPLIES.contact;
  if(msg.includes('cancel')||msg.includes('refund')) return BOT_REPLIES.cancel;
  return BOT_REPLIES.default;
}
function openChat() { chatOpen=!chatOpen; document.getElementById('chatWindow').classList.toggle('open',chatOpen); }
function chatQ(q) {
  addChatMsg(q,'user');
  setTimeout(()=>addChatMsg(getBotReply(q),'bot'),600);
}
function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if(!msg) return;
  input.value='';
  chatQ(msg);
}
function addChatMsg(text, role) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg ' + role;
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

// ===================== TOAST =====================
function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  t.style.background = type==='error'?'var(--accent2)':'var(--accent)';
  setTimeout(()=>t.style.display='none', 3000);
}

// ===================== SEARCH =====================
function heroSearch() {
  const city = document.getElementById('hero-city').value;
  if(!city) { showToast('Please select a city first!'); return; }
  goTo('categories');
  document.getElementById('filter-city').value = city;
  applyFilters();
}

// Click outside dropdown to close
document.addEventListener('click', e => {
  if(!e.target.closest('.profile-dropdown')) closeDropdown();
});

// ============================================================
//  ADMIN PANEL — 100% client-side, no PHP/XAMPP needed
// ============================================================

// Admin identity — when this email+pass is used in the normal Login form,
// the ⚙ Admin button silently appears in the navbar.
const ADMIN_CREDENTIALS = {
  email:    'admin@driveeasy.com',
  password: 'admin123'
};

function _isAdminLogin(email, pass) {
  return email.toLowerCase().trim() === ADMIN_CREDENTIALS.email &&
         pass === ADMIN_CREDENTIALS.password;
}
function showAdminBtn() {} // kept for compatibility — admin btn removed from nav
function hideAdminBtn() {}

let currentAdmin    = null;
let adminDebounceT  = null;
// in-memory store for booked orders (also persisted to localStorage)
// adminBookings mirrors the `orders` array + anything saved across sessions
function getAdminBookings(forUser) {
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('de_admin_bookings') || '[]'); } catch(e){}
  // merge with in-memory orders (current session bookings)
  const allRefs = new Set(saved.map(b => b.id));
  (orders || []).forEach(o => { if (!allRefs.has(o.id)) saved.unshift(o); });
  // filter by user email only when requested (for profile page)
  if (forUser) saved = saved.filter(b => !b.userEmail || b.userEmail === forUser);
  return saved;
}
function saveAdminBookings(list) {
  try { localStorage.setItem('de_admin_bookings', JSON.stringify(list)); } catch(e){}
}
function getAdminUsers() {
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('de_admin_users') || '[]'); } catch(e){}
  // merge with current session users
  if (currentUser) {
    const exists = saved.find(u => u.email === currentUser.email);
    if (!exists) saved.unshift({ ...currentUser, joined: new Date().toLocaleDateString() });
  }
  return saved;
}
function saveAdminUser(user) {
  const list = getAdminUsers();
  if (!list.find(u => u.email === user.email)) {
    list.unshift({ ...user, joined: new Date().toLocaleDateString() });
    try { localStorage.setItem('de_admin_users', JSON.stringify(list)); } catch(e){}
  }
}
function getAdminVehicleStatus() {
  try { return JSON.parse(localStorage.getItem('de_vehicle_status') || '{}'); } catch(e){ return {}; }
}
function setAdminVehicleStatus(id, available) {
  const s = getAdminVehicleStatus(); s[id] = available;
  try { localStorage.setItem('de_vehicle_status', JSON.stringify(s)); } catch(e){}
}

// ── Enter admin panel (kept for any internal use) ──
function enterAdminPanel() {
  const name = currentAdmin?.name || 'Admin';
  const el = document.getElementById('ap-admin-name');
  if (el) el.textContent = name;
  const av = document.getElementById('ap-admin-avatar');
  if (av) av.textContent = name[0].toUpperCase();
  goTo('admin');
  adminTab('dashboard');
}

// ── Logout ──
function doAdminLogout() {
  currentAdmin = null;
  goTo('home');
  showToast('Admin logged out');
}

// ── Tab switching ──
function adminTab(tab) {
  document.querySelectorAll('.ap-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.ap-nav-item').forEach(n => n.classList.remove('active'));
  const tabEl  = document.getElementById('atab-' + tab);
  const navEl  = document.getElementById('anav-' + tab);
  if (tabEl) tabEl.classList.add('active');
  if (navEl) navEl.classList.add('active');
  const titles = { dashboard: 'Dashboard', users: 'Users', vehicles: 'Vehicles' };
  const titleEl = document.getElementById('admin-page-title');
  if (titleEl) titleEl.textContent = titles[tab] || tab;
  if (tab === 'dashboard') loadAdminDashboard();
  if (tab === 'users')     loadAdminUsers();
  if (tab === 'vehicles')  loadAdminVehicles();
}

// ── DASHBOARD ──
function loadAdminDashboard() {
  const bookings    = getAdminBookings();
  const users       = getAdminUsers();
  const vStatus     = getAdminVehicleStatus();
  const allVehicles = typeof VEHICLES !== 'undefined' ? VEHICLES : [];

  const totalRev     = bookings.reduce((s, b) => s + (+(b.total || b.total_amount || 0)), 0);
  const availVehicles = allVehicles.filter(v => vStatus[v.id] !== false).length;
  const todayStr     = new Date().toLocaleDateString();
  const todayB       = bookings.filter(b => (b.bookedAt || '').includes(todayStr) || (b.created_at || '').startsWith(new Date().toISOString().slice(0, 10)));
  const todayRev     = todayB.reduce((s, b) => s + (+(b.total || b.total_amount || 0)), 0);

  const set = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
  set('stat-bookings',       bookings.length.toLocaleString());
  set('stat-revenue',        '₹' + totalRev.toLocaleString());
  set('stat-users',          users.length.toLocaleString());
  set('stat-vehicles',       availVehicles + ' / ' + allVehicles.length);
  set('stat-today-bookings', todayB.length.toLocaleString());
  set('stat-today-revenue',  '₹' + todayRev.toLocaleString());

  // Update users count in sidebar nav
  const uc = document.getElementById('ap-users-count');
  if (uc) uc.textContent = users.length;

  // ── Bookings by City ──
  const cCount = {};
  bookings.forEach(b => {
    const city = b.vehicle?.city || b.vehicle_city || b.city || 'Other';
    cCount[city] = (cCount[city] || 0) + 1;
  });
  const cities = Object.entries(cCount).sort((a, b) => b[1] - a[1]);
  const cityEl = document.getElementById('admin-city-stats');
  if (cityEl) {
    if (!cities.length) {
      cityEl.innerHTML = `<div class="ap-empty"><div class="ap-empty-ico">🏙️</div><div class="ap-empty-txt">No data yet</div></div>`;
    } else {
      const maxC = Math.max(...cities.map(c => c[1]));
      cityEl.innerHTML = `<div class="ap-card-body">${cities.map(([city, cnt]) => `
        <div class="ap-bar-row">
          <div class="ap-bar-lbl">${city}</div>
          <div class="ap-bar-track"><div class="ap-bar-fill" style="width:${Math.round((cnt / maxC) * 100)}%"></div></div>
          <div class="ap-bar-num">${cnt}</div>
        </div>`).join('')}</div>`;
    }
  }

  // ── Top Vehicles ──
  const vCount = {};
  bookings.forEach(b => {
    const name  = b.vehicle?.name  || b.vehicle_name  || 'Unknown';
    const emoji = b.vehicle?.emoji || b.vehicle_emoji || '🚗';
    if (!vCount[name]) vCount[name] = { name, emoji, count: 0, rev: 0 };
    vCount[name].count++;
    vCount[name].rev += +(b.total || b.total_amount || 0);
  });
  const topV  = Object.values(vCount).sort((a, b) => b.count - a.count).slice(0, 6);
  const topVEl = document.getElementById('admin-top-vehicles');
  if (topVEl) {
    if (!topV.length) {
      topVEl.innerHTML = `<div class="ap-empty"><div class="ap-empty-ico">🚗</div><div class="ap-empty-txt">No booking data yet</div><div class="ap-empty-hint">Make a booking first</div></div>`;
    } else {
      const maxV = Math.max(...topV.map(v => v.count));
      topVEl.innerHTML = `<div class="ap-card-body">${topV.map(v => `
        <div class="ap-bar-row">
          <div class="ap-bar-lbl" title="${v.name}">${v.emoji} ${v.name}</div>
          <div class="ap-bar-track"><div class="ap-bar-fill" style="width:${Math.round((v.count / maxV) * 100)}%"></div></div>
          <div class="ap-bar-num">${v.count}</div>
        </div>`).join('')}</div>`;
    }
  }

  // ── Recent Bookings ──
  const rb = document.getElementById('admin-recent-bookings');
  if (rb) {
    const recent = bookings.slice(0, 6);
    rb.innerHTML = recent.length
      ? renderAdminBookingTable(recent, false)
      : `<div class="ap-empty"><div class="ap-empty-ico">📋</div><div class="ap-empty-txt">No bookings yet</div><div class="ap-empty-hint">Complete a booking on the site to see it here</div></div>`;
  }
}

// ── Shared booking table renderer ──
function renderAdminBookingTable(bookings, showUser) {
  return `<div class="ap-table-wrap"><table class="ap-table">
    <thead><tr>
      <th>Booking ID</th>
      ${showUser ? '<th>User</th>' : ''}
      <th>Vehicle</th>
      <th>Pickup → Drop</th>
      <th>Dates & Time</th>
      <th>Amount</th>
      <th>Status</th>
    </tr></thead>
    <tbody>
    ${bookings.map(b => {
      const status  = b.status || 'confirmed';
      const ref     = b.id || b.booking_ref || '—';
      const vname   = b.vehicle?.name  || b.vehicle_name  || '—';
      const vemoji  = b.vehicle?.emoji || b.vehicle_emoji || '🚗';
      const vbrand  = b.vehicle?.brand || b.vehicle_brand || '';
      const vtype   = b.vehicle?.type  || b.vehicle_type  || '';
      const pickup  = b.pickupOffice?.name || b.pickup_name  || '—';
      const drop    = b.dropOffice?.name   || b.drop_name    || '—';
      const dfrom   = b.dateFrom || b.date_from || '—';
      const dto     = b.dateTo   || b.date_to   || '—';
      const tfrom   = b.timeFrom || b.time_from || '';
      const tto     = b.timeTo   || b.time_to   || '';
      const days    = b.days || '?';
      const amt     = b.total || b.total_amount || 0;
      const uname   = b.userName  || b.user_name  || (b.userEmail ? b.userEmail.split('@')[0] : '—');
      const uemail  = b.userEmail || b.user_email || '';
      const uinit   = uname[0]?.toUpperCase() || '?';
      const stCls   = 'at-' + status;
      return `<tr>
        <td>
          <div class="at-ref">${ref}</div>
          <div class="at-sub">${b.bookedAt || b.created_at || ''}</div>
        </td>
        ${showUser ? `<td>
          <div style="display:flex;align-items:center;gap:.55rem;">
            <span class="at-avatar">${uinit}</span>
            <div>
              <div class="at-bold">${uname}</div>
              <div class="at-sub">${uemail}</div>
            </div>
          </div>
        </td>` : ''}
        <td>
          <div class="at-bold">${vemoji} ${vname}</div>
          <div class="at-sub">${vbrand}${vbrand && vtype ? ' · ' : ''}${vtype}</div>
        </td>
        <td>
          <div style="display:flex;align-items:center;gap:.3rem;">
            <span class="at-route"><span class="at-muted">↑</span> ${pickup}</span>
          </div>
          <div style="display:flex;align-items:center;gap:.3rem;margin-top:.2rem;">
            <span class="at-route"><span class="at-route-arrow">↓</span> ${drop}</span>
          </div>
        </td>
        <td>
          <div class="at-bold">${dfrom}${tfrom ? ' ' + tfrom : ''}</div>
          <div class="at-sub">→ ${dto}${tto ? ' ' + tto : ''} (${days}d)</div>
        </td>
        <td>
          <div class="at-bold">₹${(+amt).toLocaleString()}</div>
          <span class="at-badge at-paid">paid</span>
        </td>
        <td><span class="at-badge ${stCls}">${status}</span></td>
      </tr>`;
    }).join('')}
    </tbody></table></div>`;
}

// ── USERS TAB ──
function loadAdminUsers() {
  const search = (document.getElementById('user-search')?.value || '').toLowerCase();
  let users = getAdminUsers();
  if (search) users = users.filter(u =>
    (u.name || u.full_name || '').toLowerCase().includes(search) ||
    (u.email || '').toLowerCase().includes(search) ||
    (u.phone || '').includes(search)
  );

  const el = document.getElementById('admin-users-table');
  if (!el) return;

  const uc = document.getElementById('ap-users-count');
  if (uc) uc.textContent = users.length;

  if (!users.length) {
    el.innerHTML = `<div class="ap-empty">
      <div class="ap-empty-ico">👥</div>
      <div class="ap-empty-txt">No users registered yet</div>
      <div class="ap-empty-hint">Users appear here after signing up</div>
    </div>`;
    return;
  }

  const allBookings = getAdminBookings();

  el.innerHTML = `
    <div class="ap-count-badge" style="padding:0 1.2rem;padding-top:.9rem;">${users.length} user${users.length > 1 ? 's' : ''} registered</div>
    <div class="ap-table-wrap"><table class="ap-table">
      <thead><tr>
        <th>#</th><th>User</th><th>Email</th><th>Phone</th><th>City</th>
        <th>Bookings</th><th>Total Spent</th><th>Joined</th>
      </tr></thead>
      <tbody>
      ${users.map((u, i) => {
        const uName   = u.name || u.full_name || '?';
        const uEmail  = u.email || '';
        const uBooks  = allBookings.filter(b => !b.userEmail || b.userEmail === uEmail);
        const uSpent  = uBooks.reduce((s, b) => s + (+(b.total || b.total_amount || 0)), 0);
        return `<tr>
          <td class="at-muted">${String(i + 1).padStart(2, '0')}</td>
          <td>
            <div style="display:flex;align-items:center;gap:.6rem;">
              <span class="at-avatar">${uName[0].toUpperCase()}</span>
              <span class="at-bold">${uName}</span>
            </div>
          </td>
          <td class="at-muted">${uEmail}</td>
          <td class="at-muted">${u.phone || '—'}</td>
          <td class="at-muted">${u.city || '—'}</td>
          <td><strong style="color:var(--accent);font-family:'Syne',sans-serif;font-weight:800;">${uBooks.length || allBookings.length}</strong></td>
          <td class="at-bold">₹${uSpent.toLocaleString()}</td>
          <td class="at-muted">${u.joined || u.created_at || '—'}</td>
        </tr>`;
      }).join('')}
      </tbody>
    </table></div>`;
}

function debounceAdminUsers() {
  clearTimeout(adminDebounceT);
  adminDebounceT = setTimeout(loadAdminUsers, 320);
}

// ── VEHICLES TAB — shows booking details per booked vehicle ──
function loadAdminVehicles() {
  const cityF   = document.getElementById('vehicle-city-filter')?.value || '';
  const typeF   = document.getElementById('vehicle-type-filter')?.value || '';
  const vsearch = (document.getElementById('vehicle-search')?.value || '').toLowerCase();
  const allBookings = getAdminBookings();
  const users       = getAdminUsers();

  // Filter bookings by city/type/search
  let bookings = allBookings.filter(b => {
    const city  = (b.vehicle?.city  || b.vehicle_city  || '').toLowerCase();
    const type  = (b.vehicle?.type  || b.vehicle_type  || '').toLowerCase();
    const vname = (b.vehicle?.name  || b.vehicle_name  || '').toLowerCase();
    const uname = (b.userName || b.userEmail || '').toLowerCase();
    if (cityF && !city.includes(cityF.toLowerCase())) return false;
    if (typeF && !type.includes(typeF.toLowerCase())) return false;
    if (vsearch && !vname.includes(vsearch) && !uname.includes(vsearch) && !city.includes(vsearch)) return false;
    return true;
  });

  // Enrich with user info
  bookings = bookings.map(b => {
    if (!b.userName && b.userEmail) {
      const u = users.find(u => u.email === b.userEmail);
      if (u) b.userName = u.name || u.full_name;
    }
    return b;
  });

  const el = document.getElementById('admin-vehicles-table');
  if (!el) return;

  if (!bookings.length) {
    el.innerHTML = `<div class="ap-empty">
      <div class="ap-empty-ico">🚗</div>
      <div class="ap-empty-txt">No booked vehicles found</div>
      <div class="ap-empty-hint">Bookings will appear here after users complete a rental</div>
    </div>`;
    return;
  }

  el.innerHTML = `
    <div class="ap-count-badge" style="padding:0 1.2rem;padding-top:.9rem;">${bookings.length} booking${bookings.length > 1 ? 's' : ''} found</div>
    ${renderAdminBookingTable(bookings, true)}`;
}

function debounceAdminVehicles() {
  clearTimeout(adminDebounceT);
  adminDebounceT = setTimeout(loadAdminVehicles, 320);
}

function toggleVehicle(id, btn) {
  const vStatus = getAdminVehicleStatus();
  const current = vStatus[id] !== false;
  setAdminVehicleStatus(id, !current);
  btn.className   = 'ap-toggle ' + (!current ? 'available' : 'unavailable');
  btn.textContent = !current ? '● Available' : '○ Disabled';
  showToast('Vehicle ' + (!current ? 'enabled ✓' : 'disabled ✗'));
}

// Save user to admin store whenever they log in
function adminRecordUser(user) {
  if (user) saveAdminUser(user);
}

// Save booking to admin store when confirmed
function adminRecordBooking(booking) {
  const list = getAdminBookings();
  if (!list.find(b => (b.id || b.booking_ref) === booking.id)) {
    list.unshift(booking);
    saveAdminBookings(list);
  }
}
