// Product Database
const products = {
    skincare: {
        cleansers: {
            dry: [
                { name: "CeraVe Hydrating Cleanser", price: "$15", keyIngredients: "Ceramides, Hyaluronic Acid", bestFor: "Gentle hydration" },
                { name: "La Roche-Posay Toleriane Cleanser", price: "$18", keyIngredients: "Prebiotic Thermal Water", bestFor: "Sensitive skin" }
            ],
            oily: [
                { name: "CeraVe Foaming Cleanser", price: "$15", keyIngredients: "Ceramides, Niacinamide", bestFor: "Oil control" },
                { name: "Paula's Choice Clear Pore Normalizing Cleanser", price: "$20", keyIngredients: "2% Salicylic Acid", bestFor: "Acne-prone" }
            ],
            combination: [
                { name: "Neutrogena Hydro Boost Cleanser", price: "$12", keyIngredients: "Hyaluronic Acid", bestFor: "Balanced cleansing" },
                { name: "La Roche-Posay Effaclar Gel", price: "$22", keyIngredients: "Thermal Spring Water", bestFor: "T-zone control" }
            ],
            normal: [
                { name: "Cetaphil Gentle Skin Cleanser", price: "$13", keyIngredients: "Glycerin", bestFor: "Daily use" },
                { name: "Burt's Bees Sensitive Cleanser", price: "$10", keyIngredients: "Rice Extract", bestFor: "Natural option" }
            ],
            sensitive: [
                { name: "Vanicream Gentle Cleanser", price: "$10", keyIngredients: "Free of irritants", bestFor: "Ultra-sensitive" },
                { name: "Aveeno Ultra-Calming Cleanser", price: "$11", keyIngredients: "Feverfew", bestFor: "Calming" }
            ]
        },
        moisturizers: {
            dry: [
                { name: "CeraVe Moisturizing Cream", price: "$20", keyIngredients: "Ceramides, Hyaluronic Acid", bestFor: "Intense hydration" },
                { name: "Drunk Elephant Lala Retro", price: "$60", keyIngredients: "Ceramides, Plant Oils", bestFor: "Rich barrier repair" }
            ],
            oily: [
                { name: "Neutrogena Hydro Boost Gel", price: "$22", keyIngredients: "Hyaluronic Acid", bestFor: "Lightweight hydration" },
                { name: "La Roche-Posay Effaclar H", price: "$25", keyIngredients: "Niacinamide", bestFor: "Mattifying" }
            ]
        }
    },
    haircare: {
        shampoos: {
            straight: [
                { name: "OGX Renewing Argan Oil Shampoo", price: "$8", keyIngredients: "Argan Oil", bestFor: "Smoothness" },
                { name: "Living Proof Full Shampoo", price: "$30", keyIngredients: "PBAE Technology", bestFor: "Volume" }
            ],
            wavy: [
                { name: "Shea Moisture Coconut & Hibiscus", price: "$12", keyIngredients: "Shea Butter", bestFor: "Define waves" },
                { name: "Bumble and Bumble Surf Shampoo", price: "$32", keyIngredients: "Sea Minerals", bestFor: "Beach waves" }
            ],
            curly: [
                { name: "DevaCurl Low-Poo", price: "$28", keyIngredients: "Gentle cleansers", bestFor: "Curl definition" },
                { name: "Ouai Curl Shampoo", price: "$28", keyIngredients: "Hydrolyzed Keratin", bestFor: "Frizz control" }
            ],
            coily: [
                { name: "Mielle Organics Pomegranate Shampoo", price: "$10