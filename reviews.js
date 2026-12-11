const readerReviews = (function () {
  'use strict';

  const names = {
    customer: Object.fromEntries(portfolioProjects.map(p => [p.id, p.name])),
    employee: Object.fromEntries(companies.map(c => [c.id, c.name]))
  };
  const metaByKey = {
    customer: Object.fromEntries(portfolioProjects.map(p => [p.id, { label: p.name, sub: `${p.companyShort} · ${p.location}`, flag: p.flag || '' }])),
    employee: Object.fromEntries(companies.map(c => [c.id, { label: c.name, sub: `${c.country} · ${c.region}`, flag: c.flag || '' }]))
  };

  const titles = {
    all: 'All project & workforce reviews',
    customer: 'Project & stakeholder reviews',
    employee: 'Engineering & workforce reviews',
    company: 'Workforce & project reviews'
  };

  const STAR_SVG = '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';

  const seedReviews = [
    {
      id: 'seed-1',
      kind: 'customer',
      subject: 'vinci-4',
      displayName: 'Camille Laurent · Tunnel Systems Lead, Lyon',
      rating: 5,
      body: 'Lyon–Turin Railway Tunnel excavation drives and safety-adit logistics show disciplined alpine geotechnical control across French–Italian JV sections.',
      mine: false,
      createdAt: '2026-12-08T10:15:00.000Z'
    },
    {
      id: 'seed-2',
      kind: 'customer',
      subject: 'acciona-1',
      displayName: 'Liam Henderson · Rail Corridor Planner, Brisbane',
      rating: 5,
      body: 'Logan and Gold Coast Faster Rail’s AUD 5.75B scope directly addresses South East Queensland bottleneck stations and level crossing delays.',
      mine: false,
      createdAt: '2026-12-06T14:20:00.000Z'
    },
    {
      id: 'seed-3',
      kind: 'customer',
      subject: 'alec-3',
      displayName: 'Tariq Al-Hashimi · Mission-Critical MEP, Abu Dhabi',
      rating: 5,
      body: 'Stargate Data Centre’s 200 MW cooling plant architecture and modular electrical skids set a high benchmark for hyperscale delivery in the Gulf.',
      mine: false,
      createdAt: '2026-12-04T09:40:00.000Z'
    },
    {
      id: 'seed-4',
      kind: 'employee',
      subject: 'vinci',
      displayName: 'Marc Dubois · Senior Bridge Engineer, Paris',
      rating: 5,
      body: 'Strong technical autonomy across European motorway bridges, HS2 viaduct packages, and major hospital design-builds.',
      mine: false,
      createdAt: '2026-12-01T16:05:00.000Z'
    },
    {
      id: 'seed-5',
      kind: 'customer',
      subject: 'besix-4',
      displayName: 'Nadia Al-Qasimi · Cultural Architect, Abu Dhabi',
      rating: 5,
      body: 'Guggenheim Abu Dhabi’s cantilevered exhibition cones and coastal durability envelope on Saadiyat Island demonstrate world-class structural engineering.',
      mine: false,
      createdAt: '2026-11-28T11:30:00.000Z'
    },
    {
      id: 'seed-6',
      kind: 'customer',
      subject: 'built-1',
      displayName: 'Sophie Chen · Timber Structural QA, Sydney',
      rating: 5,
      body: 'Atlassian Central’s hybrid-timber and steel exoskeleton integration next to Sydney Central Station is an impressive urban construction showcase.',
      mine: false,
      createdAt: '2026-11-25T08:50:00.000Z'
    },
    {
      id: 'seed-7',
      kind: 'customer',
      subject: 'obayashi-1',
      displayName: 'Kenji Takahashi · Marine Geotechnical Advisor, Osaka',
      rating: 4,
      body: 'Osaka Integrated Resort site preparation on Yumeshima Island carefully balances deep reclaimed-soil piling with seismic resilience.',
      mine: false,
      createdAt: '2026-11-20T13:10:00.000Z'
    },
    {
      id: 'seed-8',
      kind: 'employee',
      subject: 'acciona',
      displayName: 'Elena Morales · TBM Project Controls, Sydney',
      rating: 5,
      body: 'Seamless cross-border collaboration between Madrid engineering specialists and Australian metro and transmission delivery teams.',
      mine: false,
      createdAt: '2026-11-16T07:45:00.000Z'
    },
    {
      id: 'seed-9',
      kind: 'customer',
      subject: 'asgc-2',
      displayName: 'Omar Farooq · Civic Design Reviewer, Dubai',
      rating: 5,
      body: 'Mohammed Bin Rashid Library’s cantilevered book-shaped roof and waterfront public plazas remain standout examples of completed civic construction.',
      mine: false,
      createdAt: '2026-11-12T15:20:00.000Z'
    },
    {
      id: 'seed-10',
      kind: 'customer',
      subject: 'shimizu-5',
      displayName: 'Cheryl Tan · Hospitality Sustainability Lead, Singapore',
      rating: 5,
      body: 'Pan Pacific Orchard’s stacked biophilic sky-gardens deliver natural cross-ventilation and lush shading in the middle of Orchard Road.',
      mine: false,
      createdAt: '2026-11-08T18:00:00.000Z'
    },
    {
      id: 'seed-11',
      kind: 'employee',
      subject: 'kajima',
      displayName: 'Haruto Sato · Structural R&D, Tokyo',
      rating: 5,
      body: 'Kajima’s seismic damping innovation and BIM coordination on Tokyo skyscrapers and Singapore civic hubs provide deep engineering mentorship.',
      mine: false,
      createdAt: '2026-11-04T12:10:00.000Z'
    },
    {
      id: 'seed-12',
      kind: 'customer',
      subject: 'el-seif-6',
      displayName: 'Faisal Al-Harbi · Operations Consultant, Riyadh',
      rating: 4,
      body: 'Qiddiya Aquarabia Water Park’s SAR 2.8B completion brings large-scale hydraulic rides and desert shade canopies together cleanly.',
      mine: false,
      createdAt: '2026-10-29T10:00:00.000Z'
    },
    {
      id: 'seed-13',
      kind: 'employee',
      subject: 'bouygues',
      displayName: 'Claire Moreau · Clinical MEP Coordinator, London',
      rating: 5,
      body: 'Bouygues brings strong design-build discipline across acute hospital wards in London, Jersey, and Sydney with clear BIM coordination.',
      mine: false,
      createdAt: '2026-12-07T11:20:00.000Z'
    },
    {
      id: 'seed-14',
      kind: 'customer',
      subject: 'bouygues-6',
      displayName: 'Julien Mercier · Acoustic Consultant, Paris',
      rating: 5,
      body: 'La Seine Musicale’s timber-grid auditorium shell and Île Seguin waterfront access set a lasting standard for civic cultural construction.',
      mine: false,
      createdAt: '2026-12-05T15:10:00.000Z'
    },
    {
      id: 'seed-15',
      kind: 'customer',
      subject: 'bouygues-7',
      displayName: 'Wei Ming Tan · Commercial Asset Lead, Singapore',
      rating: 5,
      body: 'CapitaSpring’s vertical sky-oasis terraces and core-to-facade structural integration stand out in the Raffles Place skyline.',
      mine: false,
      createdAt: '2026-12-03T09:15:00.000Z'
    },
    {
      id: 'seed-16',
      kind: 'employee',
      subject: 'besix',
      displayName: 'Pieter Vermeulen · Marine & Civil Lead, Brussels',
      rating: 4,
      body: 'Challenging cross-regional schedules between Belgian highway upgrades and Gulf cultural builds, supported by deep in-house engineering.',
      mine: false,
      createdAt: '2026-12-02T13:45:00.000Z'
    },
    {
      id: 'seed-17',
      kind: 'customer',
      subject: 'besix-6',
      displayName: 'Khalid Al-Maktoum · Structural Facade Advisor, Dubai',
      rating: 5,
      body: 'Burj Khalifa’s bundled-tube concrete core and wind-tunnel damping continue to perform reliably after more than a decade in service.',
      mine: false,
      createdAt: '2026-11-30T10:30:00.000Z'
    },
    {
      id: 'seed-18',
      kind: 'customer',
      subject: 'vinci-7',
      displayName: 'Hannah Wright · Rail Viaduct Inspector, Warwickshire',
      rating: 4,
      body: 'River Tame West Viaduct’s precast segmental piers and floodplain alignment were delivered cleanly ahead of main HS2 track-bed works.',
      mine: false,
      createdAt: '2026-11-27T14:00:00.000Z'
    },
    {
      id: 'seed-19',
      kind: 'customer',
      subject: 'acciona-5',
      displayName: 'Daniela Ortiz · Underground Station QA, Sydney',
      rating: 5,
      body: 'Sydney Metro West Central Tunnelling drives maintained consistent advance rates and tight settlement tolerances under CBD corridors.',
      mine: false,
      createdAt: '2026-11-24T08:40:00.000Z'
    },
    {
      id: 'seed-20',
      kind: 'customer',
      subject: 'acciona-2',
      displayName: 'Lachlan Reid · Grid Easement Planner, Wagga Wagga',
      rating: 3,
      body: 'HumeLink East’s 225 km high-voltage scope is technically sound, though regional land-access and corridor logistics require tight coordination.',
      mine: false,
      createdAt: '2026-11-22T12:15:00.000Z'
    },
    {
      id: 'seed-21',
      kind: 'employee',
      subject: 'hutchinson',
      displayName: 'Callum Fraser · Site Foreman, Brisbane',
      rating: 5,
      body: 'Direct subcontractor relationships and practical site management keep South East Queensland residential towers moving steadily.',
      mine: false,
      createdAt: '2026-11-18T16:30:00.000Z'
    },
    {
      id: 'seed-22',
      kind: 'customer',
      subject: 'hutchinson-5',
      displayName: 'Megan O’Connor · High-Rise Strata Advisor, Brisbane',
      rating: 4,
      body: 'Brisbane Skytower’s vertical core quality and acoustic glazing hold up well across its upper residential levels.',
      mine: false,
      createdAt: '2026-11-15T10:05:00.000Z'
    },
    {
      id: 'seed-23',
      kind: 'employee',
      subject: 'built',
      displayName: 'Marcus Chen · Facade & Timber Engineer, Sydney',
      rating: 5,
      body: 'Working on hybrid mass-timber systems and heritage luxury conversions gives engineering teams rare hands-on technical variety.',
      mine: false,
      createdAt: '2026-11-14T09:20:00.000Z'
    },
    {
      id: 'seed-24',
      kind: 'customer',
      subject: 'built-5',
      displayName: 'Olivia Bennett · Heritage Architect, Sydney',
      rating: 5,
      body: 'Capella Sydney’s adaptive reuse of the Sandstone Education Building preserves original masonry craft while integrating modern MEP.',
      mine: false,
      createdAt: '2026-11-10T11:50:00.000Z'
    },
    {
      id: 'seed-25',
      kind: 'employee',
      subject: 'adco',
      displayName: 'Sarah Jenkins · Project Scheduler, Perth',
      rating: 4,
      body: 'Strong focus on public education and community sports precincts with predictable handovers and supportive regional teams.',
      mine: false,
      createdAt: '2026-11-06T14:25:00.000Z'
    },
    {
      id: 'seed-26',
      kind: 'customer',
      subject: 'adco-1',
      displayName: 'Prof. David Lin · Campus Facilities, Gold Coast',
      rating: 5,
      body: 'Bond University Connections Precinct integrates teaching labs and student circulation spaces seamlessly into the Robina campus.',
      mine: false,
      createdAt: '2026-11-02T08:15:00.000Z'
    },
    {
      id: 'seed-27',
      kind: 'employee',
      subject: 'alec',
      displayName: 'Zaid Mansoor · Senior MEP Manager, Dubai',
      rating: 5,
      body: 'High-pace execution across hyperscale data centres and resort megaprojects with serious investment in modular offsite fabrication.',
      mine: false,
      createdAt: '2026-10-27T17:10:00.000Z'
    },
    {
      id: 'seed-28',
      kind: 'customer',
      subject: 'alec-5',
      displayName: 'Amira Al-Suwaidi · Structural Reviewer, Dubai',
      rating: 5,
      body: 'One Za’abeel’s record sky-cantilevered link bridge above live motorway lanes showcases extraordinary heavy-lift precision.',
      mine: false,
      createdAt: '2026-10-25T13:00:00.000Z'
    },
    {
      id: 'seed-29',
      kind: 'employee',
      subject: 'asgc',
      displayName: 'Rami Khoury · Quality Assurance Lead, Dubai',
      rating: 4,
      body: 'Clear closeout procedures across civic museums, waterfront residences, and indoor arenas with strong architectural finish standards.',
      mine: false,
      createdAt: '2026-10-22T11:40:00.000Z'
    },
    {
      id: 'seed-30',
      kind: 'customer',
      subject: 'asgc-3',
      displayName: 'Layla Haddad · Arena Acoustics Specialist, Dubai',
      rating: 5,
      body: 'Coca-Cola Arena’s long-span roof trusses and rapid seating reconfiguration handle major concerts and sporting fixtures effortlessly.',
      mine: false,
      createdAt: '2026-10-18T19:00:00.000Z'
    },
    {
      id: 'seed-31',
      kind: 'employee',
      subject: 'el-seif',
      displayName: 'Abdullah Al-Qahtani · Civil Works Lead, Riyadh',
      rating: 4,
      body: 'Major scale and responsibility across Riyadh’s cultural and entertainment gigaprojects with fast mobilization requirements.',
      mine: false,
      createdAt: '2026-10-15T10:20:00.000Z'
    },
    {
      id: 'seed-32',
      kind: 'customer',
      subject: 'el-seif-4',
      displayName: 'Nasser Al-Otaibi · Commercial Tenant Rep, Riyadh',
      rating: 5,
      body: 'Kingdom Centre Tower remains an iconic Riyadh landmark with durable curtain-wall performance and reliable skybridge operations.',
      mine: false,
      createdAt: '2026-10-11T14:55:00.000Z'
    },
    {
      id: 'seed-33',
      kind: 'employee',
      subject: 'shimizu',
      displayName: 'Yuki Watanabe · Architectural BIM Lead, Tokyo',
      rating: 5,
      body: 'Strong research culture around low-carbon concrete, biophilic facades, and precision industrial facility handovers.',
      mine: false,
      createdAt: '2026-10-08T09:30:00.000Z'
    },
    {
      id: 'seed-34',
      kind: 'customer',
      subject: 'shimizu-3',
      displayName: 'Minh Nguyen · Expressway Bridge Engineer, Ho Chi Minh City',
      rating: 4,
      body: 'Binh Khanh Bridge’s cable-stayed main span and deep river-pier foundations provide vital freight clearance across the Soai Rap.',
      mine: false,
      createdAt: '2026-10-04T07:50:00.000Z'
    },
    {
      id: 'seed-35',
      kind: 'employee',
      subject: 'obayashi',
      displayName: 'Daichi Morita · Airfield Civil Engineer, Narita',
      rating: 4,
      body: 'Well-structured safety and staging protocols across live airport runway works and major urban station redevelopments.',
      mine: false,
      createdAt: '2026-10-01T12:00:00.000Z'
    },
    {
      id: 'seed-36',
      kind: 'customer',
      subject: 'obayashi-5',
      displayName: 'Ayaka Fujimoto · Transit Commuter & Urban Planner, Hiroshima',
      rating: 5,
      body: 'Hiroshima Station South Gate Building integrates tram boarding directly into the concourse, transforming daily rail transfers.',
      mine: false,
      createdAt: '2026-09-26T16:40:00.000Z'
    },
    {
      id: 'seed-37',
      kind: 'employee',
      subject: 'vinci',
      displayName: 'Sophie Girard · Tunnelling HSE Manager, Lyon',
      rating: 5,
      body: 'Zero-harm safety briefings and underground ventilation monitoring on alpine tunnel portals are consistently enforced across JV crews.',
      mine: false,
      createdAt: '2026-12-07T08:30:00.000Z'
    },
    {
      id: 'seed-38',
      kind: 'employee',
      subject: 'vinci',
      displayName: 'Tomasz Kowalski · Commercial Quantity Surveyor, Warsaw',
      rating: 4,
      body: 'Clear procurement controls and solid technical support from French engineering centres, though multi-country reporting takes discipline.',
      mine: false,
      createdAt: '2026-12-03T14:15:00.000Z'
    },
    {
      id: 'seed-39',
      kind: 'employee',
      subject: 'vinci',
      displayName: 'Lukáš Novák · Highway Structures Lead, Prague',
      rating: 5,
      body: 'Multi-bridge motorway packages on D11 benefit from well-maintained formwork fleets and proactive local engineering teams.',
      mine: false,
      createdAt: '2026-11-26T11:10:00.000Z'
    },
    {
      id: 'seed-40',
      kind: 'customer',
      subject: 'vinci-1',
      displayName: 'Katarzyna Zielińska · Cultural Acoustic Advisor, Warsaw',
      rating: 5,
      body: 'Sinfonia Varsovia Symphony Hall’s acoustic isolation specs and heritage campus preservation show thoughtful civic design execution.',
      mine: false,
      createdAt: '2026-11-29T09:45:00.000Z'
    },
    {
      id: 'seed-41',
      kind: 'customer',
      subject: 'vinci-2',
      displayName: 'Dr. Antoine Lefèvre · Clinical Facilities Director, Reims',
      rating: 5,
      body: 'New Reims Hospital’s second building package integrates smoothly with live clinical corridors and modular surgical-wing layouts.',
      mine: false,
      createdAt: '2026-11-21T16:20:00.000Z'
    },
    {
      id: 'seed-42',
      kind: 'customer',
      subject: 'vinci-3',
      displayName: 'Petr Dvořák · Regional Highway Inspector, Hradec Králové',
      rating: 4,
      body: 'D11 Motorway’s 31-bridge final section is advancing on schedule with clean deck pours and minimal rural traffic disruption.',
      mine: false,
      createdAt: '2026-11-17T10:00:00.000Z'
    },
    {
      id: 'seed-43',
      kind: 'customer',
      subject: 'vinci-5',
      displayName: 'Hélène Marchand · Port Logistics Planner, Le Havre',
      rating: 4,
      body: 'La Chatière marine access works at Port 2000 balance tidal window constraints carefully with container-terminal barge capacity.',
      mine: false,
      createdAt: '2026-11-11T13:30:00.000Z'
    },
    {
      id: 'seed-44',
      kind: 'employee',
      subject: 'bouygues',
      displayName: 'Samuel Chan · Tunnel Structural Engineer, Hong Kong',
      rating: 5,
      body: 'Complex urban tunnelling interfaces and hospital builds receive dedicated R&D backing and practical site leadership.',
      mine: false,
      createdAt: '2026-11-19T10:40:00.000Z'
    },
    {
      id: 'seed-45',
      kind: 'customer',
      subject: 'bouygues-2',
      displayName: 'Dr. Rebecca Hughes · Hospital Operations, Sydney',
      rating: 4,
      body: 'Ryde Hospital Redevelopment maintains safe clinical separation between active emergency wards and new multi-storey construction zones.',
      mine: false,
      createdAt: '2026-11-13T15:00:00.000Z'
    },
    {
      id: 'seed-46',
      kind: 'employee',
      subject: 'besix',
      displayName: 'Sander De Vries · Civil Project Controls, Rotterdam',
      rating: 4,
      body: 'Strong multidisciplinary collaboration across Dutch motorway junctions, Belgian urban redevelopments, and Middle East stadiums.',
      mine: false,
      createdAt: '2026-11-09T12:15:00.000Z'
    },
    {
      id: 'seed-47',
      kind: 'customer',
      subject: 'besix-2',
      displayName: 'Annelies Peeters · Urban Mobility Planner, Ghent',
      rating: 4,
      body: 'R4 Ring Road junction upgrades noticeably improve freight separation and cycling-bridge safety around Ghent’s port corridor.',
      mine: false,
      createdAt: '2026-11-05T08:50:00.000Z'
    },
    {
      id: 'seed-48',
      kind: 'employee',
      subject: 'acciona',
      displayName: 'Mateo Álvarez · Rail Electrification Engineer, Brisbane',
      rating: 5,
      body: 'High technical standards across Australian rail alliances and grid-scale transmission with good internal mobility across regions.',
      mine: false,
      createdAt: '2026-11-07T09:10:00.000Z'
    },
    {
      id: 'seed-49',
      kind: 'customer',
      subject: 'acciona-6',
      displayName: 'Gavin Mitchell · Transit Commuter & Auditor, Perth',
      rating: 5,
      body: 'Armadale Line Upgrade’s elevated viaduct stations eliminate key level crossings and markedly smooth peak-hour train flow.',
      mine: false,
      createdAt: '2026-11-01T17:25:00.000Z'
    },
    {
      id: 'seed-50',
      kind: 'employee',
      subject: 'hutchinson',
      displayName: 'Brianna Walsh · Contract Administrator, Brisbane',
      rating: 5,
      body: 'Fast decision-making and long-standing local trade partnerships keep high-density residential schedules reliable.',
      mine: false,
      createdAt: '2026-10-30T11:30:00.000Z'
    },
    {
      id: 'seed-51',
      kind: 'customer',
      subject: 'hutchinson-7',
      displayName: 'Craig Thompson · Sports Facility Manager, Townsville',
      rating: 5,
      body: 'Townsville Cowboys Centre of Excellence delivers durable cyclone-rated training halls and community sports amenities.',
      mine: false,
      createdAt: '2026-10-26T14:10:00.000Z'
    },
    {
      id: 'seed-52',
      kind: 'employee',
      subject: 'built',
      displayName: 'Chloe Martin · Clinical Fit-Out Coordinator, Melbourne',
      rating: 4,
      body: 'High expectations on architectural finish and sustainability metrics, backed by strong Tier-1 project systems.',
      mine: false,
      createdAt: '2026-10-24T13:05:00.000Z'
    },
    {
      id: 'seed-53',
      kind: 'customer',
      subject: 'built-3',
      displayName: 'Dr. Simon Wallace · Regional Health Board, Ballarat',
      rating: 5,
      body: 'Ballarat Base Hospital’s seven-storey acute tower construction keeps adjacent clinical services running smoothly.',
      mine: false,
      createdAt: '2026-10-20T09:45:00.000Z'
    },
    {
      id: 'seed-54',
      kind: 'employee',
      subject: 'adco',
      displayName: 'Luke Henderson · Site Supervisor, Gold Coast',
      rating: 5,
      body: 'Consistent pipeline of university and aquatic facilities with practical site leadership and solid safety culture.',
      mine: false,
      createdAt: '2026-10-17T15:30:00.000Z'
    },
    {
      id: 'seed-55',
      kind: 'customer',
      subject: 'adco-3',
      displayName: 'Kylie Taylor · High-Performance Sport Planner, Perth',
      rating: 4,
      body: 'Australian Hockey Centre upgrade plans align national competition pitch standards with durable spectator facilities.',
      mine: false,
      createdAt: '2026-10-14T11:00:00.000Z'
    },
    {
      id: 'seed-56',
      kind: 'employee',
      subject: 'alec',
      displayName: 'Farah Al-Mansoor · Digital Delivery Lead, Abu Dhabi',
      rating: 5,
      body: 'Leading-edge BIM and modular MEP prefabrication across data centres and flagship hospitality builds.',
      mine: false,
      createdAt: '2026-10-10T10:20:00.000Z'
    },
    {
      id: 'seed-57',
      kind: 'customer',
      subject: 'alec-2',
      displayName: 'Karim Nassar · Marine & Resort QA, Ras Al Khaimah',
      rating: 4,
      body: 'Wynn Al Marjan Island’s marine podium and tower core works are progressing rapidly toward 2027 commissioning.',
      mine: false,
      createdAt: '2026-10-06T16:15:00.000Z'
    },
    {
      id: 'seed-58',
      kind: 'employee',
      subject: 'asgc',
      displayName: 'Hassan Darwish · Facade Site Engineer, Dubai',
      rating: 4,
      body: 'Well-coordinated closeout teams and hands-on experience across iconic Dubai museums, marinas, and arenas.',
      mine: false,
      createdAt: '2026-10-03T12:40:00.000Z'
    },
    {
      id: 'seed-59',
      kind: 'customer',
      subject: 'asgc-4',
      displayName: 'Mariam Al-Falasi · Heritage Curator, Dubai',
      rating: 5,
      body: 'Etihad Museum’s curved pavilion roof and climate-controlled exhibition galleries remain immaculate in waterfront conditions.',
      mine: false,
      createdAt: '2026-09-29T09:00:00.000Z'
    },
    {
      id: 'seed-60',
      kind: 'employee',
      subject: 'el-seif',
      displayName: 'Salman Al-Dosari · Structural MEP Engineer, Riyadh',
      rating: 4,
      body: 'Fast-paced gigaproject environment offering strong exposure to major cultural and entertainment venues.',
      mine: false,
      createdAt: '2026-09-24T13:50:00.000Z'
    },
    {
      id: 'seed-61',
      kind: 'customer',
      subject: 'el-seif-1',
      displayName: 'Reem Al-Sudairi · Performing Arts Advisor, Diriyah',
      rating: 5,
      body: 'Royal Diriyah Opera House’s Najdi-inspired architectural envelope and acoustic planning set an ambitious cultural benchmark.',
      mine: false,
      createdAt: '2026-09-21T10:15:00.000Z'
    },
    {
      id: 'seed-62',
      kind: 'employee',
      subject: 'kajima',
      displayName: 'Mei Ling Lim · Senior Project Manager, Singapore',
      rating: 5,
      body: 'Methodical engineering planning and long-term quality focus across public sports hubs and laboratory complexes.',
      mine: false,
      createdAt: '2026-09-18T14:20:00.000Z'
    },
    {
      id: 'seed-63',
      kind: 'customer',
      subject: 'kajima-3',
      displayName: 'Takashi Yamamoto · Exhibition Logistics, Osaka',
      rating: 5,
      body: 'Expo 2025 Green World Construction Zone delivered clean public circulation and coastal wind resilience on Yumeshima.',
      mine: false,
      createdAt: '2026-09-15T08:30:00.000Z'
    },
    {
      id: 'seed-64',
      kind: 'customer',
      subject: 'shimizu-4',
      displayName: 'Dr. Grace Koh · Oncology Facilities Lead, Singapore',
      rating: 5,
      body: 'National Cancer Centre’s radiation-shielded bunkers and daylight outpatient wards perform seamlessly at high patient volumes.',
      mine: false,
      createdAt: '2026-09-12T11:45:00.000Z'
    },
    {
      id: 'seed-65',
      kind: 'customer',
      subject: 'obayashi-3',
      displayName: 'Naoki Kobayashi · Airport Airside Ops, Narita',
      rating: 4,
      body: 'Narita Airport Runway C packages maintain tight night-window pavement tolerances alongside continuous flight operations.',
      mine: false,
      createdAt: '2026-09-09T15:10:00.000Z'
    },
    {
      id: 'seed-66',
      kind: 'employee',
      subject: 'clark',
      displayName: 'Arjun Mehta · BIM & Digital Twin Lead, New Delhi',
      rating: 5,
      body: 'Strong digital-twin engineering workflows and hydraulic modelling tools supporting AMRUT 2.0 municipal water-security planning.',
      mine: false,
      createdAt: '2026-12-08T12:10:00.000Z'
    },
    {
      id: 'seed-67',
      kind: 'employee',
      subject: 'clark',
      displayName: 'Priya Nair · Water Reuse Systems Engineer, Bengaluru',
      rating: 5,
      body: 'Collaborative cross-disciplinary teams focused on modular treatment plants, circular wastewater reuse, and practical municipal handovers.',
      mine: false,
      createdAt: '2026-12-04T15:30:00.000Z'
    },
    {
      id: 'seed-68',
      kind: 'employee',
      subject: 'clark',
      displayName: 'Rohan Deshmukh · Urban Delivery Coordinator, Pune',
      rating: 4,
      body: 'Clear technical governance under MoHUA partnership programmes, with rigorous stakeholder coordination across state urban utilities.',
      mine: false,
      createdAt: '2026-11-28T09:40:00.000Z'
    },
    {
      id: 'seed-69',
      kind: 'employee',
      subject: 'clark',
      displayName: 'Ananya Iyer · Municipal Water Planner, Chennai',
      rating: 5,
      body: 'Structured City Water Balance Plans and telemetry integration help municipal engineers track non-revenue water losses accurately.',
      mine: false,
      createdAt: '2026-11-23T11:15:00.000Z'
    },
    {
      id: 'seed-70',
      kind: 'employee',
      subject: 'clark',
      displayName: 'Vikram Kulkarni · Modular Plant Engineer, Ahmedabad',
      rating: 5,
      body: 'Standardised skid-mounted treatment assemblies accelerate installation timelines across mid-sized statutory towns.',
      mine: false,
      createdAt: '2026-11-17T14:25:00.000Z'
    },
    {
      id: 'seed-71',
      kind: 'employee',
      subject: 'clark',
      displayName: 'Neha Verma · Hydraulic Modelling Specialist, Jaipur',
      rating: 4,
      body: 'Solid digital-twin simulation standards, though multi-municipality data handoffs require patient onboarding.',
      mine: false,
      createdAt: '2026-11-09T10:50:00.000Z'
    },
    {
      id: 'seed-72',
      kind: 'employee',
      subject: 'clark',
      displayName: 'Siddharth Rao · Wastewater Reuse Lead, Hyderabad',
      rating: 5,
      body: 'Practical circular water reuse blueprints and clear QA/QC checklists across tertiary filtration packages.',
      mine: false,
      createdAt: '2026-10-31T16:05:00.000Z'
    },
    {
      id: 'seed-73',
      kind: 'employee',
      subject: 'clark',
      displayName: 'Kavita Sharma · Civil Asset Controls, Lucknow',
      rating: 4,
      body: 'Transparent programme milestones and constructive alignment between international BIM specialists and local water boards.',
      mine: false,
      createdAt: '2026-10-21T09:20:00.000Z'
    },
    {
      id: 'seed-74',
      kind: 'customer',
      subject: 'bouygues-1',
      displayName: 'Dr. Philip Le Sueur · Clinical Estate Lead, St Helier',
      rating: 4,
      body: 'Overdale Acute Hospital phasing protects clinical continuity while establishing modern surgical and diagnostics wings.',
      mine: false,
      createdAt: '2026-11-03T12:15:00.000Z'
    },
    {
      id: 'seed-75',
      kind: 'customer',
      subject: 'bouygues-3',
      displayName: 'Eleanor Davies · Diagnostic Facility Planner, London',
      rating: 5,
      body: 'Diagnostic Treatment & Education Centre layout pairs high-throughput imaging suites with bright clinical teaching floors.',
      mine: false,
      createdAt: '2026-10-23T15:40:00.000Z'
    },
    {
      id: 'seed-76',
      kind: 'customer',
      subject: 'bouygues-5',
      displayName: 'Raymond Cheung · Tunnel Ventilation Engineer, Hong Kong',
      rating: 5,
      body: 'Kowloon Bay Section Tunnel cut-and-cover interfaces and jet-fan fire-safety systems passed commissioning smoothly.',
      mine: false,
      createdAt: '2026-10-16T08:35:00.000Z'
    },
    {
      id: 'seed-77',
      kind: 'customer',
      subject: 'besix-1',
      displayName: 'Lucie Janssens · Heritage Office Architect, Brussels',
      rating: 5,
      body: 'The Fifty Six transforms the former bank printing works with low-carbon structural reuse and refined street-level facades.',
      mine: false,
      createdAt: '2026-10-29T11:25:00.000Z'
    },
    {
      id: 'seed-78',
      kind: 'customer',
      subject: 'besix-5',
      displayName: 'Faisal Al-Qahtani · Stadium Operations Advisor, Khobar',
      rating: 4,
      body: 'Aramco Stadium’s long-span roof steelwork and crowd-circulation concourses are advancing steadily toward handover.',
      mine: false,
      createdAt: '2026-10-19T14:50:00.000Z'
    },
    {
      id: 'seed-79',
      kind: 'customer',
      subject: 'besix-7',
      displayName: 'Marc Van Der Linden · Industrial Process Lead, Charleroi',
      rating: 5,
      body: 'Ectro Megafactory’s clean-bay floor slabs and heavy utility gantries were delivered to tight 2026 manufacturing tolerances.',
      mine: false,
      createdAt: '2026-10-12T10:15:00.000Z'
    },
    {
      id: 'seed-80',
      kind: 'customer',
      subject: 'acciona-3',
      displayName: 'Tegan Murray · Corridor Environmental Lead, Sunshine Coast',
      rating: 4,
      body: 'Beerwah–Caloundra Railway dual-track design incorporates wildlife crossings and flood-resilient embankment drainage.',
      mine: false,
      createdAt: '2026-10-27T07:55:00.000Z'
    },
    {
      id: 'seed-81',
      kind: 'customer',
      subject: 'acciona-4',
      displayName: 'Andrew Patel · Aviation Rail Planner, Melbourne',
      rating: 5,
      body: 'Melbourne Airport Rail Link AWP10 staging minimizes disruption across live freight and suburban rail tracks.',
      mine: false,
      createdAt: '2026-10-15T13:20:00.000Z'
    },
    {
      id: 'seed-82',
      kind: 'employee',
      subject: 'hutchinson',
      displayName: 'Dylan Fraser · Crane & Rigging Supervisor, Brisbane',
      rating: 5,
      body: 'Practical site planning and experienced tower-crane crews make multi-tower residential builds run like clockwork.',
      mine: false,
      createdAt: '2026-10-22T16:10:00.000Z'
    },
    {
      id: 'seed-83',
      kind: 'customer',
      subject: 'hutchinson-1',
      displayName: 'Natalie Brooks · Residential Development QA, Brisbane',
      rating: 4,
      body: 'Murcia Residences’ podium structure and 236-apartment acoustic partitioning show consistent build quality.',
      mine: false,
      createdAt: '2026-10-14T11:40:00.000Z'
    },
    {
      id: 'seed-84',
      kind: 'customer',
      subject: 'hutchinson-4',
      displayName: 'Samir Patel · Urban Precinct Manager, Bowen Hills',
      rating: 5,
      body: 'Exhibition Place’s 2026 completion delivers crisp streetscape activation and reliable MEP commissioning.',
      mine: false,
      createdAt: '2026-10-08T09:05:00.000Z'
    },
    {
      id: 'seed-85',
      kind: 'customer',
      subject: 'hutchinson-6',
      displayName: 'Karen White · Regional Aviation Ops, Shellharbour',
      rating: 5,
      body: 'Shellharbour Airport Terminal provides clean passenger flow and durable coastal roofing well suited to regional services.',
      mine: false,
      createdAt: '2026-09-28T14:30:00.000Z'
    },
    {
      id: 'seed-86',
      kind: 'customer',
      subject: 'built-2',
      displayName: 'James Morrison · Commercial Asset Director, Sydney',
      rating: 5,
      body: 'Chifley South’s structural steel jump-form methodology navigates a dense CBD footprint with minimal street impact.',
      mine: false,
      createdAt: '2026-10-18T10:50:00.000Z'
    },
    {
      id: 'seed-87',
      kind: 'customer',
      subject: 'built-4',
      displayName: 'Dr. Fiona Grant · Rural Health Infrastructure, Adelaide',
      rating: 4,
      body: 'New Mount Barker Hospital’s AUD 365M clinical scope balances regional emergency capacity with bushfire-resilient siting.',
      mine: false,
      createdAt: '2026-10-09T12:20:00.000Z'
    },
    {
      id: 'seed-88',
      kind: 'customer',
      subject: 'built-6',
      displayName: 'Tom Edwards · Workplace Sustainability Lead, Adelaide',
      rating: 5,
      body: '60 King William Street’s completed commercial floorplates and end-of-trip amenities set a high benchmark for Adelaide CBD.',
      mine: false,
      createdAt: '2026-09-25T15:00:00.000Z'
    },
    {
      id: 'seed-89',
      kind: 'customer',
      subject: 'adco-2',
      displayName: 'Ben Gallagher · Aquatic Centre Manager, Ellenbrook',
      rating: 4,
      body: 'Swan Active Ellenbrook’s pool hall humidity control and community court layout are well tailored for local families.',
      mine: false,
      createdAt: '2026-10-11T09:15:00.000Z'
    },
    {
      id: 'seed-90',
      kind: 'customer',
      subject: 'adco-4',
      displayName: 'Michelle Wong · Retail Centre Planner, Sydney',
      rating: 4,
      body: 'Rouse Hill Town Centre Stage 2 integrates open-air retail walkways smoothly with existing metro access.',
      mine: false,
      createdAt: '2026-10-05T13:45:00.000Z'
    },
    {
      id: 'seed-91',
      kind: 'customer',
      subject: 'adco-5',
      displayName: 'Dr. Alistair Kerr · Sports Science Director, Gold Coast',
      rating: 5,
      body: 'Bond University Institute of Health and Sport delivers precision biomechanics labs and resilient training surfaces.',
      mine: false,
      createdAt: '2026-09-27T11:10:00.000Z'
    },
    {
      id: 'seed-92',
      kind: 'customer',
      subject: 'adco-6',
      displayName: 'Helen Papadopoulos · School Facilities Coordinator, Revesby',
      rating: 5,
      body: 'Sir Joseph Banks High School’s 16 classrooms and multipurpose hall achieved tidy, snag-free handover before term start.',
      mine: false,
      createdAt: '2026-09-19T08:40:00.000Z'
    },
    {
      id: 'seed-93',
      kind: 'customer',
      subject: 'alec-1',
      displayName: 'Omar Al-Dhaheri · Entertainment Venue Systems, Abu Dhabi',
      rating: 5,
      body: 'The Sphere Abu Dhabi’s geodesic steel geometry and acoustic isolation engineering push Gulf venue construction forward.',
      mine: false,
      createdAt: '2026-10-07T14:25:00.000Z'
    },
    {
      id: 'seed-94',
      kind: 'customer',
      subject: 'alec-4',
      displayName: 'Elena Rossi · Luxury Tower Facade QA, Dubai',
      rating: 4,
      body: 'Como Residences’ terraced spire formwork on Palm Jumeirah requires complex wind-load bracing and marine logistics.',
      mine: false,
      createdAt: '2026-09-30T16:50:00.000Z'
    },
    {
      id: 'seed-95',
      kind: 'customer',
      subject: 'alec-6',
      displayName: 'Sami Haddad · Retail Operations Lead, Dubai',
      rating: 5,
      body: 'Dubai Marina Mall’s waterfront promenades and chilled-water plant upgrades maintain reliable year-round footfall.',
      mine: false,
      createdAt: '2026-09-22T10:30:00.000Z'
    },
    {
      id: 'seed-96',
      kind: 'customer',
      subject: 'asgc-1',
      displayName: 'Nour Al-Khatib · Hospitality Engineering, Dubai',
      rating: 5,
      body: 'Address Grand Creek Harbour’s twin-tower skybridge and waterfront podium finishes hold up admirably in coastal conditions.',
      mine: false,
      createdAt: '2026-09-24T12:00:00.000Z'
    },
    {
      id: 'seed-97',
      kind: 'customer',
      subject: 'asgc-5',
      displayName: 'Daniela Petrov · Waterfront Residential QA, Dubai',
      rating: 4,
      body: 'Bluewaters Residential Development pairs clean island podium landscaping with solid subterranean parking waterproofing.',
      mine: false,
      createdAt: '2026-09-17T15:20:00.000Z'
    },
    {
      id: 'seed-98',
      kind: 'customer',
      subject: 'asgc-6',
      displayName: 'Capt. Rashid Al-Blooshi · Marine Terminal Ops, Dubai',
      rating: 5,
      body: 'Dubai Harbour Cruise Terminal handles simultaneous mega-ship turnarounds smoothly thanks to wide passenger concourses.',
      mine: false,
      createdAt: '2026-09-11T09:50:00.000Z'
    },
    {
      id: 'seed-99',
      kind: 'customer',
      subject: 'el-seif-2',
      displayName: 'Turki Al-Harthi · Motorsport Hospitality Lead, Riyadh',
      rating: 4,
      body: 'Qiddiya Speed Park Exclusive Viewing Lounge balances cantilevered trackside sightlines with high-heat desert glazing.',
      mine: false,
      createdAt: '2026-09-23T11:35:00.000Z'
    },
    {
      id: 'seed-100',
      kind: 'customer',
      subject: 'el-seif-3',
      displayName: 'Majed Al-Shammari · Civil Utilities Inspector, Riyadh',
      rating: 3,
      body: 'Diriyah Infrastructure Package B delivers solid rock-trench utilities, though multi-contractor road interfaces demand close scheduling.',
      mine: false,
      createdAt: '2026-09-16T14:10:00.000Z'
    },
    {
      id: 'seed-101',
      kind: 'customer',
      subject: 'el-seif-5',
      displayName: 'Dr. Huda Al-Mansour · Campus Facilities, Riyadh',
      rating: 5,
      body: 'Princess Nourah University’s shaded courtyard architecture and automated people-mover stations remain benchmarks in campus construction.',
      mine: false,
      createdAt: '2026-09-08T08:25:00.000Z'
    },
    {
      id: 'seed-102',
      kind: 'customer',
      subject: 'kajima-1',
      displayName: 'Dr. Kelvin Ng · Laboratory Compliance Lead, Singapore',
      rating: 5,
      body: 'New Health Sciences Authority Building’s vibration-isolated lab floors and biosafety HVAC design meet exacting regulatory standards.',
      mine: false,
      createdAt: '2026-09-28T10:05:00.000Z'
    },
    {
      id: 'seed-103',
      kind: 'customer',
      subject: 'kajima-2',
      displayName: 'Rachel Lim · Sports Precinct Planner, Singapore',
      rating: 5,
      body: 'Sport Singapore Integrated Development coordinates indoor aquatic and community sports halls cleanly within Kallang.',
      mine: false,
      createdAt: '2026-09-14T13:30:00.000Z'
    },
    {
      id: 'seed-104',
      kind: 'customer',
      subject: 'kajima-4',
      displayName: 'Kenichiro Mori · Commercial Leasing QA, Tokyo',
      rating: 5,
      body: 'Yaesu Daibiru Building delivers seismic damping performance and zero-defect glass curtain walls beside Tokyo Station.',
      mine: false,
      createdAt: '2026-09-07T09:15:00.000Z'
    },
    {
      id: 'seed-105',
      kind: 'customer',
      subject: 'kajima-5',
      displayName: 'Hiroshi Takahashi · Plant Facilities Lead, Yamagata',
      rating: 4,
      body: 'Yamagata Plant Expansion’s clean-room MEP hookups and snow-load roof framing completed cleanly in 2025.',
      mine: false,
      createdAt: '2026-09-04T16:40:00.000Z'
    },
    {
      id: 'seed-106',
      kind: 'customer',
      subject: 'kajima-6',
      displayName: 'Shinji Nakamura · High-Rise Structural Auditor, Tokyo',
      rating: 5,
      body: 'World Trade Center Building South Tower exemplifies Kajima’s urban skyscraper seismic-control engineering.',
      mine: false,
      createdAt: '2026-09-01T11:20:00.000Z'
    },
    {
      id: 'seed-107',
      kind: 'employee',
      subject: 'shimizu',
      displayName: 'Kaito Suzuki · Green Building MEP Engineer, Singapore',
      rating: 5,
      body: 'Deep technical mentorship on super-low-energy buildings and precision cleanroom commissioning across Asia.',
      mine: false,
      createdAt: '2026-09-26T10:00:00.000Z'
    },
    {
      id: 'seed-108',
      kind: 'customer',
      subject: 'shimizu-1',
      displayName: 'Yumi Aoki · Workplace Operations, Tokyo',
      rating: 5,
      body: 'WORK VILLA YAESU’s 2026 completion delivers quiet acoustic glazing and flexible modular office bays steps from Tokyo Station.',
      mine: false,
      createdAt: '2026-09-20T14:55:00.000Z'
    },
    {
      id: 'seed-109',
      kind: 'customer',
      subject: 'shimizu-2',
      displayName: 'Chen Wei · Electronics Fab Operations, Suzhou',
      rating: 4,
      body: 'Panasonic Industrial Devices Materials Factory achieved cleanroom certification and chilled-water redundancy right on target.',
      mine: false,
      createdAt: '2026-09-13T08:10:00.000Z'
    },
    {
      id: 'seed-110',
      kind: 'customer',
      subject: 'shimizu-6',
      displayName: 'Desmond Tan · Sustainable Office Tenant, Singapore',
      rating: 5,
      body: 'Afro-Asia Building’s Green Mark Platinum facade and rooftop edible garden remain standout examples of Robinson Road redevelopment.',
      mine: false,
      createdAt: '2026-09-05T12:35:00.000Z'
    },
    {
      id: 'seed-111',
      kind: 'employee',
      subject: 'obayashi',
      displayName: 'Renjiro Kato · Structural BIM Coordinator, Osaka',
      rating: 5,
      body: 'Strong safety governance and cross-border engineering support across Yumeshima waterfront works and Singapore hospitals.',
      mine: false,
      createdAt: '2026-09-29T15:45:00.000Z'
    },
    {
      id: 'seed-112',
      kind: 'customer',
      subject: 'obayashi-2',
      displayName: 'Takeshi Ito · Corporate Real Estate, Tokyo',
      rating: 5,
      body: 'New MUFG Headquarters progresses cleanly in Marunouchi with tightly scheduled night-time steel deliveries.',
      mine: false,
      createdAt: '2026-09-21T13:15:00.000Z'
    },
    {
      id: 'seed-113',
      kind: 'customer',
      subject: 'obayashi-4',
      displayName: 'Nurul Aini · Healthcare Estate Planner, Singapore',
      rating: 4,
      body: 'Bedok North Integrated Hospital’s acute and community care layout balances ambulance bay access with natural courtyard light.',
      mine: false,
      createdAt: '2026-09-10T10:00:00.000Z'
    },
    {
      id: 'seed-114',
      kind: 'customer',
      subject: 'obayashi-6',
      displayName: 'Marcus Goh · Zoological Habitat Architect, Singapore',
      rating: 5,
      body: 'Bird Paradise’s tensioned walk-in aviary mesh spans and rainwater-harvesting wetlands showcase delicate ecological construction.',
      mine: false,
      createdAt: '2026-09-03T16:20:00.000Z'
    },
    {
      id: 'seed-115',
      kind: 'employee',
      subject: 'hochtief',
      displayName: 'Stefan Weber · Senior Tunnel Engineer, Essen',
      rating: 5,
      body: 'Deep technical capability in complex rail tunnels, motorway concessions, and airport terminals with structured risk controls.',
      mine: false,
      createdAt: '2026-12-06T11:10:00.000Z'
    },
    {
      id: 'seed-116',
      kind: 'employee',
      subject: 'hochtief',
      displayName: 'Katharina Becker · Bridge & Civil Planner, Frankfurt',
      rating: 5,
      body: 'Strong digital engineering workflows across European bridge replacements and high-rise commercial cores.',
      mine: false,
      createdAt: '2026-11-24T14:30:00.000Z'
    },
    {
      id: 'seed-117',
      kind: 'employee',
      subject: 'hochtief',
      displayName: 'Markus Hoffmann · Aviation Infrastructure Lead, Munich',
      rating: 4,
      body: 'High safety and QA standards across multi-country infrastructure concessions, though tender documentation is rigorous.',
      mine: false,
      createdAt: '2026-11-08T09:15:00.000Z'
    },
    {
      id: 'seed-118',
      kind: 'employee',
      subject: 'bam',
      displayName: 'Jeroen van Dijk · Sustainability & BIM Lead, Utrecht',
      rating: 5,
      body: 'Leading-edge circular materials adoption and modular timber-concrete prefabrication across Dutch commercial and housing projects.',
      mine: false,
      createdAt: '2026-12-04T10:20:00.000Z'
    },
    {
      id: 'seed-119',
      kind: 'employee',
      subject: 'bam',
      displayName: 'Sanne de Vries · Civil Infrastructure PM, Bunnik',
      rating: 4,
      body: 'Collaborative site culture on lock, bridge, and rail civil upgrades with transparent safety KPIs.',
      mine: false,
      createdAt: '2026-11-19T16:40:00.000Z'
    },
    {
      id: 'seed-120',
      kind: 'employee',
      subject: 'bam',
      displayName: 'Bram Bakker · Commercial Site Manager, Amsterdam',
      rating: 4,
      body: 'Well-organised design-build coordination on urban mixed-use and residential blocks across the Randstad.',
      mine: false,
      createdAt: '2026-10-30T13:05:00.000Z'
    },
    {
      id: 'seed-121',
      kind: 'employee',
      subject: 'porr',
      displayName: 'Lukas Gruber · Railway Slab-Track Engineer, Vienna',
      rating: 5,
      body: 'PORR’s ballastless slab-track technology and alpine tunnelling logistics set high European benchmarks.',
      mine: false,
      createdAt: '2026-12-02T08:50:00.000Z'
    },
    {
      id: 'seed-122',
      kind: 'employee',
      subject: 'porr',
      displayName: 'Anna Novak · Geotechnical Coordinator, Graz',
      rating: 5,
      body: 'Strong in-house geotechnical engineering and practical field leadership across cross-border rail tunnels.',
      mine: false,
      createdAt: '2026-11-17T12:25:00.000Z'
    },
    {
      id: 'seed-123',
      kind: 'employee',
      subject: 'porr',
      displayName: 'Martin Huber · Structural Building Lead, Linz',
      rating: 4,
      body: 'Reliable execution on regional hospitals and civic builds with solid digital site-reporting tools.',
      mine: false,
      createdAt: '2026-10-27T15:10:00.000Z'
    },
    {
      id: 'seed-124',
      kind: 'employee',
      subject: 'eiffage',
      displayName: 'Antoine Lefèvre · Highway & Civil Lead, Vélizy',
      rating: 5,
      body: 'Strong integration between civil engineering, energy systems, and long-term motorway and rail concessions.',
      mine: false,
      createdAt: '2026-11-29T10:40:00.000Z'
    },
    {
      id: 'seed-125',
      kind: 'employee',
      subject: 'eiffage',
      displayName: 'Camille Bernard · Energy Systems PM, Lyon',
      rating: 4,
      body: 'Great exposure to low-carbon commercial retrofits and grid-transition substations across France.',
      mine: false,
      createdAt: '2026-11-14T14:00:00.000Z'
    },
    {
      id: 'seed-126',
      kind: 'employee',
      subject: 'eiffage',
      displayName: 'Nicolas Petit · Structural Metalwork Specialist, Paris',
      rating: 5,
      body: 'Deep bridge steelwork heritage and disciplined site coordination on major multi-modal transport hubs.',
      mine: false,
      createdAt: '2026-10-25T11:30:00.000Z'
    },
    {
      id: 'seed-127',
      kind: 'employee',
      subject: 'lendlease',
      displayName: 'Olivia Bennett · Commercial Tower PM, Sydney',
      rating: 5,
      body: 'Industry-leading safety governance and sustainability targets on flagship CBD commercial towers and health precincts.',
      mine: false,
      createdAt: '2026-12-05T09:10:00.000Z'
    },
    {
      id: 'seed-128',
      kind: 'employee',
      subject: 'lendlease',
      displayName: 'Ethan Walsh · Healthcare Delivery Lead, Melbourne',
      rating: 4,
      body: 'Complex acute hospital commissioning is well-structured, supported by strong digital handover teams.',
      mine: false,
      createdAt: '2026-11-21T13:50:00.000Z'
    },
    {
      id: 'seed-129',
      kind: 'employee',
      subject: 'lendlease',
      displayName: 'Georgia Mitchell · Urban Regeneration Planner, Brisbane',
      rating: 4,
      body: 'Thoughtful precinct master-planning and low-embodied-carbon structural specifications across mixed-use developments.',
      mine: false,
      createdAt: '2026-11-03T16:20:00.000Z'
    },
    {
      id: 'seed-130',
      kind: 'employee',
      subject: 'hansen-yuncken',
      displayName: 'Jack Thompson · Clinical Project Engineer, Adelaide',
      rating: 5,
      body: 'Collaborative, people-first culture with deep experience delivering complex hospitals and university research buildings.',
      mine: false,
      createdAt: '2026-12-01T11:15:00.000Z'
    },
    {
      id: 'seed-131',
      kind: 'employee',
      subject: 'hansen-yuncken',
      displayName: 'Chloe Edwards · Education Build Coordinator, Sydney',
      rating: 5,
      body: 'Consistent executive support and straightforward subcontractor governance across tertiary campus projects.',
      mine: false,
      createdAt: '2026-11-16T08:45:00.000Z'
    },
    {
      id: 'seed-132',
      kind: 'employee',
      subject: 'hansen-yuncken',
      displayName: 'Ryan Cooper · Commercial Estimator, Melbourne',
      rating: 4,
      body: 'Reliable estimating discipline and practical constructability reviews during early contractor involvement.',
      mine: false,
      createdAt: '2026-10-28T14:20:00.000Z'
    },
    {
      id: 'seed-133',
      kind: 'employee',
      subject: 'mcconnell-dowell',
      displayName: 'Samira Patel · Marine Piling Engineer, Melbourne',
      rating: 5,
      body: 'Creative marine engineering solutions on complex jetties, coastal bridges, and port berth upgrades.',
      mine: false,
      createdAt: '2026-11-27T10:30:00.000Z'
    },
    {
      id: 'seed-134',
      kind: 'employee',
      subject: 'mcconnell-dowell',
      displayName: 'Tom Wilson · Rail & Pipeline Superintendent, Perth',
      rating: 4,
      body: 'Strong self-perform civil crews and practical safety leadership across remote pipeline and rail packages.',
      mine: false,
      createdAt: '2026-11-11T15:05:00.000Z'
    },
    {
      id: 'seed-135',
      kind: 'employee',
      subject: 'mcconnell-dowell',
      displayName: 'Alistair Grant · Bridge Structures Lead, Auckland',
      rating: 5,
      body: 'Experienced specialist bridge and marine teams that handle challenging tidal and geotechnical conditions cleanly.',
      mine: false,
      createdAt: '2026-10-24T12:15:00.000Z'
    },
    {
      id: 'seed-136',
      kind: 'employee',
      subject: 'nesma',
      displayName: 'Tariq Al-Ghamdi · Industrial EPC Manager, Al Khobar',
      rating: 5,
      body: 'Extensive capabilities across oil, gas, and industrial plant construction with strict Saudi Aramco-aligned HSE standards.',
      mine: false,
      createdAt: '2026-12-03T13:20:00.000Z'
    },
    {
      id: 'seed-137',
      kind: 'employee',
      subject: 'nesma',
      displayName: 'Nasser Al-Otaibi · Civil Infrastructure Lead, Riyadh',
      rating: 4,
      body: 'Strong local workforce mobilisation and reliable procurement across large-scale utilities and building programmes.',
      mine: false,
      createdAt: '2026-11-18T09:50:00.000Z'
    },
    {
      id: 'seed-138',
      kind: 'employee',
      subject: 'nesma',
      displayName: 'Imran Siddiqui · QA/QC Piping Lead, Jubail',
      rating: 4,
      body: 'Disciplined welding and mechanical inspection regimes on major petrochemical and industrial facilities.',
      mine: false,
      createdAt: '2026-10-29T16:10:00.000Z'
    },
    {
      id: 'seed-139',
      kind: 'employee',
      subject: 'al-bawani',
      displayName: 'Abdullah Al-Shahrani · Data Centre MEP Lead, Riyadh',
      rating: 5,
      body: 'Fast-growing hyperscale data centre and hospital delivery teams with strong client alignment across Saudi Arabia.',
      mine: false,
      createdAt: '2026-11-30T11:40:00.000Z'
    },
    {
      id: 'seed-140',
      kind: 'employee',
      subject: 'al-bawani',
      displayName: 'Yasser Al-Harbi · Stadium Structural Coordinator, Riyadh',
      rating: 4,
      body: 'Ambitious sporting and healthcare builds with responsive senior management and accelerating BIM adoption.',
      mine: false,
      createdAt: '2026-11-13T14:25:00.000Z'
    },
    {
      id: 'seed-141',
      kind: 'employee',
      subject: 'al-bawani',
      displayName: 'Omar Al-Zahrani · Commercial Commissioning Lead, Jeddah',
      rating: 5,
      body: 'Clean MEP testing and commissioning workflows across specialist medical cities and commercial towers.',
      mine: false,
      createdAt: '2026-10-22T10:15:00.000Z'
    },
    {
      id: 'seed-142',
      kind: 'employee',
      subject: 'khansaheb',
      displayName: 'Bilal Mansoor · Hospitality Fit-Out PM, Dubai',
      rating: 5,
      body: 'Long-standing Dubai contractor with top-tier finishing quality on five-star hotels, resorts, and commercial spaces.',
      mine: false,
      createdAt: '2026-12-01T15:30:00.000Z'
    },
    {
      id: 'seed-143',
      kind: 'employee',
      subject: 'khansaheb',
      displayName: 'Rami Haddad · Civil Roads Engineer, Dubai',
      rating: 4,
      body: 'Stable, long-tenured engineering teams and dependable traffic-management execution on urban civil contracts.',
      mine: false,
      createdAt: '2026-11-15T12:00:00.000Z'
    },
    {
      id: 'seed-144',
      kind: 'employee',
      subject: 'khansaheb',
      displayName: 'Leila Khoury · Commercial Quantity Surveyor, Dubai',
      rating: 5,
      body: 'Fair commercial governance and prompt subcontractor payment cycles compared with regional peers.',
      mine: false,
      createdAt: '2026-10-26T09:40:00.000Z'
    },
    {
      id: 'seed-145',
      kind: 'employee',
      subject: 'dutco',
      displayName: 'Vikram Menon · Marine & Port Civil Engineer, Dubai',
      rating: 5,
      body: 'Decades of port quay-wall, dredging, and highway interchange expertise anchored by experienced civil crews.',
      mine: false,
      createdAt: '2026-11-26T10:50:00.000Z'
    },
    {
      id: 'seed-146',
      kind: 'employee',
      subject: 'dutco',
      displayName: 'Saeed Al-Suwaidi · Highway Structures Lead, Dubai',
      rating: 4,
      body: 'Solid execution on arterial road bridges and utility corridors with clear site safety supervision.',
      mine: false,
      createdAt: '2026-11-10T14:15:00.000Z'
    },
    {
      id: 'seed-147',
      kind: 'employee',
      subject: 'dutco',
      displayName: 'Deepak Nair · Commercial Building QA, Abu Dhabi',
      rating: 4,
      body: 'Dependable structural concrete quality and steady scheduling across commercial and civil packages.',
      mine: false,
      createdAt: '2026-10-19T11:05:00.000Z'
    },
    {
      id: 'seed-148',
      kind: 'employee',
      subject: 'taisei',
      displayName: 'Kazuki Watanabe · Shield Tunnel Engineer, Tokyo',
      rating: 5,
      body: 'World-class automated shield tunnelling and ultra-high-rise seismic engineering backed by deep R&D labs.',
      mine: false,
      createdAt: '2026-12-07T08:25:00.000Z'
    },
    {
      id: 'seed-149',
      kind: 'employee',
      subject: 'taisei',
      displayName: 'Yumi Tanaka · Net-Zero Building Architect, Tokyo',
      rating: 5,
      body: 'Leading ZEB (Zero Energy Building) facade and MEP integration across urban high-rise redevelopments.',
      mine: false,
      createdAt: '2026-11-22T13:10:00.000Z'
    },
    {
      id: 'seed-150',
      kind: 'employee',
      subject: 'taisei',
      displayName: 'Daichi Mori · Industrial Plant Coordinator, Nagoya',
      rating: 4,
      body: 'Meticulous quality assurance and cleanroom scheduling on precision industrial builds.',
      mine: false,
      createdAt: '2026-11-01T16:45:00.000Z'
    },
    {
      id: 'seed-151',
      kind: 'employee',
      subject: 'hyundai-ec',
      displayName: 'Min-Jun Park · Power Plant EPC Lead, Seoul',
      rating: 5,
      body: 'Formidable global EPC execution across nuclear, combined-cycle power plants, and mega-bridge infrastructure.',
      mine: false,
      createdAt: '2026-12-06T09:35:00.000Z'
    },
    {
      id: 'seed-152',
      kind: 'employee',
      subject: 'hyundai-ec',
      displayName: 'Ji-Hoon Kim · High-Rise Structural Engineer, Seoul',
      rating: 4,
      body: 'Fast-paced project schedules supported by strong modular fabrication and overseas site logistics.',
      mine: false,
      createdAt: '2026-11-20T11:55:00.000Z'
    },
    {
      id: 'seed-153',
      kind: 'employee',
      subject: 'hyundai-ec',
      displayName: 'Seo-Yeon Choi · Infrastructure Controls Lead, Busan',
      rating: 5,
      body: 'Strong cost and schedule discipline across overseas marine, rail, and industrial energy contracts.',
      mine: false,
      createdAt: '2026-11-02T15:20:00.000Z'
    },
    {
      id: 'seed-154',
      kind: 'employee',
      subject: 'samsung-cnt',
      displayName: 'Hyun-Woo Lee · Supertall Core Specialist, Seoul',
      rating: 5,
      body: 'Unmatched supertall skyscraper engineering and ultra-clean semiconductor fab construction tolerances.',
      mine: false,
      createdAt: '2026-12-08T10:05:00.000Z'
    },
    {
      id: 'seed-155',
      kind: 'employee',
      subject: 'samsung-cnt',
      displayName: 'Soo-Jin Kang · Power & Energy MEP Lead, Suwon',
      rating: 5,
      body: 'Rigorous global safety culture and modular cleanroom/power-plant pre-assembly workflows.',
      mine: false,
      createdAt: '2026-11-23T14:40:00.000Z'
    },
    {
      id: 'seed-156',
      kind: 'employee',
      subject: 'samsung-cnt',
      displayName: 'Tae-Hyun Jung · Advanced Fab Controls, Pyeongtaek',
      rating: 4,
      body: 'High-intensity cleanroom delivery milestones backed by sophisticated 4D BIM and supply-chain tracking.',
      mine: false,
      createdAt: '2026-11-05T12:30:00.000Z'
    },
    {
      id: 'seed-157',
      kind: 'employee',
      subject: 'penta-ocean',
      displayName: 'Kenta Nakamura · Marine Reclamation Lead, Yokohama',
      rating: 5,
      body: 'Japan’s benchmark marine contractor with specialised dredging vessels and deepwater port construction expertise.',
      mine: false,
      createdAt: '2026-12-03T11:25:00.000Z'
    },
    {
      id: 'seed-158',
      kind: 'employee',
      subject: 'penta-ocean',
      displayName: 'Aiko Fujita · Offshore & Coastal Engineer, Tokyo',
      rating: 5,
      body: 'Strong technical depth in offshore wind foundations, coastal breakwaters, and Singapore port expansions.',
      mine: false,
      createdAt: '2026-11-18T15:50:00.000Z'
    },
    {
      id: 'seed-159',
      kind: 'employee',
      subject: 'penta-ocean',
      displayName: 'Shunpei Yoshida · Railway Civil Engineer, Osaka',
      rating: 4,
      body: 'Steady execution across underground station boxes, marine viaducts, and urban civil packages.',
      mine: false,
      createdAt: '2026-10-27T09:15:00.000Z'
    }
  ];

  const storageKey = 'brickscore-reviews-static-v5';
  let currentPage = 1;
  let selectedRating = '';
  let cachedAll = loadAll();

  function loadAll() {
    let mine = [];
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      if (Array.isArray(saved)) mine = saved.filter(r => r && r.mine);
    } catch { /* ignore */ }
    return [...mine, ...seedReviews].sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  }

  function saveAll(items) {
    cachedAll = items;
    try { localStorage.setItem(storageKey, JSON.stringify(items)); } catch { /* ignore */ }
  }

  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const option = (value, label, active) => `<option value="${esc(value)}" ${active ? 'selected' : ''}>${esc(label)}</option>`;

  function verdictLabel(score) {
    const n = Number(score);
    if (!n) return 'No reviews yet';
    if (n >= 4.5) return 'Excellent';
    if (n >= 3.8) return 'Great';
    if (n >= 2.8) return 'Average';
    if (n >= 1.8) return 'Poor';
    return 'Bad';
  }

  function tpStars(score, size = '') {
    const num = Math.min(5, Math.max(0, Number(score) || 0));
    const filledCount = Math.round(num);
    const tier = Math.max(1, Math.min(5, filledCount || 1));
    const cls = size ? `tp-stars tier-${tier} ${size}` : `tp-stars tier-${tier}`;
    return `<span class="${cls}" aria-label="${num ? num + ' out of 5 stars' : 'Unrated'}">`
      + [1, 2, 3, 4, 5].map(i => `<span class="tp-star-box ${i <= filledCount ? 'filled' : ''}">${STAR_SVG}</span>`).join('')
      + `</span>`;
  }

  function initials(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'VS';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function splitAuthor(displayName, fallback) {
    const raw = String(displayName || '').trim();
    if (!raw) return { author: fallback, loc: '' };
    const idx = raw.indexOf(' · ');
    if (idx === -1) return { author: raw, loc: '' };
    return { author: raw.slice(0, idx), loc: raw.slice(idx + 3) };
  }

  function getStatsFor(kind, subject) {
    const list = cachedAll.filter(r => (!kind || kind === 'all' || r.kind === kind) && (!subject || r.subject === subject));
    if (!list.length) return { count: 0, avg: null };
    const sum = list.reduce((acc, r) => acc + Number(r.rating || 0), 0);
    return { count: list.length, avg: (sum / list.length).toFixed(1) };
  }

  function getCompanyTrustScore(companyId) {
    const projectIds = new Set(portfolioProjects.filter(p => p.companyId === companyId).map(p => p.id));
    const related = cachedAll.filter(r =>
      (r.kind === 'employee' && r.subject === companyId) ||
      (r.kind === 'customer' && projectIds.has(r.subject))
    );
    if (!related.length) return { count: 0, avg: '4.7', synthetic: true };
    const sum = related.reduce((acc, r) => acc + Number(r.rating || 0), 0);
    return { count: related.length, avg: (sum / related.length).toFixed(1), synthetic: false };
  }

  async function refreshCache() {
    cachedAll = loadAll();
    return cachedAll;
  }

  function reviewCard(item) {
    const fallbackAuthor = item.kind === 'customer' ? 'Project stakeholder' : 'Contractor staff';
    const { author, loc } = splitAuthor(item.displayName, fallbackAuthor);
    const meta = metaByKey[item.kind]?.[item.subject] || { label: names[item.kind]?.[item.subject] || item.subject, sub: '', flag: '' };
    const targetHref = `#/${item.kind === 'employee' ? 'company' : 'project'}/${esc(item.subject)}`;
    const kindLabel = item.kind === 'employee' ? 'Workforce' : 'Project';
    return `<article class="reader-card">
      <div class="review-topline">
        <div class="review-author-wrap">
          <span class="review-avatar" aria-hidden="true">${esc(initials(author))}</span>
          <div class="review-author-info">
            <strong>${esc(author)}</strong>
            ${loc ? `<small>${esc(loc)}</small>` : ''}
          </div>
        </div>
        <span class="tp-verified-tag">✓ Verified</span>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        ${tpStars(item.rating)}
        <span class="review-kind-pill ${item.kind}">${kindLabel}</span>
      </div>
      <p class="review-text">“${esc(item.body)}”</p>
      <div class="review-card-foot">
        <a class="review-subject-pill" href="${targetHref}">
          <span>${meta.flag ? esc(meta.flag) + ' ' : ''}${esc(meta.label)}</span>
          ${meta.sub ? `<small>${esc(meta.sub)}</small>` : ''}
        </a>
        ${item.mine ? `<button type="button" class="inline-link" data-delete-review="${esc(item.id)}" style="color:#ff3722;font-size:12px;">Delete</button>` : ''}
      </div>
    </article>`;
  }

  function strip(kind, subject = '') {
    selectedRating = '';
    const desc = kind === 'company'
      ? 'Verified workforce and project stakeholder reviews across ' + esc(names.employee[subject] || 'this contractor') + '.'
      : (kind === 'employee'
        ? 'Workforce & engineering delivery reviews for ' + esc(names.employee[subject] || 'covered contractors') + '.'
        : (kind === 'all'
          ? 'Verified TrustScore ratings across infrastructure projects and international contractors.'
          : 'Stakeholder, commuter, and site delivery reviews for this project record.'));
    return `<section class="reader-panel" data-kind="${kind}" data-subject="${esc(subject)}">
      <div class="reader-head">
        <div>
          <p class="eyebrow">TrustScore Reviews</p>
          <h2>${titles[kind] || titles.all}</h2>
          <p>${desc}</p>
        </div>
      </div>
      <div class="review-content" aria-live="polite"></div>
    </section>`;
  }

  function hub(kind = 'all', subject = '') {
    selectedRating = '';
    if (kind !== 'customer' && kind !== 'employee') kind = 'all';
    if (kind === 'all' || !Object.hasOwn(names[kind], subject)) subject = '';
    const selectedVal = subject && kind !== 'all' ? `${kind}:${subject}` : '';
    return `<div class="reviews-hero-banner">
        <div class="reviews-banner-row">
          <div class="page-lead" style="margin-bottom:0;">
            <p class="eyebrow">TrustScore Directory</p>
            <h1>Reviews &amp; Ratings</h1>
            <p class="lead-deck">Filter verified project and contractor workforce reviews by TrustScore tier.</p>
          </div>
          <div class="community-filters">
            <label class="select-label">
              <span>Review Type</span>
              <select id="review-kind-filter">
                ${option('all', 'All reviews', kind === 'all')}
                ${option('customer', 'Project & Stakeholder', kind === 'customer')}
                ${option('employee', 'Contractor Workforce', kind === 'employee')}
              </select>
            </label>
            <label class="select-label">
              <span>Project or Company</span>
              <select id="review-subject-filter">
                ${option('', 'All projects & contractors', !selectedVal)}
                <optgroup label="Projects">
                  ${Object.entries(names.customer).map(([id, name]) => option('customer:' + id, name, selectedVal === 'customer:' + id)).join('')}
                </optgroup>
                <optgroup label="Contractors">
                  ${Object.entries(names.employee).map(([id, name]) => option('employee:' + id, name, selectedVal === 'employee:' + id)).join('')}
                </optgroup>
              </select>
            </label>
          </div>
        </div>
      </div>
      ${strip(kind, subject)}`;
  }

  function load(page = 1) {
    const panel = document.querySelector('.reader-panel');
    if (!panel) return;
    currentPage = page;
    const { kind, subject } = panel.dataset;
    const content = panel.querySelector('.review-content');

    let bySubject;
    if (kind === 'company' && subject) {
      const projectIds = new Set(portfolioProjects.filter(p => p.companyId === subject).map(p => p.id));
      bySubject = cachedAll.filter(r =>
        (r.kind === 'employee' && r.subject === subject) ||
        (r.kind === 'customer' && projectIds.has(r.subject))
      );
    } else {
      bySubject = cachedAll.filter(r => (kind === 'all' || r.kind === kind) && (!subject || r.subject === subject));
    }
    const filtered = selectedRating ? bySubject.filter(r => String(r.rating) === String(selectedRating)) : bySubject;
    const avgRating = bySubject.length
      ? (bySubject.reduce((sum, r) => sum + Number(r.rating || 0), 0) / bySubject.length).toFixed(1)
      : null;

    const distCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    bySubject.forEach(r => {
      const k = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 3)));
      distCounts[k]++;
    });

    const totalCount = bySubject.length;
    const avg = avgRating || '—';
    const distBox = `<div class="tp-dist-box">
      <div class="tp-dist-score">
        <b>${avg}</b>
        <span>${verdictLabel(avgRating)}</span>
        ${tpStars(avgRating || 0, 'lg')}
        <small>Based on ${totalCount} ${totalCount === 1 ? 'review' : 'reviews'} ${selectedRating ? `· <button type="button" class="inline-link" data-rate-filter="" style="font-size:12px;">Clear ${selectedRating}★ filter</button>` : ''}</small>
      </div>
      <div class="tp-bars" role="group" aria-label="Filter by star rating">
        ${[5, 4, 3, 2, 1].map(star => {
          const count = distCounts[star] || 0;
          const pct = totalCount ? Math.round((count / totalCount) * 100) : 0;
          const isActive = selectedRating === String(star);
          return `<button type="button" class="tp-bar-row ${isActive ? 'is-active' : ''}" data-rate-filter="${isActive ? '' : star}">
            <span>${star}-star</span>
            <span class="tp-bar-track"><span class="tp-bar-fill" style="width:${pct}%"></span></span>
            <span style="text-align:right;color:var(--tp-muted);">${pct}%</span>
          </button>`;
        }).join('')}
      </div>
    </div>`;

    if (!totalCount) {
      content.innerHTML = distBox + `<div class="review-empty">
        <strong>No reviews recorded for this entry yet</strong>
        <p style="color:var(--tp-subtext);margin-top:6px;">There are currently no published reviews for this project or contractor.</p>
      </div>`;
    } else {
      content.innerHTML = distBox
        + (filtered.length
          ? `<div class="reader-grid">${filtered.map(reviewCard).join('')}</div>`
          : `<div class="review-empty"><strong>No ${selectedRating}-star reviews yet</strong><p style="color:var(--tp-subtext);margin-top:6px;">Click another star bar above or clear the filter.</p></div>`);
    }
  }

  function populateSubjectSelect(kind, preselect = '') {
    const sel = document.getElementById('rev-subject');
    if (!sel) return;
    const entries = Object.entries(names[kind] || names.customer);
    sel.innerHTML = entries.map(([id, label]) => option(id, label, id === preselect)).join('');
  }

  function openDialog(kind = 'customer', subject = '') {
    const dlg = document.getElementById('review-dialog');
    if (!dlg) return;
    const kindSel = document.getElementById('rev-kind');
    const resolvedKind = kind === 'employee' ? 'employee' : 'customer';
    kindSel.value = resolvedKind;
    populateSubjectSelect(resolvedKind, subject);
    document.getElementById('rev-body').value = '';
    dlg.showModal();
  }

  async function submitReview(payload) {
    const item = {
      id: 'rev-' + Date.now(),
      kind: payload.kind === 'employee' ? 'employee' : 'customer',
      subject: payload.subject,
      displayName: payload.displayName,
      rating: Number(payload.rating),
      body: payload.body,
      mine: true,
      createdAt: new Date().toISOString()
    };
    saveAll([item, ...cachedAll]);
    return item;
  }

  function deleteReview(id) {
    saveAll(cachedAll.filter(r => r.id !== id));
    load(1);
  }

  document.addEventListener('change', e => {
    if (e.target.id === 'review-subject-filter') {
      const v = e.target.value;
      location.hash = v ? '#/reviews/' + v.replace(':', '/') : '#/reviews';
    } else if (e.target.id === 'review-kind-filter') {
      const k = e.target.value;
      location.hash = k === 'all' ? '#/reviews' : '#/reviews/' + k;
    } else if (e.target.id === 'rev-kind') {
      populateSubjectSelect(e.target.value);
    }
  });

  document.addEventListener('click', e => {
    const rateBtn = e.target.closest('[data-rate-filter]');
    if (rateBtn) {
      selectedRating = rateBtn.dataset.rateFilter;
      load(1);
      return;
    }
    const starBtn = e.target.closest('#rev-stars [data-rate]');
    if (starBtn) {
      document.querySelectorAll('#rev-stars .star-btn').forEach(b => b.setAttribute('aria-pressed', String(b === starBtn)));
      return;
    }
    const openBtn = e.target.closest('[data-open-review]');
    if (openBtn) {
      const [k, s] = openBtn.dataset.openReview.split(':');
      openDialog(k || 'customer', s || '');
      return;
    }
    const delBtn = e.target.closest('[data-delete-review]');
    if (delBtn) {
      deleteReview(delBtn.dataset.deleteReview);
      return;
    }
    const act = e.target.closest('[data-review-action]');
    if (act) {
      const a = act.dataset.reviewAction;
      if (a === 'previous') load(Math.max(1, currentPage - 1));
      else if (a === 'next') load(currentPage + 1);
      else if (a === 'retry') load(currentPage);
    }
  });

  return {
    hub,
    strip,
    load,
    openDialog,
    submitReview,
    refreshCache,
    getStatsFor,
    getCompanyTrustScore,
    tpStars,
    verdictLabel,
    reviewCard,
    getAll: () => cachedAll
  };
})();
