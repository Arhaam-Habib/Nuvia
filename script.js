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
            ],
            combination: [
                { name: "Clinique Dramatically Different Moisturizer", price: "$30", keyIngredients: "Hyaluronic Acid", bestFor: "Balanced hydration" },
                { name: "The Ordinary Natural Moisturizing Factors", price: "$8", keyIngredients: "Amino Acids", bestFor: "Budget-friendly" }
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
                { name: "Mielle Organics Pomegranate Shampoo", price: "$10", keyIngredients: "Pomegranate, Biotin", bestFor: "Moisture retention" },
                { name: "Pattern Hydration Shampoo", price: "$25", keyIngredients: "Aloe Vera", bestFor: "Coil definition" }
            ]
        },
        conditioners: {
            straight: [
                { name: "Moroccanoil Smoothing Conditioner", price: "$26", keyIngredients: "Argan Oil", bestFor: "Silky smooth" },
                { name: "Kérastase Discipline Conditioner", price: "$40", keyIngredients: "Morpho-Keratine", bestFor: "Anti-frizz" }
            ],
            wavy: [
                { name: "Not Your Mother's Beach Babe Conditioner", price: "$7", keyIngredients: "Coconut Oil", bestFor: "Wavy texture" },
                { name: "Aussie Miracle Waves Conditioner", price: "$6", keyIngredients: "Macadamia Oil", bestFor: "Affordable waves" }
            ]
        }
    }
};

// Quiz State
let currentStep = 1;
const totalSteps = 4;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    updateNavigation();
});

// Navigation Functions
function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        showStep();
    }
}

function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep();
    }
}

function showStep() {
    // Hide all questions
    document.querySelectorAll('.question').forEach(q => {
        q.classList.remove('active');
    });
    
    // Show current question
    document.querySelector(`[data-step="${currentStep}"]`).classList.add('active');
    
    updateProgress();
    updateNavigation();
}

function updateProgress() {
    const progress = document.getElementById('progress');
    const progressPercent = (currentStep / totalSteps) * 100;
    progress.style.width = progressPercent + '%';
}

function updateNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.querySelector('.next');
    const submitBtn = document.querySelector('.submit');
    
    prevBtn.disabled = currentStep === 1;
    
    if (currentStep === totalSteps) {
        nextBtn.style.display = 'none';
        submitBtn.classList.remove('hidden');
    } else {
        nextBtn.style.display = 'flex';
        submitBtn.classList.add('hidden');
    }
}

function showResults(event) {
    event.preventDefault();
    
    // Hide quiz, show results
    document.querySelectorAll('.question').forEach(q => q.classList.remove('active'));
    document.getElementById('results').classList.remove('hidden');
    
    // Get user inputs
    const formData = new FormData(document.getElementById('recommendationForm'));
    const skinType = document.querySelector('input[name="skinType"]:checked')?.value;
    const hairType = document.querySelector('input[name="hairType"]:checked')?.value;
    
    // Generate recommendations
    const skinRecs = generateSkinRecommendations(skinType);
    const hairRecs = generateHairRecommendations(hairType);
    
    displayResults(skinRecs, hairRecs);
}

function generateSkinRecommendations(skinType) {
    if (!skinType || !products.skincare.cleansers[skinType]) {
        return { cleansers: [], moisturizers: [] };
    }
    
    return {
        cleansers: products.skincare.cleansers[skinType],
        moisturizers: products.skincare.moisturizers[skinType] || []
    };
}

function generateHairRecommendations(hairType) {
    if (!hairType || !products.haircare.shampoos[hairType]) {
        return { shampoos: [], conditioners: [] };
    }
    
    return {
        shampoos: products.haircare.shampoos[hairType],
        conditioners: products.haircare.conditioners[hairType] || []
    };
}

function displayResults(skinRecs, hairRecs) {
    const skinContainer = document.getElementById('skinRecommendations');
    const hairContainer = document.getElementById('hairRecommendations');
    
    skinContainer.innerHTML = `
        <div class="recommendation-section">
            <h3><i class="fas fa-face-smile"></i> Skin Care Recommendations</h3>
            <h4>Cleansers</h4>
            ${skinRecs.cleansers.map(product => createProductCard(product, 'skincare')).join('')}
            <h4>Moisturizers</h4>
            ${skinRecs.moisturizers.map(product => createProductCard(product, 'skincare')).join('')}
        </div>
    `;
    
    hairContainer.innerHTML = `
        <div class="recommendation-section">
            <h3><i class="fas fa-hand-holding-heart"></i> Hair Care Recommendations</h3>
            <h4>Shampoos</h4>
            ${hairRecs.shampoos.map(product => createProductCard(product, 'haircare')).join('')}
            <h4>Conditioners</h4>
            ${hairRecs.conditioners.map(product => createProductCard(product, 'haircare')).join('')}
        </div>
    `;
}

function createProductCard(product, category) {
    return `
        <div class="product-card">
            <h4>${product.name}</h4>
            <p><strong>Key Ingredients:</strong> ${product.keyIngredients}</p>
            <p><strong>Best For:</strong> ${product.bestFor}</p>
            <div class="price">${product.price}</div>
        </div>
    `;
}

function restartQuiz() {
    currentStep = 1;
    document.getElementById('recommendationForm').reset();
    document.getElementById('results').classList.add('hidden');
    showStep();
}

// Form validation for step progression (optional enhancement)
document.querySelector('.next').addEventListener('click', function(e) {
    const currentQuestion = document.querySelector('.question.active');
    const inputs = currentQuestion.querySelectorAll('input[type="radio"], input[type="checkbox"]');
    let hasSelection = false;
    
    inputs.forEach(input => {
        if (input.checked) hasSelection = true;
    });
    
    if (currentStep === 1 && !document.querySelector('input[name="skinType"]:checked')) {
        alert('Please select your skin type!');
        e.preventDefault();
        return false;
    }
    
    if (currentStep === 3 && !document.querySelector('input[name="hairType"]:checked')) {
        alert('Please select your hair type!');
        e.preventDefault();
        return false;
    }
});