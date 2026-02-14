// ===================================
// JERSEOLOGY - COMPLETE PRODUCT DATABASE
// ===================================

const productsDatabase = [
    // JERSEYS
    {
        id: "barca-home-25",
        name: "Barcelona Home Jersey",
        club: "Barcelona FC",
        season: "2025/26",
        price: 89.99,
        originalPrice: 109.99,
        category: "jerseys",
        badge: "Sale",
        description: "Experience the legendary Blaugrana with this authentic Barcelona home jersey. Featuring advanced moisture-wicking technology and the iconic red and blue stripes, this jersey represents over a century of footballing excellence. Made with 100% recycled polyester as part of our commitment to sustainability.",
        features: [
            "100% Authentic Official Licensed Product",
            "Advanced Moisture-Wicking Fabric",
            "Breathable Mesh Panels",
            "Club Crest Heat-Applied",
            "Made from 100% Recycled Polyester"
        ],
        images: [
            "./images/Latest_Kits/Barca/Barca.jpg",
            "./images/Latest_Kits/Barca/Barca2.jpg",
            "./images/Latest_Kits/Barca/Barca.jpg",
            "./images/Latest_Kits/Barca/Barca2.jpg"
        ]
    },
    {
        id: "bayern-home-25",
        name: "Bayern Munich Home Jersey",
        club: "Bayern Munich",
        season: "2025/26",
        price: 94.99,
        originalPrice: null,
        category: "jerseys",
        badge: "New",
        description: "The legendary Bayern Munich home jersey in classic red. This premium kit features cutting-edge performance fabric technology and the proud Bavarian crest. Dominate the pitch like the record-breaking German champions.",
        features: [
            "Official Licensed Product",
            "Premium Performance Fabric",
            "Ergonomic Athletic Fit",
            "Heat-Pressed Club Badge",
            "Anti-Bacterial Treatment"
        ],
        images: [
            "./images/Latest_Kits/Bayern/Bayern1.jpg",
            "./images/Latest_Kits/Bayern/Bayern2.jpg",
            "./images/Latest_Kits/Bayern/Bayern1.jpg",
            "./images/Latest_Kits/Bayern/Bayern2.jpg"
        ]
    },
    {
        id: "chelsea-home-25",
        name: "Chelsea Home Kit",
        club: "Chelsea",
        season: "2025/26",
        price: 89.99,
        originalPrice: null,
        category: "jerseys",
        badge: "New",
        description: "Wear the pride of West London with Chelsea's stunning home kit. This jersey combines timeless blue elegance with modern performance technology. Built for champions, designed for legends.",
        features: [
            "Official Chelsea FC Product",
            "Lightweight Performance Material",
            "Enhanced Ventilation Zones",
            "Embroidered Club Crest",
            "Quick-Dry Technology"
        ],
        images: [
            "./images/Latest_Kits/Chelsea/Chelsea1.jpg",
            "./images/Latest_Kits/Chelsea/Chelsea2.jpg",
            "./images/Latest_Kits/Chelsea/Chelsea1.jpg",
            "./images/Latest_Kits/Chelsea/Chelsea2.jpg"
        ]
    },
    {
        id: "argentina-home-25",
        name: "Argentina Home Jersey",
        club: "Argentina",
        season: "2025/26",
        price: 87.99,
        originalPrice: 99.99,
        category: "jerseys",
        badge: "Sale",
        description: "Celebrate Argentina's World Cup glory with this iconic sky blue and white striped jersey. Featuring the legendary AFA crest and championship stars, this is the jersey of world champions. ¡Vamos Argentina!",
        features: [
            "Official AFA Licensed",
            "World Cup Champions Edition",
            "Premium Comfort Fit",
            "Three Championship Stars",
            "Moisture Management System"
        ],
        images: [
            "./images/Latest_Kits/Argentina/Argentina1.jpg",
            "./images/Latest_Kits/Argentina/Argentina3.jpg",
            "./images/Latest_Kits/Argentina/Argentina1.jpg",
            "./images/Latest_Kits/Argentina/Argentina3.jpg"
        ]
    },
    {
        id: "spain-home-25",
        name: "Spain Home Kit",
        club: "Spain",
        season: "2025/26",
        price: 92.99,
        originalPrice: null,
        category: "jerseys",
        badge: "New",
        description: "La Roja's vibrant home jersey represents Spanish football's artistic brilliance. This jersey honors a legacy of tiki-taka mastery and championship pedigree. Made for those who play beautiful football.",
        features: [
            "Official RFEF Product",
            "Advanced Cooling Technology",
            "Athletic Tailored Fit",
            "Championship Heritage Design",
            "UV Protection Fabric"
        ],
        images: [
            "./images/Latest_Kits/Spain/Spain1.jpg",
            "./images/Latest_Kits/Spain/Spain2.jpg",
            "./images/Latest_Kits/Spain/Spain1.jpg",
            "./images/Latest_Kits/Spain/Spain2.jpg"
        ]
    },
    {
        id: "city-home-25",
        name: "Manchester City Home Jersey",
        club: "Manchester City",
        season: "2025/26",
        price: 88.99,
        originalPrice: null,
        category: "jerseys",
        badge: null,
        description: "The sky blue jersey of Manchester City represents modern football dominance. This premium kit features innovative performance technology for champions. Built for those who set the standard.",
        features: [
            "Official MCFC Licensed",
            "Premium Athletic Construction",
            "Strategic Ventilation",
            "Embroidered Badge",
            "Anti-Odor Technology"
        ],
        images: [
            "./images/Latest_Kits/City/City1.jpg",
            "./images/Latest_Kits/City/City2.jpg",
            "./images/Latest_Kits/City/City1.jpg",
            "./images/Latest_Kits/City/City2.jpg"
        ]
    },
    {
        id: "germany-home-25",
        name: "Germany Home Kit",
        club: "Germany",
        season: "2025/26",
        price: 89.99,
        originalPrice: 104.99,
        category: "jerseys",
        badge: "Sale",
        description: "Die Mannschaft's classic white jersey embodies German football excellence and four-time World Cup glory. This jersey combines traditional design with cutting-edge performance features.",
        features: [
            "Official DFB Product",
            "Four World Cup Stars",
            "Premium Performance Weave",
            "Championship Edition",
            "Advanced Moisture Control"
        ],
        images: [
            "./images/Latest_Kits/Germany/Germany1.jpg",
            "./images/Latest_Kits/Germany/Germany2.jpg",
            "./images/Latest_Kits/Germany/Germany1.jpg",
            "./images/Latest_Kits/Germany/Germany2.jpg"
        ]
    },
    {
        id: "psg-home-25",
        name: "Paris Saint-Germain Jersey",
        club: "PSG",
        season: "2025/26",
        price: 94.99,
        originalPrice: null,
        category: "jerseys",
        badge: "New",
        description: "Ici c'est Paris! The iconic navy and red of PSG represents Parisian football royalty. This premium jersey features the Eiffel Tower design and world-class performance technology.",
        features: [
            "Official PSG Licensed",
            "Luxury Performance Fabric",
            "Iconic Parisian Design",
            "Heat-Applied Crest",
            "Breathable Comfort"
        ],
        images: [
            "./images/Latest_Kits/Paris/Paris1.jpg",
            "./images/Latest_Kits/Paris/Paris2.jpg",
            "./images/Latest_Kits/Paris/Paris1.jpg",
            "./images/Latest_Kits/Paris/Paris2.jpg"
        ]
    },
    {
        id: "italy-home-25",
        name: "Italy Home Jersey",
        club: "Italy",
        season: "2025/26",
        price: 86.99,
        originalPrice: null,
        category: "jerseys",
        badge: null,
        description: "Gli Azzurri's legendary blue represents Italian football artistry and four-time World Cup glory. This jersey honors a rich tradition of defensive mastery and tactical brilliance.",
        features: [
            "Official FIGC Product",
            "Championship Heritage",
            "Premium Italian Craftsmanship",
            "Four World Cup Stars",
            "Advanced Fit Technology"
        ],
        images: [
            "./images/Latest_Kits/Italy/Italy1.jpg",
            "./images/Latest_Kits/Italy/Italy2.jpg",
            "./images/Latest_Kits/Italy/Italy1.jpg",
            "./images/Latest_Kits/Italy/Italy2.jpg"
        ]
    },
    {
        id: "portugal-home-25",
        name: "Portugal Home Kit",
        club: "Portugal",
        season: "2025/26",
        price: 85.99,
        originalPrice: 95.99,
        category: "jerseys",
        badge: "Sale",
        description: "Portugal's classic red jersey celebrates European Championship glory and a generation of world-class talent. Featuring the FPF crest and modern performance technology.",
        features: [
            "Official FPF Licensed",
            "European Champions Design",
            "Performance Stretch Fabric",
            "Championship Star",
            "Cooling Zones"
        ],
        images: [
            "./images/Latest_Kits/Portugal/Portugal.jpg",
            "./images/Latest_Kits/Portugal/Portugal2.jpg",
            "./images/Latest_Kits/Portugal/Portugal.jpg",
            "./images/Latest_Kits/Portugal/Portugal2.jpg"
        ]
    },

    // RETRO JERSEYS
    {
        id: "barca-retro-98",
        name: "Barcelona Retro Jersey 1998/99",
        club: "Barcelona FC",
        season: "1998/99",
        price: 79.99,
        originalPrice: 89.99,
        category: "retro",
        badge: "Sale",
        description: "Relive the glory days with Barcelona's iconic 1998/99 retro jersey. This classic features the legendary Blaugrana stripes from the era of Rivaldo and peak Barça dominance. A timeless piece of football heritage.",
        features: [
            "Authentic Retro Design",
            "Classic Fit",
            "Vintage Club Crest",
            "Premium Cotton Blend",
            "Heritage Collection"
        ],
        images: [
            "./images/Retro/barca/barca1.jpg",
            "./images/Retro/barca/barca2.jpg",
            "./images/Retro/barca/barca1.jpg",
            "./images/Retro/barca/barca2.jpg"
        ]
    },
    {
        id: "Sporting-retro-04",
        name: "Sporting CP Retro Jersey 2003/04",
        club: "Sporting CP",
        season: "2003/04",
        price: 84.99,
        originalPrice: null,
        category: "retro",
        badge: "New",
        description: "Celebrate the Invincibles season with Arsenal's legendary 2003/04 jersey. This iconic red and white kit represents an unbeaten Premier League campaign. A true piece of football history.",
        features: [
            "Invincibles Edition",
            "Classic Arsenal Design",
            "Retro Fit",
            "Premium Materials",
            "Historical Significance"
        ],
        images: [
            "./images/Retro/Sporting/Sporting1.jpg",
            "./images/Retro/Sporting/Sporting2.jpg",
            "./images/Retro/Sporting/Sporting1.jpg",
            "./images/Retro/Sporting/Sporting2.jpg"
        ]
    },
    {
        id: "liverpool-retro-07",
        name: "Liverpool Retro Jersey 2006/07",
        club: "Liverpool FC",
        season: "2006/07",
        price: 82.99,
        originalPrice: 94.99,
        category: "retro",
        badge: "Sale",
        description: "The legendary Rossoneri jersey from AC Milan's 2007 Champions League winning season. Featuring the iconic red and black stripes, this is a celebration of Italian football glory.",
        features: [
            "Champions League Winner",
            "Classic Rossoneri Stripes",
            "Vintage Embroidered Badge",
            "Heritage Fit",
            "Premium Construction"
        ],
        images: [
            "./images/Retro/liverpool/liverpool1.jpg",
            "./images/Retro/liverpool/liverpool2.jpg",
            "./images/Retro/liverpool/liverpool1.jpg",
            "./images/Retro/liverpool/liverpool2.jpg"
        ]
    },
    {
        id: "chelsea-retro-02",
        name: "Chelsea Retro Jersey 2002",
        club: "Chelsea FC",
        season: "2002",
        price: 87.99,
        originalPrice: null,
        category: "retro",
        badge: "New",
        description: "The legendary yellow jersey from Brazil's fifth World Cup triumph. Worn by Ronaldo, Rivaldo, and Ronaldinho during their dominant 2002 campaign. A piece of Seleção history.",
        features: [
            "World Cup Winners Edition",
            "Iconic Canary Yellow",
            "Five Stars",
            "Retro Athletic Fit",
            "CBF Official"
        ],
        images: [
            "./images/Retro/chelsea/chelsea1.jpg",
            "./images/Retro/chelsea/chelsea2.jpg",
            "./images/Retro/chelsea/chelsea1.jpg",
            "./images/Retro/chelsea/chelsea2.jpg"
        ]
    },
    {
        id: "united-retro-99",
        name: "Manchester United Treble Jersey 1998/99",
        club: "Manchester United",
        season: "1998/99",
        price: 89.99,
        originalPrice: 99.99,
        category: "retro",
        badge: "Sale",
        description: "The iconic jersey from Manchester United's historic treble-winning season. This legendary kit represents one of football's greatest achievements. Glory, glory Man United!",
        features: [
            "Treble Winners Edition",
            "Classic Red Devil Design",
            "Vintage Sharp Logo",
            "Heritage Collection",
            "Premium Retro Fabric"
        ],
        images: [
            "./images/Retro/united/united1.jpg",
            "./images/Retro/united/united2.jpg",
            "./images/Retro/united/united1.jpg",
            "./images/Retro/united/united2.jpg"
        ]
    },

    // HOODIES
    {
        id: "Columbia-Hoodie-Black",
        name: "Columbia Essential Hoodie",
        club: "Columbia FC",
        season: "2025/26",
        price: 64.99,
        originalPrice: null,
        category: "hoodies",
        badge: "New",
        description: "Premium Columbia hoodie in black featuring the iconic club crest and signature stripes detail. Made with ultra-soft fleece for ultimate comfort. Perfect for training or casual wear.",
        features: [
            "Official Licensed Product",
            "Ultra-Soft Fleece Interior",
            "Adjustable Drawstring Hood",
            "Kangaroo Pocket",
            "Embroidered Club Crest"
        ],
        images: [
            "./images/hoodie/Columbia/columbia1.jpg",
            "./images/hoodie/Columbia/columbia2.jpg",
            "./images/hoodie/Columbia/columbia3.jpg",
            "./images/hoodie/Columbia/columbia1.jpg"
        ]
    },
    {
        id: "Liverpool-hoodie-black",
        name: "Liverpool Premium Hoodie",
        club: "Liverpool FC",
        season: "2025/26",
        price: 69.99,
        originalPrice: 79.99,
        category: "hoodies",
        badge: "Sale",
        description: "Luxury Liverpool hoodie in sleek black with red accents. Features the Liverpool FC crest and iconic Anfield design. Premium construction for the ultimate supporter.",
        features: [
            "Premium Quality Cotton Blend",
            "Liverpool FC Design Details",
            "Ribbed Cuffs and Hem",
            "Front Kangaroo Pocket",
            "Official Liverpool FC Branding"
        ],
        images: [
            "./images/hoodie/liverpool/liverpool1.jpg",
            "./images/hoodie/liverpool/liverpool2.jpg",
            "./images/hoodie/liverpool/liverpool3.jpg",
            "./images/hoodie/liverpool/liverpool1.jpg"
        ]
    },
    {
        id: "Madrid-hoodie-red",
        name: "Real Madrid Training Hoodie",
        club: "Real Madrid",
        season: "2025/26",
        price: 67.99,
        originalPrice: null,
        category: "hoodies",
        badge: null,
        description: "Official Real Madrid training hoodie in classic red. Features moisture-wicking technology and the Real Madrid crest. Built for champions, designed for comfort.",
        features: [
            "Training Collection",
            "Moisture-Wicking Fabric",
            "Athletic Fit",
            "Thumbhole Cuffs",
            "Heat-Applied Badge"
        ],
        images: [
            "./images/hoodie/madrid/madrid1.jpg",
            "./images/hoodie/madrid/madrid2.jpg",
            "./images/hoodie/madrid/madrid3.jpg",
            "./images/hoodie/madrid/madrid1.jpg"
        ]
    },
    {
        id: "united-hoodie-blue",
        name: "Manchester United Lifestyle Hoodie",
        club: "Manchester United",
        season: "2025/26",
        price: 62.99,
        originalPrice: 74.99,
        category: "hoodies",
        badge: "Sale",
        description: "Manchester United lifestyle hoodie in royal blue with modern design elements. Premium comfort with streetwear appeal. Perfect for matchday or everyday wear.",
        features: [
            "Premium Cotton Construction",
            "Modern Streetwear Design",
            "Soft Brushed Interior",
            "Adjustable Hood",
            "Official CFC Licensed"
        ],
        images: [
            "./images/hoodie/united/united1.jpg",
            "./images/hoodie/united/united2.jpg",
            "./images/hoodie/united/united3.jpg",
            "./images/hoodie/united/united1.jpg"
        ]
    },
    {
        id: "mexico-hoodie-sky",
        name: "Mexico City Sky Hoodie",
        club: "Mexico City",
        season: "2025/26",
        price: 66.99,
        originalPrice: null,
        category: "hoodies",
        badge: "New",
        description: "Mexico City hoodie in signature sky blue. Features modern design with premium materials. Representing the champions in style.",
        features: [
            "Signature Sky Blue",
            "Premium Comfort Blend",
            "Modern Athletic Cut",
            "Embroidered Details",
            "Official MCFC Product"
        ],
        images: [
            "./images/hoodie/mexico/mexico1.jpg",
            "./images/hoodie/mexico/mexico2.jpg",
            "./images/hoodie/mexico/mexico3.jpg",
            "./images/hoodie/mexico/mexico1.jpg"
        ]
    },

    // TRACKSUITS
    {
        id: "chelsea-tracksuit-navy",
        name: "Chelsea Training Tracksuit",
        club: "Chelsea FC",
        season: "2025/26",
        price: 124.99,
        originalPrice: 144.99,
        category: "tracksuits",
        badge: "Sale",
        description: "Complete Chelsea training tracksuit in navy with signature club details. Includes matching jacket and pants. Professional training quality with the Chelsea crest of excellence.",
        features: [
            "Complete 2-Piece Set",
            "Training Collection",
            "Moisture-Wicking Technology",
            "Zip Pockets",
            "Embroidered Club Crests"
        ],
        images: [
            "./images/track/chelsea/chelsea1.png",
            "./images/track/chelsea/chelsea2.png",
            "./images/track/chelsea/chelsea1.png",
            "./images/track/chelsea/chelsea2.png"
        ]
    },
    {
        id: "psg-tracksuit-black",
        name: "PSG Premium Tracksuit",
        club: "PSG",
        season: "2025/26",
        price: 134.99,
        originalPrice: null,
        category: "tracksuits",
        badge: "New",
        description: "Luxury PSG tracksuit in sleek black with navy and red accents. Premium construction with Parisian style. The ultimate in football fashion and performance.",
        features: [
            "Premium Luxury Materials",
            "Parisian Design Aesthetic",
            "Full-Zip Jacket",
            "Tapered Track Pants",
            "Official PSG Licensed"
        ],
        images: [
            "./images/track/psg/psg1.png",
            "./images/track/psg/psg2.png",
            "./images/track/psg/psg1.png",
            "./images/track/psg/psg2.png"
        ]
    },
    {
        id: "barca-tracksuit-red",
        name: "Barcelona Training Tracksuit",
        club: "Barcelona FC",
        season: "2025/26",
        price: 129.99,
        originalPrice: null,
        category: "tracksuits",
        badge: null,
        description: "Official Barcelona FC training tracksuit in classic red. Professional quality with championship performance features. Train like the Champions League champions.",
        features: [
            "Professional Training Quality",
            "Advanced Performance Fabric",
            "Athletic Fit Design",
            "Multiple Secure Pockets",
            "FC Barcelona Branding"
        ],
        images: [
            "./images/track/barca/barca1.png",
            "./images/track/barca/barca2.png",
            "./images/track/barca/barca1.png",
            "./images/track/barca/barca2.png"
        ]
    },
    {
        id: "liverpool-tracksuit-blue",
        name: "Liverpool Training Tracksuit",
        club: "Liverpool FC",
        season: "2025/26",
        price: 119.99,
        originalPrice: 139.99,
        category: "tracksuits",
        badge: "Sale",
        description: "Liverpool FC training tracksuit in royal blue with modern performance features. Complete with jacket and pants. Train with the pride of West London.",
        features: [
            "Complete Training Set",
            "Moisture Management",
            "Ergonomic Construction",
            "Zip-Away Pockets",
            "Official Liverpool FC"
        ],
        images: [
            "./images/track/liverpool/liverpool1.png",
            "./images/track/liverpool/liverpool2.png",
            "./images/track/liverpool/liverpool1.png",
            "./images/track/liverpool/liverpool2.png"
        ]
    },
    {
        id: "juve-tracksuit-sky",
        name: "Juventus Training Tracksuit",
        club: "Juventus FC",
        season: "2025/26",
        price: 127.99,
        originalPrice: null,
        category: "tracksuits",
        badge: "New",
        description: "Juventus FC tracksuit in signature sky blue. Championship quality with modern design. The official training wear of Serie A champions.",
        features: [
            "Championship Collection",
            "Premium Performance Build",
            "Signature Sky Blue",
            "Full Zip with Stand Collar",
            "Official Juventus FC Product"
        ],
        images: [
            "./images/track/juve/juve1.png",
            "./images/track/juve/juve2.png",
            "./images/track/juve/juve1.png",
            "./images/track/juve/juve2.png"
        ]
    }
];

// Helper function to get product by ID
function getProductById(productId) {
    return productsDatabase.find(product => product.id === productId);
}

// Helper function to get products by category
function getProductsByCategory(category) {
    return productsDatabase.filter(product => product.category === category);
}

// Helper function to get all categories
function getAllCategories() {
    return [...new Set(productsDatabase.map(product => product.category))];
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { productsDatabase, getProductById, getProductsByCategory, getAllCategories };
}
