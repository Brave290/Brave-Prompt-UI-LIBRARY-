var products = [
    // DOGS
    { id: 1, name: "Durable Dog Chew", price: 12.99, category: "dogs", image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=200&fit=crop", description: "Long-lasting chew toy for strong jaws." },
    { id: 2, name: "Dog Food Bowl", price: 14.99, category: "dogs", image: "https://images.unsplash.com/photo-1589924691995-0549e5e1c384?w=300&h=200&fit=crop", description: "Non-slip stainless steel bowl." },
    { id: 3, name: "Premium Dog Food (5lb)", price: 29.99, category: "dogs", image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=300&h=200&fit=crop", description: "Grain-free kibble with real chicken." },
    { id: 4, name: "Dog Leash Set", price: 18.99, category: "dogs", image: "https://images.unsplash.com/photo-1601758125946-6ec2ef03509c?w=300&h=200&fit=crop", description: "6ft nylon leash with padded handle." },

    // CATS
    { id: 5, name: "Cozy Cat Bed", price: 24.99, category: "cats", image: "https://placekitten.com/300/200", description: "Soft plush bed for cats who love to nap." },
    { id: 6, name: "Cat Scratching Post", price: 19.99, category: "cats", image: "https://placekitten.com/301/200", description: "Protect your furniture while your cat scratches." },
    { id: 7, name: "Gourmet Cat Food", price: 22.99, category: "cats", image: "https://images.unsplash.com/photo-1604881988758-f76bb39bf1c5?w=300&h=200&fit=crop", description: "Wet food variety pack, grain-free." },
    { id: 8, name: "Catnip Toy Set", price: 7.99, category: "cats", image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=300&h=200&fit=crop", description: "Organic catnip-filled mice toys (3 pack)." },

    // BIRDS
    { id: 9, name: "Bird Swing Toy", price: 8.99, category: "birds", image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=300&h=200&fit=crop", description: "Colorful swing to keep your bird active." },
    { id: 10, name: "Parrot Perch", price: 11.99, category: "birds", image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=300&h=200&fit=crop", description: "Natural wood perch for medium parrots." },
    { id: 11, name: "Bird Seed Mix (2lb)", price: 13.50, category: "birds", image: "https://images.unsplash.com/photo-1520681279159-7a4b3fb3a0c5?w=300&h=200&fit=crop", description: "Premium mix with sunflower seeds & millet." },

    // FISH
    { id: 12, name: "Fish Tank Decor", price: 15.49, category: "fish", image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=300&h=200&fit=crop", description: "Artificial coral – safe for all fish." },
    { id: 13, name: "Fish Flakes 100g", price: 6.99, category: "fish", image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=300&h=200&fit=crop", description: "Tropical fish flakes with added vitamins." },
    { id: 14, name: "Aquarium Filter", price: 34.99, category: "fish", image: "https://images.unsplash.com/photo-1544556864-5c44bb7ca26c?w=300&h=200&fit=crop", description: "Quiet internal filter for tanks up to 20 gallons." },

    // SMALL PETS
    { id: 15, name: "Hamster Running Wheel", price: 9.99, category: "small-pets", image: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=300&h=200&fit=crop", description: "Silent exercise wheel for small pets." },
    { id: 16, name: "Guinea Pig Food", price: 16.99, category: "small-pets", image: "https://images.unsplash.com/photo-1541367777708-7905fe3296c0?w=300&h=200&fit=crop", description: "Timothy hay-based pellets, 5lb bag." },
    { id: 17, name: "Small Pet Hideout", price: 13.49, category: "small-pets", image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=300&h=200&fit=crop", description: "Wooden house for rabbits/guinea pigs." },

    // REPTILES
    { id: 18, name: "Heat Lamp Bulb", price: 11.99, category: "reptiles", image: "https://images.unsplash.com/photo-1599059813005-2f629c05efd6?w=300&h=200&fit=crop", description: "50W basking bulb for terrariums." },
    { id: 19, name: "Reptile Hide Cave", price: 19.99, category: "reptiles", image: "https://images.unsplash.com/photo-1584646098378-04208b0b58ab?w=300&h=200&fit=crop", description: "Natural-looking rock cave for snakes/lizards." },
    { id: 20, name: "Cricket Food (6oz)", price: 5.99, category: "reptiles", image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=300&h=200&fit=crop", description: "Live feeder crickets, gut-loaded." },

    // FARM ANIMALS (NEW)
    { id: 21, name: "Chicken Layer Feed (10lb)", price: 18.99, category: "farm-animals", image: "https://images.unsplash.com/photo-1583337426008-6f70d3c9c1b4?w=300&h=200&fit=crop", description: "Complete nutrition for laying hens." },
    { id: 22, name: "Goat Feed Pellet (5lb)", price: 21.99, category: "farm-animals", image: "https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=300&h=200&fit=crop", description: "Balanced pellet for goats of all ages." },
    { id: 23, name: "Poultry Waterer", price: 25.49, category: "farm-animals", image: "https://images.unsplash.com/photo-1601058272524-0611a52a2bb6?w=300&h=200&fit=crop", description: "Automatic water dispenser for chickens." },
    { id: 24, name: "Hay Bale Small", price: 12.99, category: "farm-animals", image: "https://images.unsplash.com/photo-1582562124811-c0904054b4e6?w=300&h=200&fit=crop", description: "Mini hay bale for rabbits & goats." }
];