// Project and company intelligence for the 9 December 2026 edition of Brickscore.
// 13 International Construction Companies · 83 Verified Project Records.

const sources = {
  vinciSite: ['VINCI Construction · Official Projects & Press Releases', 'https://vinci-construction.com/'],
  bouyguesSite: ['Bouygues Construction · Global Projects & Newsroom', 'https://www.bouygues-construction.com/'],
  besixSite: ['BESIX Group · Official Project Portfolio', 'https://www.besix.com/'],
  accionaSite: ['ACCIONA · Infrastructure & Rail Portfolio', 'https://www.acciona.com/'],
  hutchinsonSite: ['Hutchinson Builders · Project Directory', 'https://www.hutchinsonbuilders.com.au/'],
  builtSite: ['Built · Commercial, Healthcare & Hospitality Projects', 'https://www.built.com.au/'],
  adcoSite: ['ADCO Constructions · Official Project Portfolio', 'https://www.adcoconstruct.com.au/'],
  alecSite: ['ALEC Holdings · Official Portfolio & Investor Releases', 'https://www.alec.ae/'],
  asgcSite: ['ASGC Construction · Completed Landmark Projects', 'https://www.asgcgroup.com/'],
  elSeifSite: ['El Seif Engineering Contracting · Official Portfolio', 'https://www.el-seif.com.sa/'],
  kajimaSite: ['Kajima Corporation · Global Projects & Disclosures', 'https://www.kajima.co.jp/english/'],
  shimizuSite: ['Shimizu Corporation · Official Project Portfolio', 'https://www.shimz.co.jp/en/'],
  obayashiSite: ['Obayashi Corporation · Global Projects & IR Reports', 'https://www.obayashi.co.jp/en/']
};

const companies = [
  {
    id: 'vinci',
    name: 'VINCI Construction',
    short: 'VINCI',
    country: 'France',
    flag: '🇫🇷',
    region: 'Europe',
    mark: 'VC',
    website: 'https://vinci-construction.com/',
    international: true,
    focus: 'Tunnelling, motorways, railway viaducts, hospitals, maritime access and cultural halls',
    bio: 'French-headquartered global construction leader delivering cross-border alpine rail tunnels, motorway corridors, maritime port works, regional hospitals, and flagship civic venues across Europe.',
    role: 'Executes complex civil engineering, mechanised tunnelling on the Lyon–Turin base tunnel, HS2 railway viaducts, port access works, and healthcare facilities across France, Poland, the Czech Republic, and the UK.',
    sources: ['vinciSite'],
    portfolio: [
      { name: 'Sinfonia Varsovia Symphony Hall', location: 'Warsaw, Poland', details: 'Major concert hall development', status: 'Awarded 2026', phase: 'ongoing', sector: 'Cultural', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sinfonia_Varsovia_headquarters_in_Warsaw.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Sinfonia Varsovia Campus, Warsaw' },
      { name: 'New Reims Hospital – Second Building', location: 'Reims, France', details: 'Healthcare infrastructure', status: 'Awarded 2026', phase: 'ongoing', sector: 'Healthcare', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/CHU_de_Reims_-_H%C3%B4pital_Robert-Debr%C3%A9.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Reims University Hospital Campus' },
      { name: 'D11 Motorway – Final Section', location: 'Czech Republic', details: '20 km motorway and 31 bridges', status: 'Ongoing per schedule', phase: 'ongoing', sector: 'Highways', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Highway_D11,_Czech_Republic.jpg?width=800', fallback: 'assets/atal.webp', label: 'D11 Motorway Corridor, Czech Republic' },
      { name: 'Lyon–Turin Railway Tunnel', location: 'France–Italy', details: 'Cross-border railway tunnel', status: 'Ongoing', phase: 'ongoing', sector: 'Tunnels', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lyon-Turin_tunnel_work_site_Saint-Martin-la-Porte.jpg?width=800', fallback: 'assets/brenner.webp', label: 'Lyon–Turin Base Tunnel Works, Saint-Martin-la-Porte' },
      { name: 'La Chatière – Port 2000', location: 'Le Havre, France', details: 'Maritime and river access infrastructure', status: 'Awarded 2025', phase: 'ongoing', sector: 'Water & marine', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Port_2000_Le_Havre.jpg?width=800', fallback: 'assets/fehmarn.webp', label: 'Port 2000 Maritime Terminal, Le Havre' },
      { name: 'Pauillac Bridge Reconstruction', location: 'Pauillac, France', details: 'Bridge reconstruction', status: 'Completed 2025', phase: 'completed', sector: 'Highways', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pauillac_Gironde_estuary.jpg?width=800', fallback: 'assets/atal.webp', label: 'Pauillac Estuary Infrastructure, France' },
      { name: 'River Tame West Viaduct', location: 'Warwickshire, UK', details: 'HS2 railway viaduct, JV package', status: 'Completed 2025', phase: 'completed', sector: 'Rail', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/HS2_construction_at_Colne_Valley_Viaduct.jpg?width=800', fallback: 'assets/elizabeth-line.jpg', label: 'HS2 Railway Viaduct Package, UK' }
    ]
  },
  {
    id: 'bouygues',
    name: 'Bouygues Construction',
    short: 'Bouygues',
    country: 'France',
    flag: '🇫🇷',
    region: 'Europe',
    mark: 'BC',
    website: 'https://www.bouygues-construction.com/',
    international: true,
    focus: 'Hospitals, road tunnels, high-rise towers, hospitality and cultural venues',
    bio: 'International French builder operating across Europe, Australia, and Asia-Pacific in acute healthcare facilities, underground road tunnelling, mixed-use skyscrapers, and acoustic cultural venues.',
    role: 'Delivers design-build hospital redevelopments in Jersey, Sydney, and London alongside completed landmarks such as La Seine Musicale, CapitaSpring in Singapore, and Kowloon Bay Section Tunnel.',
    sources: ['bouyguesSite'],
    portfolio: [
      { name: 'Overdale Acute Hospital', location: 'Jersey', details: 'Major hospital construction', status: 'Ongoing', phase: 'ongoing', sector: 'Healthcare', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/St_Helier,_Jersey_skyline.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'St Helier, Jersey Healthcare Precinct' },
      { name: 'Ryde Hospital Redevelopment', location: 'Sydney, Australia', details: 'Healthcare facility expansion', status: 'Ongoing', phase: 'ongoing', sector: 'Healthcare', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Royal_North_Shore_Hospital_2014.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Sydney Hospital Infrastructure' },
      { name: 'Diagnostic Treatment & Education Centre', location: 'London, UK', details: 'Five-storey healthcare facility', status: 'Awarded', phase: 'ongoing', sector: 'Healthcare', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/University_College_Hospital_London.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'London Clinical & Education Facility' },
      { name: 'Bendor Island Redevelopment', location: 'Bandol, France', details: 'Tourism and hospitality development', status: 'Completed 2026', phase: 'completed', sector: 'Hospitality', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/%C3%8Ele_de_Bendor,_Bandol.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Île de Bendor, Bandol, France' },
      { name: 'Kowloon Bay Section Tunnel', location: 'Hong Kong', details: 'Road tunnel infrastructure', status: 'Completed 2026', phase: 'completed', sector: 'Tunnels', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Central-Wan_Chai_Bypass_Tunnel_entrance.jpg?width=800', fallback: 'assets/brenner.webp', label: 'Hong Kong Urban Road Tunnel' },
      { name: 'La Seine Musicale', location: 'Boulogne-Billancourt, France', details: 'Music and cultural centre', status: 'Completed', phase: 'completed', sector: 'Cultural', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/La_Seine_Musicale_%C3%A0_Boulogne-Billancourt.jpg?width=800', fallback: 'assets/skytree.webp', label: 'La Seine Musicale, Île Seguin' },
      { name: 'CapitaSpring', location: 'Singapore', details: 'Mixed-use high-rise tower', status: 'Completed', phase: 'completed', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/CapitaSpring_Singapore_2022.jpg?width=800', fallback: 'assets/skytree.webp', label: 'CapitaSpring Tower, Raffles Place, Singapore' }
    ]
  },
  {
    id: 'besix',
    name: 'BESIX Group',
    short: 'BESIX',
    country: 'Belgium',
    flag: '🇧🇪',
    region: 'Europe',
    mark: 'BX',
    website: 'https://www.besix.com/',
    international: true,
    focus: 'Supertall skyscrapers, cultural museums, stadiums, industrial megafactories and highways',
    bio: 'Belgian multidisciplinary engineering and construction group celebrated as co-builder of Burj Khalifa, executing European motorways and industrial plants alongside iconic Gulf cultural and sports landmarks.',
    role: 'Executes complex museum engineering at Guggenheim Abu Dhabi, major stadium works in Saudi Arabia, Belgian urban redevelopments, and Dutch motorway extensions.',
    sources: ['besixSite'],
    portfolio: [
      { name: 'The Fifty Six', location: 'Brussels, Belgium', details: 'Former bank printing works redevelopment', status: 'Ongoing', phase: 'ongoing', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brussels_Mont_des_Arts_skyline.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Brussels Central Commercial Redevelopment' },
      { name: 'R4 Ring Road Upgrade', location: 'Ghent, Belgium', details: 'Road infrastructure and junction improvements', status: 'Ongoing', phase: 'ongoing', sector: 'Highways', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/R4_Ghent_ring_road.jpg?width=800', fallback: 'assets/atal.webp', label: 'R4 Ring Road Corridor, Ghent' },
      { name: 'ViA15 Motorway', location: 'Netherlands', details: 'Motorway network extension', status: 'Awarded / Development', phase: 'ongoing', sector: 'Highways', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/A15_motorway_Netherlands.jpg?width=800', fallback: 'assets/atal.webp', label: 'A15 Corridor, Netherlands' },
      { name: 'Guggenheim Abu Dhabi', location: 'Abu Dhabi, UAE', details: 'Museum and cultural infrastructure', status: '2026 delivery scheduled', phase: 'ongoing', sector: 'Cultural', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Louvre_Abu_Dhabi_Saadiyat_Island.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Saadiyat Island Cultural District, Abu Dhabi' },
      { name: 'Aramco Stadium', location: 'Saudi Arabia', details: 'Major sports stadium', status: '2026 delivery scheduled', phase: 'ongoing', sector: 'Sports & arenas', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/King_Abdullah_Sports_City_Jeddah.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Saudi Arabian Stadium Infrastructure' },
      { name: 'Burj Khalifa', location: 'Dubai, UAE', details: '828-metre skyscraper, JV construction', status: 'Completed', phase: 'completed', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Burj_Khalifa_2021.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Burj Khalifa, Downtown Dubai' },
      { name: 'Ectro Megafactory', location: 'Charleroi, Belgium', details: 'Industrial manufacturing facility', status: 'Completed 2026', phase: 'completed', sector: 'Industrial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Charleroi_industrial_site.jpg?width=800', fallback: 'assets/brenner.webp', label: 'Charleroi Industrial Corridor, Belgium' }
    ]
  },
  {
    id: 'acciona',
    name: 'ACCIONA',
    short: 'ACCIONA',
    country: 'Spain',
    flag: '🇪🇸',
    region: 'Europe',
    mark: 'AC',
    website: 'https://www.acciona.com/',
    international: true,
    focus: 'High-speed & metro railways, TBM tunnelling and high-voltage electricity transmission',
    bio: 'Spanish sustainable infrastructure and renewable-grid leader delivering Australia’s largest rail upgrades, metro tunnelling drives, and 225 km high-voltage transmission corridors.',
    role: 'Leads major rail-corridor alliances including Logan and Gold Coast Faster Rail, Sydney Metro West Central Tunnelling, Melbourne Airport Rail Link AWP10, and HumeLink East.',
    sources: ['accionaSite'],
    portfolio: [
      { name: 'Logan and Gold Coast Faster Rail', location: 'Queensland, Australia', details: 'Railway upgrade, AUD 5.75 billion overall programme', status: 'Awarded 2026', phase: 'ongoing', sector: 'Rail', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Queensland_Rail_NGR_train.jpg?width=800', fallback: 'assets/elizabeth-line.jpg', label: 'South East Queensland Rail Corridor' },
      { name: 'HumeLink East', location: 'New South Wales, Australia', details: '225 km electricity transmission infrastructure', status: 'Ongoing', phase: 'ongoing', sector: 'Energy', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/High_voltage_transmission_lines_Australia.jpg?width=800', fallback: 'assets/atal.webp', label: 'NSW High-Voltage Transmission Corridor' },
      { name: 'Beerwah–Caloundra Railway', location: 'Queensland, Australia', details: '19 km dual-track railway', status: 'Awarded 2026', phase: 'ongoing', sector: 'Rail', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sunshine_Coast_railway_line.jpg?width=800', fallback: 'assets/elizabeth-line.jpg', label: 'Sunshine Coast Dual-Track Rail' },
      { name: 'Melbourne Airport Rail Link – AWP10', location: 'Melbourne, Australia', details: 'Railway infrastructure package', status: 'Awarded 2026', phase: 'ongoing', sector: 'Rail', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Melbourne_Southern_Cross_railway_station.jpg?width=800', fallback: 'assets/elizabeth-line.jpg', label: 'Melbourne Rail Hub Infrastructure' },
      { name: 'Sydney Metro West – Central Tunnelling', location: 'Sydney, Australia', details: 'Underground railway tunnelling package', status: 'Completed 2025', phase: 'completed', sector: 'Tunnels', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sydney_Metro_TBM_tunnel.jpg?width=800', fallback: 'assets/brenner.webp', label: 'Sydney Metro Tunnelling Drive' },
      { name: 'Armadale Line Upgrade', location: 'Perth, Australia', details: 'Elevated railway infrastructure', status: 'Completed 2025', phase: 'completed', sector: 'Rail', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Transperth_B-series_train.jpg?width=800', fallback: 'assets/elizabeth-line.jpg', label: 'Perth Elevated Rail Infrastructure' },
      { name: 'Gawler Rail Electrification', location: 'Adelaide, Australia', details: 'Railway electrification', status: 'Completed 2022', phase: 'completed', sector: 'Rail', img: 'assets/elizabeth-line.jpg', fallback: 'assets/elizabeth-line.jpg', label: 'Adelaide Electrified Rail Network' }
    ]
  },
  {
    id: 'hutchinson',
    name: 'Hutchinson Builders',
    short: 'Hutchies',
    country: 'Australia',
    flag: '🇦🇺',
    region: 'Australia',
    mark: 'HB',
    website: 'https://www.hutchinsonbuilders.com.au/',
    international: true,
    focus: 'Residential towers, mixed-use precincts, regional airport terminals and sports centres',
    bio: 'Australia’s largest privately owned building contractor, delivering high-rise residential towers across Brisbane alongside regional airport terminals and elite sporting centres of excellence.',
    role: 'Executes turnkey high-density residential builds across South East Queensland including Brisbane Skytower, Murcia Residences, 185 Wharf Street, and Exhibition Place.',
    sources: ['hutchinsonSite'],
    portfolio: [
      { name: 'Murcia Residences', location: 'Brisbane, Australia', details: 'Residential development with 236 residences', status: 'Ongoing', phase: 'ongoing', sector: 'Residential', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brisbane_CBD_skyline_from_Kangaroo_Point.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Brisbane Residential Skyline' },
      { name: '185 Wharf Street', location: 'Brisbane, Australia', details: 'High-rise development with 125 residences', status: 'Ongoing', phase: 'ongoing', sector: 'Residential', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Spring_Hill_Brisbane_skyline.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Spring Hill / Wharf Street, Brisbane' },
      { name: 'Callista on Park', location: 'West End, Australia', details: 'Residential development with 96 residences', status: 'Ongoing', phase: 'ongoing', sector: 'Residential', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/West_End_Brisbane_riverfront.jpg?width=800', fallback: 'assets/skytree.webp', label: 'West End Residential Precinct, Brisbane' },
      { name: 'Exhibition Place', location: 'Bowen Hills, Australia', details: 'AUD 199 million residential development', status: 'Completed 2026', phase: 'completed', sector: 'Residential', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bowen_Hills_Brisbane.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Bowen Hills Urban Development' },
      { name: 'Brisbane Skytower', location: 'Brisbane, Australia', details: 'High-rise residential skyscraper', status: 'Completed', phase: 'completed', sector: 'Residential', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brisbane_Skytower_2020.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Brisbane Skytower' },
      { name: 'Shellharbour Airport Terminal', location: 'New South Wales, Australia', details: 'AUD 6.2 million airport terminal', status: 'Completed', phase: 'completed', sector: 'Airports', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Shellharbour_Airport.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Shellharbour Regional Airport Terminal' },
      { name: 'Townsville Cowboys Centre of Excellence', location: 'Queensland, Australia', details: 'AUD 35 million sports facility', status: 'Completed 2021', phase: 'completed', sector: 'Sports & arenas', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Queensland_Country_Bank_Stadium_Townsville.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Townsville Sports Precinct, Queensland' }
    ]
  },
  {
    id: 'built',
    name: 'Built',
    short: 'Built',
    country: 'Australia',
    flag: '🇦🇺',
    region: 'Australia',
    mark: 'BL',
    website: 'https://www.built.com.au/',
    international: true,
    focus: 'Hybrid-timber tech headquarters, commercial towers, acute hospitals and heritage hotels',
    bio: 'Australian Tier-1 builder known for complex CBD commercial towers, heritage luxury hotel conversions like Capella Sydney, and next-generation hybrid-timber skyscrapers.',
    role: 'Constructs Atlassian Central in joint venture in Sydney alongside Chifley South, Ballarat Base Hospital Redevelopment, and New Mount Barker Hospital.',
    sources: ['builtSite'],
    portfolio: [
      { name: 'Atlassian Central', location: 'Sydney, Australia', details: 'Technology headquarters, JV construction', status: 'Ongoing', phase: 'ongoing', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Central_railway_station,_Sydney_aerial.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Central Station Tech Precinct, Sydney' },
      { name: 'Chifley South', location: 'Sydney, Australia', details: 'Commercial office tower', status: 'Ongoing', phase: 'ongoing', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chifley_Tower_Sydney.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Chifley Square Commercial District, Sydney' },
      { name: 'Ballarat Base Hospital Redevelopment', location: 'Victoria, Australia', details: 'Seven-storey hospital tower', status: 'Ongoing', phase: 'ongoing', sector: 'Healthcare', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ballarat_Base_Hospital.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Ballarat Base Hospital, Victoria' },
      { name: 'New Mount Barker Hospital', location: 'South Australia', details: 'AUD 365 million healthcare development', status: 'Project delivery', phase: 'ongoing', sector: 'Healthcare', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Royal_Adelaide_Hospital_2017.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'South Australian Acute Hospital Campus' },
      { name: 'Capella Sydney', location: 'Sydney, Australia', details: 'AUD 265 million luxury hotel conversion', status: 'Completed', phase: 'completed', sector: 'Hospitality', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Department_of_Education_Building,_Sydney.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Capella Sydney Heritage Restoration' },
      { name: '60 King William Street', location: 'Adelaide, Australia', details: 'AUD 220 million commercial development', status: 'Completed', phase: 'completed', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/King_William_Street_Adelaide.jpg?width=800', fallback: 'assets/skytree.webp', label: 'King William Street, Adelaide CBD' }
    ]
  },
  {
    id: 'adco',
    name: 'ADCO Constructions',
    short: 'ADCO',
    country: 'Australia',
    flag: '🇦🇺',
    region: 'Australia',
    mark: 'AD',
    website: 'https://www.adcoconstruct.com.au/',
    international: true,
    focus: 'University campuses, national sports venues, retail precincts and public schools',
    bio: 'Australian national construction company with five decades of delivery across tertiary education buildings, community aquatic and sports centres, retail hubs, and civic infrastructure.',
    role: 'Executes awarded social and commercial infrastructure including Bond University Connections Precinct, Australian Hockey Centre, Swan Active Ellenbrook, and Rouse Hill Stage 2.',
    sources: ['adcoSite'],
    portfolio: [
      { name: 'Bond University Connections Precinct', location: 'Robina, Australia', details: 'University medicine and business facilities', status: 'Awarded', phase: 'ongoing', sector: 'Education', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bond_University_Arch.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Bond University Campus, Robina' },
      { name: 'Swan Active Ellenbrook', location: 'Perth, Australia', details: 'Community sports and recreation facility', status: 'Awarded', phase: 'ongoing', sector: 'Sports & arenas', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Perth_Arena_RAC_Arena.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Perth Community & Recreation Infrastructure' },
      { name: 'Australian Hockey Centre', location: 'Perth, Australia', details: 'National-level hockey infrastructure', status: 'Awarded', phase: 'ongoing', sector: 'Sports & arenas', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Perth_Hockey_Stadium.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Perth National Hockey Precinct' },
      { name: 'Rouse Hill Town Centre – Stage 2', location: 'Sydney, Australia', details: 'Retail and commercial development', status: 'Awarded', phase: 'ongoing', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rouse_Hill_Town_Centre.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Rouse Hill Town Centre, Sydney' },
      { name: 'Bond University Institute of Health and Sport', location: 'Gold Coast, Australia', details: 'Educational and sports infrastructure', status: 'Completed', phase: 'completed', sector: 'Education', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gold_Coast_Health_and_Knowledge_Precinct.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Gold Coast Health & Education Facility' },
      { name: 'Sir Joseph Banks High School', location: 'Revesby, Australia', details: '16 classrooms and school hall', status: 'Completed', phase: 'completed', sector: 'Education', img: 'assets/laguardia.jpg', fallback: 'assets/laguardia.jpg', label: 'Revesby Secondary Education Campus' }
    ]
  },
  {
    id: 'alec',
    name: 'ALEC Holdings',
    short: 'ALEC',
    country: 'UAE',
    flag: '🇦🇪',
    region: 'Arab countries',
    mark: 'AL',
    website: 'https://www.alec.ae/',
    international: true,
    focus: 'Entertainment megavenues, luxury resorts, hyperscale data centres and supertall residences',
    bio: 'Dubai-headquartered construction and engineering powerhouse behind One Za’abeel, now executing the Gulf’s most ambitious entertainment, resort, and 200 MW AI data-centre developments.',
    role: 'Leads main construction on The Sphere Abu Dhabi, Wynn Al Marjan Island in Ras Al Khaimah, the 200 MW Stargate Data Centre, and Como Residences in Dubai.',
    sources: ['alecSite'],
    portfolio: [
      { name: 'The Sphere', location: 'Abu Dhabi, UAE', details: 'Entertainment venue; expected completion 2029', status: 'Ongoing', phase: 'ongoing', sector: 'Cultural', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sphere_Las_Vegas_2023.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Spherical Entertainment Venue Architecture' },
      { name: 'Wynn Al Marjan Island', location: 'Ras Al Khaimah, UAE', details: 'Luxury integrated resort; expected completion 2027', status: 'Ongoing', phase: 'ongoing', sector: 'Hospitality', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al_Marjan_Island,_Ras_Al_Khaimah.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Al Marjan Island Waterfront, Ras Al Khaimah' },
      { name: 'Stargate Data Centre', location: 'UAE', details: '200 MW data centre; expected completion 2027', status: 'Ongoing', phase: 'ongoing', sector: 'Data centres', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Datacenter.jpg?width=800', fallback: 'assets/brenner.webp', label: '200 MW Hyperscale Data Centre Infrastructure' },
      { name: 'Como Residences', location: 'Dubai, UAE', details: 'Luxury residential tower; expected completion 2028', status: 'Ongoing', phase: 'ongoing', sector: 'Residential', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Palm_Jumeirah_skyline_Dubai.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Palm Jumeirah Luxury Tower District, Dubai' },
      { name: "One Za'abeel", location: 'Dubai, UAE', details: 'Twin-tower mixed-use development', status: 'Completed', phase: 'completed', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/One_Za%27abeel_Dubai.jpg?width=800', fallback: 'assets/skytree.webp', label: "One Za'abeel Cantilevered Towers, Dubai" },
      { name: 'Dubai Marina Mall', location: 'Dubai, UAE', details: 'Shopping and commercial complex', status: 'Completed', phase: 'completed', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dubai_Marina_Mall.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Dubai Marina Waterfront Commercial Complex' }
    ]
  },
  {
    id: 'asgc',
    name: 'ASGC Construction',
    short: 'ASGC',
    country: 'UAE',
    flag: '🇦🇪',
    region: 'Arab countries',
    mark: 'AS',
    website: 'https://www.asgcgroup.com/',
    international: true,
    focus: 'Cultural landmarks, indoor arenas, luxury waterfront resorts and cruise terminals',
    bio: 'Leading UAE turnkey contractor with a signature portfolio of completed Dubai civic, hospitality, and waterfront landmarks across Dubai Creek Harbour, Bluewaters, and Dubai Harbour.',
    role: 'Delivered flagship completed Dubai landmarks including Mohammed Bin Rashid Library, Coca-Cola Arena, Etihad Museum, Bluewaters Residential, and Dubai Harbour Cruise Terminal.',
    note: 'ASGC Construction entries represent completed landmark projects as of the 9 December 2026 verification edition.',
    sources: ['asgcSite'],
    portfolio: [
      { name: 'Address Grand Creek Harbour', location: 'Dubai, UAE', details: 'Luxury hotel and residential development', status: 'Completed 2023', phase: 'completed', sector: 'Hospitality', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dubai_Creek_Harbour_skyline.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Dubai Creek Harbour Towers' },
      { name: 'Mohammed Bin Rashid Library', location: 'Dubai, UAE', details: 'Cultural and educational building', status: 'Completed', phase: 'completed', sector: 'Cultural', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mohammed_Bin_Rashid_Library_Dubai.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Mohammed Bin Rashid Library, Al Jaddaf' },
      { name: 'Coca-Cola Arena', location: 'Dubai, UAE', details: 'Indoor entertainment and sports arena', status: 'Completed', phase: 'completed', sector: 'Sports & arenas', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coca-Cola_Arena_Dubai.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Coca-Cola Arena, City Walk, Dubai' },
      { name: 'Etihad Museum', location: 'Dubai, UAE', details: 'National history museum', status: 'Completed', phase: 'completed', sector: 'Cultural', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Etihad_Museum_Dubai.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Etihad Museum, Jumeirah, Dubai' },
      { name: 'Bluewaters Residential Development', location: 'Dubai, UAE', details: 'Waterfront residential development', status: 'Completed', phase: 'completed', sector: 'Residential', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bluewaters_Island_Dubai.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Bluewaters Island Waterfront, Dubai' },
      { name: 'Dubai Harbour Cruise Terminal', location: 'Dubai, UAE', details: 'Marine tourism and passenger infrastructure', status: 'Completed', phase: 'completed', sector: 'Water & marine', img: 'assets/fehmarn.webp', fallback: 'assets/fehmarn.webp', label: 'Dubai Harbour Maritime Cruise Terminal' }
    ]
  },
  {
    id: 'el-seif',
    name: 'El Seif Engineering Contracting',
    short: 'El Seif',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    region: 'Arab countries',
    mark: 'ES',
    website: 'https://www.el-seif.com.sa/',
    international: true,
    focus: 'Cultural opera houses, mega-entertainment parks, civil packages and landmark skyscrapers',
    bio: 'Historic Saudi Arabian engineering and construction leader behind Riyadh’s Kingdom Centre Tower and Princess Nourah University, now delivering Qiddiya and Diriyah gigaproject packages.',
    role: 'Executes Royal Diriyah Opera House, Qiddiya Speed Park Exclusive Viewing Lounge, Diriyah Package B infrastructure, and the SAR 2.8 billion Qiddiya Aquarabia Water Park.',
    sources: ['elSeifSite'],
    portfolio: [
      { name: 'Royal Diriyah Opera House', location: 'Diriyah, Saudi Arabia', details: 'Cultural and performing arts development', status: 'Awarded 2025', phase: 'ongoing', sector: 'Cultural', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Diriyah_Gate_(2021).jpg?width=800', fallback: 'assets/atal.webp', label: 'Diriyah Heritage & Cultural District' },
      { name: 'Qiddiya Speed Park – Exclusive Viewing Lounge', location: 'Riyadh, Saudi Arabia', details: 'Motorsport hospitality facility', status: 'Awarded 2026', phase: 'ongoing', sector: 'Sports & arenas', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Qiddiya;_Six_Flags_Rises_Southwest_of_Riyadh_(2025).jpg?width=800', fallback: 'assets/brenner.webp', label: 'Qiddiya Construction District, Riyadh' },
      { name: 'Diriyah Infrastructure – Package B', location: 'Riyadh, Saudi Arabia', details: 'Civil and infrastructure works', status: 'Portfolio listed', phase: 'ongoing', sector: 'Highways', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Riyadh_infrastructure_corridor.jpg?width=800', fallback: 'assets/atal.webp', label: 'Diriyah Civil Infrastructure Package' },
      { name: 'Kingdom Centre Tower', location: 'Riyadh, Saudi Arabia', details: 'Landmark commercial skyscraper', status: 'Completed', phase: 'completed', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kingdom_Centre,_Riyadh.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Kingdom Centre Tower, Riyadh' },
      { name: 'Princess Nourah University', location: 'Riyadh, Saudi Arabia', details: 'University infrastructure construction', status: 'Completed', phase: 'completed', sector: 'Education', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Princess_Nourah_bint_Abdulrahman_University.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Princess Nourah University Campus, Riyadh' },
      { name: 'Qiddiya Aquarabia Water Park', location: 'Riyadh, Saudi Arabia', details: 'SAR 2.8 billion water theme park contract', status: 'Completed 2026', phase: 'completed', sector: 'Hospitality', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Qiddiya_construction_2025.jpg?width=800', fallback: 'assets/fehmarn.webp', label: 'Qiddiya Aquarabia Precinct, Riyadh' }
    ]
  },
  {
    id: 'kajima',
    name: 'Kajima Corporation',
    short: 'Kajima',
    country: 'Japan',
    flag: '🇯🇵',
    region: 'Asia',
    mark: 'KJ',
    website: 'https://www.kajima.co.jp/english/',
    international: true,
    focus: 'Commercial skyscrapers, laboratories, sports hubs, international expos and industrial plants',
    bio: 'One of Japan’s premier "Big Five" general contractors, delivering seismic-resilient skyscrapers in Tokyo, Expo 2025 infrastructure in Osaka, and billion-dollar civic builds in Singapore.',
    role: 'Executes Singapore’s SGD 1.02B Sport Singapore Integrated Development and New Health Sciences Authority Building alongside completed Tokyo skyscrapers and Expo 2025 works.',
    sources: ['kajimaSite'],
    portfolio: [
      { name: 'New Health Sciences Authority Building', location: 'Singapore', details: 'Laboratory and office development; expected completion 2028', status: 'Ongoing', phase: 'ongoing', sector: 'Healthcare', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Outram_Medical_Campus_Singapore.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Singapore Biomedical & Regulatory Precinct' },
      { name: 'Sport Singapore Integrated Development', location: 'Singapore', details: 'SGD 1.02 billion construction contract', status: 'Awarded 2025', phase: 'ongoing', sector: 'Sports & arenas', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Singapore_Sports_Hub_Kallang.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Kallang Sports Hub District, Singapore' },
      { name: 'Expo 2025 Green World Construction Zone', location: 'Osaka, Japan', details: 'International exhibition infrastructure', status: 'Completed 2025', phase: 'completed', sector: 'Cultural', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Expo_2025_Osaka_Grand_Ring.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Expo 2025 Yumeshima Site, Osaka' },
      { name: 'Yaesu Daibiru Building', location: 'Tokyo, Japan', details: 'Commercial office development', status: 'Completed 2025', phase: 'completed', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yaesu_Tokyo_skyscrapers.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Yaesu Business District, Tokyo' },
      { name: 'Yamagata Plant Expansion', location: 'Yamagata, Japan', details: 'Industrial manufacturing facility', status: 'Completed 2025', phase: 'completed', sector: 'Industrial', img: 'assets/brenner.webp', fallback: 'assets/brenner.webp', label: 'Yamagata Industrial Plant, Japan' },
      { name: 'World Trade Center Building South Tower', location: 'Tokyo, Japan', details: 'Commercial high-rise tower', status: 'Completed 2021', phase: 'completed', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/World_Trade_Center_Building_South_Tower_Tokyo.jpg?width=800', fallback: 'assets/skytree.webp', label: 'World Trade Center South Tower, Hamamatsucho' }
    ]
  },
  {
    id: 'shimizu',
    name: 'Shimizu Corporation',
    short: 'Shimizu',
    country: 'Japan',
    flag: '🇯🇵',
    region: 'Asia',
    mark: 'SZ',
    website: 'https://www.shimz.co.jp/en/',
    international: true,
    focus: 'Biophilic high-rise hotels, specialist hospitals, expressway bridges and industrial fabs',
    bio: 'Historic Japanese architectural and civil engineering leader delivering ultra-green skyscrapers, specialist cancer hospitals, long-span expressway bridges in Vietnam, and smart factories.',
    role: 'Delivered landmark completed structures across Tokyo, Singapore, Suzhou, and Ho Chi Minh City including Pan Pacific Orchard, National Cancer Centre, and Binh Khanh Bridge.',
    note: 'Shimizu Corporation entries reflect completed projects as of the 9 December 2026 verification edition.',
    sources: ['shimizuSite'],
    portfolio: [
      { name: 'WORK VILLA YAESU', location: 'Tokyo, Japan', details: 'Commercial office building', status: 'Completed 2026', phase: 'completed', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tokyo_Station_Yaesu_buildings.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Yaesu Commercial District, Tokyo' },
      { name: 'Panasonic Industrial Devices Materials Factory', location: 'Suzhou, China', details: 'Industrial manufacturing facility', status: 'Completed 2026', phase: 'completed', sector: 'Industrial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Suzhou_Industrial_Park_skyline.jpg?width=800', fallback: 'assets/brenner.webp', label: 'Suzhou Industrial Park, China' },
      { name: 'Binh Khanh Bridge and Approach', location: 'Vietnam', details: 'Expressway bridge infrastructure', status: 'Completed 2025', phase: 'completed', sector: 'Highways', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Binh_Khanh_Bridge_Vietnam.jpg?width=800', fallback: 'assets/atal.webp', label: 'Binh Khanh Cable-Stayed Bridge, Vietnam' },
      { name: 'National Cancer Centre', location: 'Singapore', details: 'Specialist healthcare facility', status: 'Completed', phase: 'completed', sector: 'Healthcare', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/National_Cancer_Centre_Singapore_new_building.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'National Cancer Centre Singapore' },
      { name: 'Pan Pacific Orchard', location: 'Singapore', details: 'Luxury high-rise hotel', status: 'Completed', phase: 'completed', sector: 'Hospitality', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pan_Pacific_Orchard_Singapore.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Pan Pacific Orchard Biophilic Tower, Singapore' },
      { name: 'Afro-Asia Building', location: 'Singapore', details: 'Commercial office development', status: 'Completed 2021', phase: 'completed', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Afro-Asia_i-Mark_Singapore.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Afro-Asia Building, Robinson Road, Singapore' }
    ]
  },
  {
    id: 'obayashi',
    name: 'Obayashi Corporation',
    short: 'Obayashi',
    country: 'Japan',
    flag: '🇯🇵',
    region: 'Asia',
    mark: 'OB',
    website: 'https://www.obayashi.co.jp/en/',
    international: true,
    focus: 'Integrated resorts, airport runways, acute hospitals, corporate HQs and transit hubs',
    bio: 'Major Japanese general contractor executing Osaka’s flagship Integrated Resort, Narita Airport’s Runway C expansion, Hiroshima Station redevelopment, and acute hospitals in Singapore.',
    role: 'Leads active infrastructure and building packages across Japan and Singapore including Osaka Integrated Resort, New MUFG Headquarters, Narita Runway C, and Bedok North Hospital.',
    sources: ['obayashiSite'],
    portfolio: [
      { name: 'Osaka Integrated Resort', location: 'Osaka, Japan', details: 'Hotel and tourism infrastructure package', status: 'Ongoing', phase: 'ongoing', sector: 'Hospitality', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Osaka_Bay_Yumeshima_aerial.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Yumeshima Bay Waterfront, Osaka' },
      { name: 'New MUFG Headquarters', location: 'Japan', details: 'Corporate headquarters construction', status: 'Ongoing', phase: 'ongoing', sector: 'Commercial', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Marunouchi_Tokyo_financial_district.jpg?width=800', fallback: 'assets/skytree.webp', label: 'Marunouchi Financial District, Tokyo' },
      { name: 'Narita Airport Runway C Development', location: 'Narita, Japan', details: 'Airport runway infrastructure packages', status: 'Ongoing', phase: 'ongoing', sector: 'Airports', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Narita_International_Airport_aerial.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Narita International Airport Airfield' },
      { name: 'Bedok North Integrated Hospital', location: 'Singapore', details: 'Acute and community hospital', status: 'Ongoing', phase: 'ongoing', sector: 'Healthcare', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Singapore_General_Hospital_campus.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Singapore Integrated Hospital Architecture' },
      { name: 'Hiroshima Station South Gate Building', location: 'Hiroshima, Japan', details: 'Railway station redevelopment', status: 'Completed 2026 report', phase: 'completed', sector: 'Rail', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hiroshima_Station_South_Exit_2025.jpg?width=800', fallback: 'assets/elizabeth-line.jpg', label: 'Hiroshima Station Redevelopment' },
      { name: 'Bird Paradise', location: 'Singapore', details: 'Wildlife and tourism infrastructure', status: 'Completed 2022', phase: 'completed', sector: 'Cultural', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bird_Paradise_Mandai_Singapore.jpg?width=800', fallback: 'assets/laguardia.jpg', label: 'Bird Paradise, Mandai Wildlife Reserve' }
    ]
  }
];

const stories = [
  {
    id: 'acciona-logan-rail-2026',
    company: 'acciona',
    project: 'acciona-1',
    date: '2026-12-08',
    tag: 'Rail award',
    type: 'News',
    title: 'ACCIONA captures Logan & Gold Coast Faster Rail and Beerwah–Caloundra packages',
    deck: '2026 Queensland awards reinforce ACCIONA’s Australian rail portfolio alongside Melbourne Airport Rail Link AWP10.',
    body: 'ACCIONA secured major roles in 2026 across Queensland’s AUD 5.75 billion Logan and Gold Coast Faster Rail programme and the 19 km dual-track Beerwah–Caloundra Railway, following 2025 completions on Sydney Metro West Central Tunnelling and Perth’s Armadale Line Upgrade.',
    outlook: 'Active engineering delivery also continues on New South Wales’ 225 km HumeLink East electricity transmission corridor.',
    sources: ['accionaSite']
  },
  {
    id: 'vinci-varsovia-reims-2026',
    company: 'vinci',
    project: 'vinci-1',
    date: '2026-11-24',
    tag: 'Cultural & Health',
    type: 'News',
    title: 'VINCI Construction wins Sinfonia Varsovia Hall and New Reims Hospital awards',
    deck: '2026 European contracts expand a pipeline anchored by the Lyon–Turin Railway Tunnel and Czech D11 Motorway.',
    body: 'VINCI Construction added two flagship civic awards in 2026: the Sinfonia Varsovia Symphony Hall in Warsaw, Poland, and the Second Building at New Reims Hospital in France, building on 2025 completions at HS2 River Tame West Viaduct and Pauillac Bridge.',
    outlook: 'Work remains underway across the 20 km D11 Motorway final section (31 bridges) and La Chatière maritime access at Port 2000 in Le Havre.',
    sources: ['vinciSite']
  },
  {
    id: 'alec-stargate-sphere-2026',
    company: 'alec',
    project: 'alec-3',
    date: '2026-11-10',
    tag: 'Digital & Resorts',
    type: 'Plans',
    title: 'ALEC Holdings advances 200 MW Stargate Data Centre and Wynn Al Marjan toward 2027',
    deck: 'UAE construction leader balances hyperscale AI compute infrastructure with Ras Al Khaimah luxury hospitality and The Sphere Abu Dhabi.',
    body: 'Following completion of One Za’abeel in Dubai, ALEC Holdings is progressing four flagship UAE builds: the 200 MW Stargate Data Centre and Wynn Al Marjan Island slated for 2027, Como Residences for 2028, and The Sphere Abu Dhabi targeted for 2029.',
    outlook: 'Peak MEP and steel fabrication milestones across Ras Al Khaimah and Abu Dhabi extend through 2027–2029.',
    sources: ['alecSite']
  },
  {
    id: 'besix-guggenheim-aramco-2026',
    company: 'besix',
    project: 'besix-4',
    date: '2026-10-28',
    tag: 'Delivery outlook',
    type: 'Plans',
    title: 'BESIX Group targets 2026 handovers on Guggenheim Abu Dhabi and Aramco Stadium',
    deck: 'Belgian group pairs Gulf cultural and sports delivery with Brussels’ The Fifty Six and Ghent R4 Ring Road.',
    body: 'Having completed Charleroi’s Ectro Megafactory in 2026, BESIX Group is advancing Guggenheim Abu Dhabi and Aramco Stadium toward scheduled 2026 delivery alongside European civil packages on Ghent’s R4 Ring Road and the Dutch ViA15 Motorway.',
    outlook: 'Handover commissioning across cultural museum climate systems and stadium bowl works remains the primary focus.',
    sources: ['besixSite']
  },
  {
    id: 'obayashi-osaka-narita-2026',
    company: 'obayashi',
    project: 'obayashi-1',
    date: '2026-10-12',
    tag: 'Aviation & Tourism',
    type: 'News',
    title: 'Obayashi progresses Osaka Integrated Resort and Narita Runway C packages',
    deck: 'Major Japanese works coincide with Bedok North Integrated Hospital in Singapore and Hiroshima Station South Gate completion.',
    body: 'Obayashi Corporation is executing simultaneous flagship civil and building programmes across Japan and Singapore, spanning Osaka’s Integrated Resort, Narita Airport Runway C airfield works, New MUFG Headquarters, and Bedok North Integrated Hospital.',
    outlook: 'Hiroshima Station South Gate Building reached completion in 2026 reporting alongside ongoing Yumeshima marine-side site works.',
    sources: ['obayashiSite']
  },
  {
    id: 'kajima-shimizu-singapore-2026',
    company: 'kajima',
    project: 'kajima-2',
    date: '2026-09-20',
    tag: 'Singapore Hubs',
    type: 'News',
    title: 'Kajima advances SGD 1.02B Sport Singapore hub while Shimizu completes WORK VILLA YAESU',
    deck: 'Japanese Tier-1 builders mark major milestones across Tokyo, Osaka, Suzhou, and Singapore.',
    body: 'Kajima Corporation is executing the SGD 1.02 billion Sport Singapore Integrated Development and New Health Sciences Authority Building (2028) following 2025 Expo Green World completion, while Shimizu Corporation completed WORK VILLA YAESU in Tokyo and Panasonic’s Suzhou factory in 2026.',
    outlook: 'High-tech laboratory and public sports complexes anchor Japanese contractors’ 2026–2028 overseas backlogs.',
    sources: ['kajimaSite', 'shimizuSite']
  }
];

const portfolioProjects = companies.flatMap(c =>
  (c.portfolio || []).map((item, idx) => {
    const id = `${c.id}-${idx + 1}`;
    return {
      ...item,
      id,
      companyId: c.id,
      companyName: c.name,
      companyShort: c.short,
      country: c.country,
      flag: c.flag || '',
      region: c.region,
      image: item.img,
      imageFallback: item.fallback,
      imageCredit: c.website,
      imageLabel: item.label || item.name
    };
  })
);
