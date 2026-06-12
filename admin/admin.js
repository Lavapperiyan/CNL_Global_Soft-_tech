// Supabase Configuration
const supabaseUrl = 'https://caiambiptiuuxtdyacmx.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNhaWFtYmlwdGl1dXh0ZHlhY214Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2NjAwMzYsImV4cCI6MjA5MTIzNjAzNn0.V60E1xXqvICAFS8RKP_2DFLWm2SVcZ9WcxmdE1QTDS4';
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

// DOM Elements - Services
const servicesBody = document.getElementById('servicesBody');
const loadingOverlay = document.getElementById('loadingOverlay');
const serviceModal = document.getElementById('serviceModal');
const serviceForm = document.getElementById('serviceForm');
const countTotal = document.getElementById('countTotal');
const countFeatured = document.getElementById('countFeatured');
const searchInput = document.getElementById('searchInput');

// DOM Elements - Offers
const offersBody = document.getElementById('offersBody');
const offerModal = document.getElementById('offerModal');
const offerForm = document.getElementById('offerForm');
const countTotalOffers = document.getElementById('countTotalOffers');
const countActiveOffers = document.getElementById('countActiveOffers');
const searchOfferInput = document.getElementById('searchOfferInput');

// DOM Elements - Portfolio
const portfolioBody = document.getElementById('portfolioBody');
const portfolioModal = document.getElementById('portfolioModal');
const portfolioForm = document.getElementById('portfolioForm');
const countTotalProjects = document.getElementById('countTotalProjects');
const countFeaturedProjects = document.getElementById('countFeaturedProjects');
const searchPortfolioInput = document.getElementById('searchPortfolioInput');
const navPortfolio = document.getElementById('navPortfolio');
const portfolioStats = document.getElementById('portfolioStats');
const portfolioTableCard = document.getElementById('portfolioTableCard');

// Sections
const servicesTableCard = document.getElementById('servicesTableCard');
const offersTableCard = document.getElementById('offersTableCard');
const aboutCard = document.getElementById('aboutCard');

const servicesStats = document.getElementById('servicesStats');
const offersStats = document.getElementById('offersStats');

const reviewsBody = document.getElementById('reviewsBody');
const reviewModal = document.getElementById('reviewModal');
const reviewForm = document.getElementById('reviewForm');
const countTotalReviews = document.getElementById('countTotalReviews');
const avgRating = document.getElementById('avgRating');
const searchReviewInput = document.getElementById('searchReviewInput');
const navReviews = document.getElementById('navReviews');
const reviewsStats = document.getElementById('reviewsStats');
const reviewsTableCard = document.getElementById('reviewsTableCard');

const faqBody = document.getElementById('faqBody');
const faqModal = document.getElementById('faqModal');
const faqForm = document.getElementById('faqForm');
const countTotalFAQs = document.getElementById('countTotalFAQs');
const searchFAQInput = document.getElementById('searchFAQInput');
const navFAQ = document.getElementById('navFAQ');
const faqStats = document.getElementById('faqStats');
const faqTableCard = document.getElementById('faqTableCard');

const navServices = document.getElementById('navServices');
const navOffers = document.getElementById('navOffers');
const navAbout = document.getElementById('navAbout');
const navHome = document.getElementById('navHome');
const navAnalytics = document.getElementById('navAnalytics');
const navContact = document.getElementById('navContact');
const navCustomers = document.getElementById('navCustomers');

const openModalBtn = document.getElementById('openModalBtn'); // Top right button
const headerTitle = document.querySelector('.header h1');
const headerDesc = document.querySelector('.header p');

const aboutForm = document.getElementById('aboutForm');
const homeForm = document.getElementById('homeForm');
const contactInfoForm = document.getElementById('contactInfoForm');

// Contact Elements
const contactPhonePrimary = document.getElementById('contact_phone_primary');
const contactPhoneSecondary = document.getElementById('contact_phone_secondary');
const contactEmail = document.getElementById('contact_email');
const contactLocation = document.getElementById('contact_location');
const contactFacebook = document.getElementById('contact_facebook');
const contactInstagram = document.getElementById('contact_instagram');
const contactWhatsapp = document.getElementById('contact_whatsapp');
const contactInfoCard = document.getElementById('contactInfoCard');

// Social Links Elements
const socialLinksBody = document.getElementById('socialLinksBody');
const socialModal = document.getElementById('socialModal');
const socialForm = document.getElementById('socialForm');
const socialModalTitle = document.getElementById('socialModalTitle');
const saveSocialBtn = document.getElementById('saveSocialBtn');

// Customer Elements
const customersCard = document.getElementById('customersCard');
const customersBody = document.getElementById('customersBody');
const customersStats = document.getElementById('customersStats');
const totalCustomers = document.getElementById('totalCustomers');
const activeCustomers = document.getElementById('activeCustomers');
const customerSearch = document.getElementById('customerSearch');
const promotionModal = document.getElementById('promotionModal');

let allCustomers = [];
let allSocialLinks = [];

// Analytics Elements
const analyticsStats = document.getElementById('analyticsStats');
const analyticsCard = document.getElementById('analyticsCard');
const totalPageViews = document.getElementById('totalPageViews');
const lastVisitTime = document.getElementById('lastVisitTime');

// Home Page Elements
const homeHeroBadge = document.getElementById('home_hero_badge');
const homeHeroTitle = document.getElementById('home_hero_title');
const homeHeroDesc = document.getElementById('home_hero_desc');
const homeHeroSubtext = document.getElementById('home_hero_subtext');
const homeStat1Num = document.getElementById('home_stat1_num');
const homeStat1Label = document.getElementById('home_stat1_label');
const homeStat2Num = document.getElementById('home_stat2_num');
const homeStat2Label = document.getElementById('home_stat2_label');
const homeStat3Num = document.getElementById('home_stat3_num');
const homeStat3Label = document.getElementById('home_stat3_label');
const homeCard = document.getElementById('homeCard');

let allServices = [];
let allOffers = [];
let allProjects = [];
let allReviews = [];
let allFAQs = [];
let currentSection = 'services'; // 'services', 'offers', 'about'

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    await checkAuth();
    await loadServices();
    await loadOffers();
    await loadAbout();
    await loadHome();
    await loadAnalytics();
    await loadContact();
    await loadSocialLinks();
    await loadCustomers();
    await loadPortfolio();
    await loadReviews();
    await loadFAQs();
});

// Authentication Guard
async function checkAuth() {
    try {
        const { data: { session } } = await _supabase.auth.getSession();
        if (!session) {
            window.location.href = 'login.html';
            return;
        }

        const userEmail = session.user.email;
        let isAdmin = false;

        if (userEmail) {
            // 1. Primary check: Authorized domain or specific default admin email
            const isMatch = userEmail.toLowerCase() === 'admin@cnlsoft.tech' || 
                            userEmail.toLowerCase() === 'cnlglobalsofttech@gmail.com' || 
                            userEmail.toLowerCase().endsWith('@cnlsoft.tech');
            if (isMatch) {
                isAdmin = true;
            } else {
                // 2. Secondary check: Query 'admin_users' table if it exists in Supabase
                try {
                    const { data, error } = await _supabase
                        .from('admin_users')
                        .select('email')
                        .eq('email', userEmail)
                        .maybeSingle();
                    
                    if (!error && data) {
                        isAdmin = true;
                    }
                } catch (e) {
                    // Table doesn't exist or query failed, ignore
                }
            }
        }

        if (!isAdmin) {
            console.warn('Unauthorized access attempt by:', userEmail);
            await _supabase.auth.signOut();
            window.location.href = 'login.html?error=unauthorized';
            return;
        }

        loadingOverlay.style.display = 'none';
    } catch (err) {
        console.error('Auth check failed:', err);
        window.location.href = 'login.html';
    }
}

// Fetch and Render Services
async function loadServices() {
    try {
        const { data, error } = await _supabase
            .from('services')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        allServices = data;
        renderServices(data);
        updateStats(data);
    } catch (error) {
        console.error('Error loading services:', error.message);
        alert('Failed to load services. Check console.');
    }
}

function renderServices(services) {
    servicesBody.innerHTML = '';
    services.forEach(service => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="service-info">
                    <div class="icon-box"><i class="fas ${service.icon}"></i></div>
                    <div style="font-weight: 600;">${service.title}</div>
                </div>
            </td>
            <td><code style="color: var(--text-dim)">${service.icon}</code></td>
            <td id="price-${service.id}">${getPriceSummary(service.pricing)}</td>
            <td>
                <span class="badge ${service.is_featured ? 'badge-success' : 'badge-warn'}">
                    ${service.is_featured ? 'Featured' : 'Standard'}
                </span>
            </td>
            <td>
                <div class="actions">
                    <button class="btn-icon" onclick="editService('${service.id}')" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon btn-delete" onclick="deleteService('${service.id}')" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        `;
        servicesBody.appendChild(tr);
    });
}

function getPriceSummary(pricing) {
    if (!pricing || !Array.isArray(pricing) || pricing.length === 0) return 'N/A';
    return pricing[0].value + (pricing.length > 1 ? '+' : '');
}

function updateStats(services) {
    countTotal.innerText = services.length;
    countFeatured.innerText = services.filter(s => s.is_featured).length;
}

// Fetch and Render Offers
async function loadOffers() {
    try {
        const { data, error } = await _supabase
            .from('offers')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        allOffers = data;
        renderOffers(data);
        updateOfferStats(data);
    } catch (error) {
        console.error('Error loading offers:', error.message);
        // Only alert if they are on the offers tab, or log to console
    }
}

function renderOffers(offers) {
    offersBody.innerHTML = '';
    offers.forEach(offer => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="service-info">
                    <div class="icon-box"><i class="fas ${offer.icon}"></i></div>
                    <div style="font-weight: 600;">${offer.title}</div>
                </div>
            </td>
            <td><code style="color: var(--text-dim)">${offer.icon}</code></td>
            <td><span class="badge" style="background: rgba(0, 156, 166, 0.2); color: var(--primary-cyan);">${offer.tag || '-'}</span></td>
            <td>
                <span class="badge ${offer.is_active ? 'badge-success' : 'badge-warn'}">
                    ${offer.is_active ? 'Active' : 'Hidden'}
                </span>
            </td>
            <td>
                <div class="actions">
                    <button class="btn-icon" onclick="editOffer('${offer.id}')" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon btn-delete" onclick="deleteOffer('${offer.id}')" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        `;
        offersBody.appendChild(tr);
    });
}

function updateOfferStats(offers) {
    countTotalOffers.innerText = offers.length;
    countActiveOffers.innerText = offers.filter(o => o.is_active).length;
}

// Fetch About Us
async function loadAbout() {
    try {
        const { data, error } = await _supabase
            .from('about_content')
            .select('*')
            .eq('id', 1)
            .single();

        if (error) {
            // Table might not exist yet, or row doesn't exist
            console.error('Error loading about content:', error.message);
            return;
        }

        if (data) {
            document.getElementById('about_title').value = data.title || '';
            document.getElementById('about_description').value = data.description || '';
        }
    } catch (err) {
        console.error('Load about catch:', err);
    }
}

// Modal Management
window.openModal = (isEdit = false) => {
    document.getElementById('modalTitle').innerText = isEdit ? 'Edit Service' : 'Create New Service';
    serviceModal.style.display = 'flex';
};

window.closeModal = () => {
    serviceModal.style.display = 'none';
    serviceForm.reset();
    document.getElementById('serviceId').value = '';
};

window.openOfferModal = (isEdit = false) => {
    document.getElementById('offerModalTitle').innerText = isEdit ? 'Edit Offer' : 'Create New Offer';
    offerModal.style.display = 'flex';
};

window.closeOfferModal = () => {
    offerModal.style.display = 'none';
    offerForm.reset();
    document.getElementById('offerId').value = '';
};

document.getElementById('openModalBtn').onclick = () => {
    if (currentSection === 'services') openModal();
    else if (currentSection === 'offers') openOfferModal();
    else if (currentSection === 'portfolio') openPortfolioModal();
    else if (currentSection === 'reviews') openReviewModal();
    else if (currentSection === 'faq') openFAQModal();
};

// Create/Update Logic
serviceForm.onsubmit = async (e) => {
    e.preventDefault();
    const saveBtn = document.getElementById('saveBtn');
    saveBtn.disabled = true;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SAVING...';

    const id = document.getElementById('serviceId').value;
    const title = document.getElementById('title').value;
    const heading = document.getElementById('heading').value;
    const short_desc = document.getElementById('short_desc').value;
    const detailed_desc = document.getElementById('detailed_desc').value;
    const icon = document.getElementById('icon').value;
    const is_featured = document.getElementById('is_featured').value === 'true';
    const inclusions = document.getElementById('inclusions').value.split(',').map(i => i.trim()).filter(i => i);
    
    let pricing = [];
    try {
        const pricingText = document.getElementById('pricing').value.trim();
        pricing = pricingText ? JSON.parse(pricingText) : [];
    } catch (e) {
        alert('Invalid Pricing JSON. Please use format: [{"label": "Standard", "value": "Rs. 1000"}]');
        saveBtn.disabled = false;
        saveBtn.innerText = 'SAVE SERVICE';
        return;
    }

    const special_offer = document.getElementById('special_offer').value;

    const serviceData = {
        title, heading, short_desc, detailed_desc, icon, is_featured, inclusions, pricing, special_offer
    };

    try {
        let result;
        if (id) {
            result = await _supabase.from('services').update(serviceData).eq('id', id);
        } else {
            result = await _supabase.from('services').insert([serviceData]);
        }

        if (result.error) throw result.error;

        await loadServices();
        closeModal();
    } catch (error) {
        alert('Error saving service: ' + error.message);
    } finally {
        saveBtn.disabled = false;
        saveBtn.innerText = 'SAVE SERVICE';
    }
};

offerForm.onsubmit = async (e) => {
    e.preventDefault();
    const saveBtn = document.getElementById('saveOfferBtn');
    saveBtn.disabled = true;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SAVING...';

    const id = document.getElementById('offerId').value;
    const title = document.getElementById('offer_title').value;
    const description = document.getElementById('offer_description').value;
    const icon = document.getElementById('offer_icon').value;
    const tag = document.getElementById('offer_tag').value;
    const features = document.getElementById('offer_features').value.split(',').map(i => i.trim()).filter(i => i);
    const is_active = document.getElementById('offer_is_active').value === 'true';

    const offerData = {
        title, description, icon, tag, features, is_active
    };

    try {
        let result;
        if (id) {
            result = await _supabase.from('offers').update(offerData).eq('id', id);
        } else {
            result = await _supabase.from('offers').insert([offerData]);
        }

        if (result.error) throw result.error;

        await loadOffers();
        closeOfferModal();
    } catch (error) {
        alert('Error saving offer: ' + error.message);
    } finally {
        saveBtn.disabled = false;
        saveBtn.innerText = 'SAVE OFFER';
    }
};

// Edit Logic
window.editService = (id) => {
    const service = allServices.find(s => s.id === id);
    if (!service) return;

    document.getElementById('serviceId').value = service.id;
    document.getElementById('title').value = service.title;
    document.getElementById('heading').value = service.heading || '';
    document.getElementById('short_desc').value = service.short_desc;
    document.getElementById('detailed_desc').value = service.detailed_desc;
    document.getElementById('icon').value = service.icon;
    document.getElementById('is_featured').value = service.is_featured ? 'true' : 'false';
    document.getElementById('inclusions').value = (service.inclusions || []).join(', ');
    document.getElementById('pricing').value = JSON.stringify(service.pricing || []);
    document.getElementById('special_offer').value = service.special_offer || '';

    openModal(true);
};

window.editOffer = (id) => {
    const offer = allOffers.find(o => o.id === id);
    if (!offer) return;

    document.getElementById('offerId').value = offer.id;
    document.getElementById('offer_title').value = offer.title;
    document.getElementById('offer_description').value = offer.description;
    document.getElementById('offer_icon').value = offer.icon;
    document.getElementById('offer_tag').value = offer.tag || '';
    document.getElementById('offer_features').value = (offer.features || []).join(', ');
    document.getElementById('offer_is_active').value = offer.is_active ? 'true' : 'false';

    openOfferModal(true);
};

// Delete Logic
window.deleteService = async (id) => {
    if (!confirm('Are you sure you want to delete this service permanently?')) return;

    try {
        const { error } = await _supabase.from('services').delete().eq('id', id);
        if (error) throw error;
        await loadServices();
    } catch (error) {
        alert('Delete failed: ' + error.message);
    }
};

window.deleteOffer = async (id) => {
    if (!confirm('Are you sure you want to delete this offer permanently?')) return;

    try {
        const { error } = await _supabase.from('offers').delete().eq('id', id);
        if (error) throw error;
        await loadOffers();
    } catch (error) {
        alert('Delete failed: ' + error.message);
    }
};

// Logout
document.getElementById('logoutBtn').onclick = async () => {
    await _supabase.auth.signOut();
    window.location.href = 'login.html';
};

// Search Filter
searchInput.oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allServices.filter(s => 
        s.title.toLowerCase().includes(term) || 
        s.short_desc.toLowerCase().includes(term)
    );
    renderServices(filtered);
};

searchOfferInput.oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allOffers.filter(o => 
        o.title.toLowerCase().includes(term) || 
        o.description.toLowerCase().includes(term)
    );
    renderOffers(filtered);
};

// Save About Us
if (aboutForm) {
    aboutForm.onsubmit = async (e) => {
        e.preventDefault();
        const saveBtn = document.getElementById('saveAboutBtn');
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SAVING...';

        const title = document.getElementById('about_title').value;
        const description = document.getElementById('about_description').value;

        try {
            const { error } = await _supabase
                .from('about_content')
                .upsert([{ id: 1, title, description }]); // Upsert relies on id = 1

            if (error) throw error;
            alert('About Us information updated successfully!');
        } catch (error) {
            alert('Error saving about us. Did you create the table? ' + error.message);
        } finally {
            saveBtn.disabled = false;
            saveBtn.innerText = 'SAVE CHANGES';
        }
    };
}

// Navigation Toggles & Helpers
function hideAllSections() {
    const sections = [
        { stats: servicesStats, card: servicesTableCard },
        { stats: offersStats, card: offersTableCard },
        { stats: portfolioStats, card: portfolioTableCard },
        { stats: analyticsStats, card: analyticsCard },
        { stats: customersStats, card: customersCard },
        { stats: reviewsStats, card: reviewsTableCard },
        { stats: faqStats, card: faqTableCard },
        { stats: null, card: aboutCard },
        { stats: null, card: homeCard },
        { stats: null, card: contactInfoCard }
    ];

    sections.forEach(sec => {
        if (sec.stats) sec.stats.style.display = 'none';
        if (sec.card) sec.card.style.display = 'none';
    });

    document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));
}

navServices.onclick = (e) => {
    e.preventDefault();
    hideAllSections();
    currentSection = 'services';
    navServices.classList.add('active');
    
    if (servicesStats) servicesStats.style.display = 'grid';
    if (servicesTableCard) servicesTableCard.style.display = 'block';
    
    headerTitle.innerText = 'Services Management';
    headerDesc.innerText = 'Control your dynamic service catalog real-time.';
    openModalBtn.style.display = 'inline-flex';
    openModalBtn.innerHTML = '<i class="fas fa-plus"></i> New Service';
};

navOffers.onclick = (e) => {
    e.preventDefault();
    hideAllSections();
    currentSection = 'offers';
    navOffers.classList.add('active');
    
    if (offersStats) offersStats.style.display = 'grid';
    if (offersTableCard) offersTableCard.style.display = 'block';
    
    headerTitle.innerText = 'Offers Management';
    headerDesc.innerText = 'Manage dynamic website banners and special offers.';
    openModalBtn.style.display = 'inline-flex';
    openModalBtn.innerHTML = '<i class="fas fa-plus"></i> New Offer';
};

navAbout.onclick = (e) => {
    e.preventDefault();
    hideAllSections();
    currentSection = 'about';
    navAbout.classList.add('active');
    
    if (aboutCard) aboutCard.style.display = 'block';
    
    headerTitle.innerText = 'About Us Management';
    headerDesc.innerText = 'Update your company profile and information.';
    openModalBtn.style.display = 'none'; // Hide add button for About Us
};

navHome.onclick = (e) => {
    e.preventDefault();
    hideAllSections();
    currentSection = 'home';
    navHome.classList.add('active');
    
    if (reviewsStats) reviewsStats.style.display = 'grid';
    if (faqStats) faqStats.style.display = 'grid';
    
    if (homeCard) homeCard.style.display = 'block';
    if (reviewsTableCard) reviewsTableCard.style.display = 'block';
    if (faqTableCard) faqTableCard.style.display = 'block';
    
    headerTitle.innerText = 'Home Page Management';
    headerDesc.innerText = 'Edit the hero section, statistics, client reviews, and FAQs of your homepage.';
    openModalBtn.style.display = 'none';
};

navAnalytics.onclick = (e) => {
    e.preventDefault();
    hideAllSections();
    currentSection = 'analytics';
    navAnalytics.classList.add('active');
    
    if (analyticsCard) analyticsCard.style.display = 'block';
    if (analyticsStats) analyticsStats.style.display = 'grid';
    
    headerTitle.innerText = 'Website Analytics';
    headerDesc.innerText = 'Monitor your website traffic and visitor engagement.';
    openModalBtn.style.display = 'none';
    
    loadAnalytics();
};

navCustomers.onclick = (e) => {
    e.preventDefault();
    hideAllSections();
    currentSection = 'customers';
    navCustomers.classList.add('active');
    
    if (customersCard) customersCard.style.display = 'block';
    if (customersStats) customersStats.style.display = 'grid';
    
    headerTitle.innerText = 'Customer Database';
    headerDesc.innerText = 'View users and send promotional offers.';
    openModalBtn.style.display = 'none';
    
    loadCustomers();
};

// Customer Logic
async function loadCustomers() {
    try {
        const { data, error } = await _supabase
            .from('customer_profiles')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        allCustomers = data;
        renderCustomers(data);
        totalCustomers.textContent = data.length;
        
        // Simple active today logic (logged in within 24h)
        const activeToday = data.filter(c => {
            const lastLogin = new Date(c.last_login);
            const now = new Date();
            return (now - lastLogin) < (24 * 60 * 60 * 1000);
        }).length;
        activeCustomers.textContent = activeToday;

    } catch (error) {
        console.error('Error loading customers:', error.message);
    }
}

function renderCustomers(customers) {
    customersBody.innerHTML = '';
    customers.forEach(c => {
        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
        tr.innerHTML = `
            <td style="padding: 12px;">${c.full_name || 'N/A'}</td>
            <td style="padding: 12px; color: var(--primary-cyan);">${c.email}</td>
            <td style="padding: 12px; color: var(--text-dim); font-size: 0.85rem;">${new Date(c.last_login).toLocaleString()}</td>
            <td style="padding: 12px;">
                <button class="btn-icon" onclick="sendToCustomer('${c.email}')"><i class="fas fa-envelope"></i></button>
            </td>
        `;
        customersBody.appendChild(tr);
    });
}

customerSearch.oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allCustomers.filter(c => 
        c.email.toLowerCase().includes(term) || 
        (c.full_name && c.full_name.toLowerCase().includes(term))
    );
    renderCustomers(filtered);
};

document.getElementById('copyEmailsBtn').onclick = () => {
    const emails = allCustomers.map(c => c.email).join(', ');
    navigator.clipboard.writeText(emails);
    alert('All customer emails copied to clipboard!');
};

// Promotion Logic
document.getElementById('sendPromotionBtn').onclick = () => {
    promotionModal.style.display = 'flex';
};

window.closePromotionModal = () => {
    promotionModal.style.display = 'none';
};

window.sendToCustomer = (email) => {
    window.location.href = `mailto:${email}?subject=Exclusive Offer from CNL Global Soft Tech`;
};

document.getElementById('launchPromoBtn').onclick = () => {
    const subject = encodeURIComponent(document.getElementById('promo_subject').value || 'Special Offer');
    const body = encodeURIComponent(document.getElementById('promo_body').value || '');
    const bcc = allCustomers.map(c => c.email).join(',');
    
    // Using BCC so customers don't see each other's emails
    window.location.href = `mailto:?bcc=${bcc}&subject=${subject}&body=${body}`;
    closePromotionModal();
};

navContact.onclick = (e) => {
    e.preventDefault();
    hideAllSections();
    currentSection = 'contact';
    navContact.classList.add('active');
    
    if (contactInfoCard) contactInfoCard.style.display = 'block';
    
    headerTitle.innerText = 'Contact Info Management';
    headerDesc.innerText = 'Update your company phone numbers, email and social links.';
    openModalBtn.style.display = 'none';
};

// Contact Info Logic
async function loadContact() {
    try {
        const { data, error } = await _supabase
            .from('contact_settings')
            .select('*')
            .eq('id', 1)
            .single();

        if (error) throw error;

        if (data) {
            contactPhonePrimary.value = data.phone_primary;
            contactPhoneSecondary.value = data.phone_secondary;
            contactEmail.value = data.email;
            contactLocation.value = data.location;
            contactFacebook.value = data.facebook_url;
            contactInstagram.value = data.instagram_url;
            contactWhatsapp.value = data.whatsapp_url;
        }
    } catch (error) {
        console.error('Error loading contact info:', error.message);
    }
}

if (contactInfoForm) {
    contactInfoForm.onsubmit = async (e) => {
        e.preventDefault();
        const saveBtn = document.getElementById('saveContactBtn');
        const originalText = saveBtn.textContent;
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SAVING...';

        const updateData = {
            phone_primary: contactPhonePrimary.value,
            phone_secondary: contactPhoneSecondary.value,
            email: contactEmail.value,
            location: contactLocation.value,
            facebook_url: contactFacebook.value,
            instagram_url: contactInstagram.value,
            whatsapp_url: contactWhatsapp.value,
            updated_at: new Date().toISOString()
        };

        try {
            const { error } = await _supabase
                .from('contact_settings')
                .update(updateData)
                .eq('id', 1);

            if (error) throw error;
            alert('Contact information updated successfully!');
        } catch (error) {
            console.error('Error updating contact info:', error.message);
            alert('Error: ' + error.message);
        } finally {
            saveBtn.disabled = false;
            saveBtn.innerText = 'SAVE CONTACT INFO';
        }
    };
}

// Social Links Logic
function getSocialIconClass(platformName, iconClass) {
    if (iconClass && iconClass.trim().startsWith('fa')) {
        return iconClass.trim();
    }
    const lowerPlatform = (platformName || '').toLowerCase();
    if (lowerPlatform.includes('linkedin')) return 'fab fa-linkedin';
    if (lowerPlatform.includes('facebook') || lowerPlatform === 'fb') return 'fab fa-facebook-f';
    if (lowerPlatform.includes('instagram') || lowerPlatform === 'ig') return 'fab fa-instagram';
    if (lowerPlatform.includes('whatsapp') || lowerPlatform === 'wa') return 'fab fa-whatsapp';
    if (lowerPlatform.includes('twitter') || lowerPlatform.includes('x.com')) return 'fab fa-x-twitter';
    if (lowerPlatform.includes('youtube')) return 'fab fa-youtube';
    if (lowerPlatform.includes('github')) return 'fab fa-github';
    if (lowerPlatform.includes('pinterest')) return 'fab fa-pinterest';
    return 'fas fa-link';
}

async function loadSocialLinks() {
    try {
        const { data, error } = await _supabase
            .from('social_links')
            .select('*')
            .order('platform_name');

        if (error) throw error;
        allSocialLinks = data;
        renderSocialLinks(data);
    } catch (error) {
        console.error('Error loading social links:', error.message);
    }
}

function renderSocialLinks(links) {
    socialLinksBody.innerHTML = '';
    links.forEach(link => {
        const resolvedIcon = getSocialIconClass(link.platform_name, link.icon_class);
        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
        tr.innerHTML = `
            <td style="padding: 12px;">${link.platform_name}</td>
            <td style="padding: 12px;"><i class="${resolvedIcon}" style="font-size: 1.15rem; color: var(--primary-cyan);"></i></td>
            <td style="padding: 12px;">
                <div style="display: flex; gap: 10px;">
                    <button class="btn-icon" onclick="editSocial(${link.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon" onclick="deleteSocial(${link.id})" style="color: var(--accent-red)"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        `;
        socialLinksBody.appendChild(tr);
    });
}

window.openSocialModal = () => {
    socialForm.reset();
    document.getElementById('social_id').value = '';
    socialModalTitle.textContent = 'Add Social Media';
    socialModal.style.display = 'flex';
};

window.closeSocialModal = () => {
    socialModal.style.display = 'none';
};

window.editSocial = (id) => {
    const link = allSocialLinks.find(l => l.id === id);
    if (!link) return;
    document.getElementById('social_id').value = link.id;
    document.getElementById('social_platform').value = link.platform_name;
    document.getElementById('social_icon').value = link.icon_class;
    document.getElementById('social_url').value = link.url;
    socialModalTitle.textContent = 'Edit Social Media';
    socialModal.style.display = 'flex';
};

// Autocomplete Icon in Real-time based on Platform Name input
document.addEventListener('DOMContentLoaded', () => {
    const platformInput = document.getElementById('social_platform');
    const iconInput = document.getElementById('social_icon');
    if (platformInput && iconInput) {
        platformInput.addEventListener('input', () => {
            const platform = platformInput.value;
            const resolved = getSocialIconClass(platform, '');
            if (resolved !== 'fas fa-link') {
                iconInput.value = resolved;
            }
        });
    }
});

socialForm.onsubmit = async (e) => {
    e.preventDefault();
    saveSocialBtn.disabled = true;
    saveSocialBtn.textContent = 'SAVING...';

    const id = document.getElementById('social_id').value;
    const platform_name = document.getElementById('social_platform').value;
    let icon_class = document.getElementById('social_icon').value;
    
    // Auto-resolve empty or non-FontAwesome icon values
    if (!icon_class || !icon_class.trim().startsWith('fa')) {
        icon_class = getSocialIconClass(platform_name, icon_class);
    }

    const url = document.getElementById('social_url').value;

    try {
        if (id) {
            await _supabase.from('social_links').update({ platform_name, icon_class, url }).eq('id', id);
        } else {
            await _supabase.from('social_links').insert([{ platform_name, icon_class, url }]);
        }
        await loadSocialLinks();
        closeSocialModal();
    } catch (error) {
        alert('Error: ' + error.message);
    } finally {
        saveSocialBtn.disabled = false;
        saveSocialBtn.textContent = 'SAVE LINK';
    }
};

window.deleteSocial = async (id) => {
    if (!confirm('Are you sure you want to delete this link?')) return;
    try {
        await _supabase.from('social_links').delete().eq('id', id);
        await loadSocialLinks();
    } catch (error) {
        alert('Error: ' + error.message);
    }
};

// Analytics Content Logic
async function loadAnalytics() {
    try {
        const { data, error } = await _supabase
            .from('site_analytics')
            .select('*')
            .eq('id', 'main_site')
            .single();

        if (error) throw error;

        if (data) {
            totalPageViews.textContent = data.views_count.toLocaleString();
            lastVisitTime.textContent = new Date(data.last_visit).toLocaleString();
        }
    } catch (error) {
        console.error('Error loading analytics:', error.message);
    }
}

// Home Content Logic
async function loadHome() {
    try {
        const { data, error } = await _supabase
            .from('home_content')
            .select('*')
            .eq('id', 1)
            .single();

        if (error) throw error;

        if (data) {
            homeHeroBadge.value = data.hero_badge;
            homeHeroTitle.value = data.hero_title;
            homeHeroDesc.value = data.hero_desc;
            homeHeroSubtext.value = data.hero_subtext;
            homeStat1Num.value = data.stat1_num;
            homeStat1Label.value = data.stat1_label;
            homeStat2Num.value = data.stat2_num;
            homeStat2Label.value = data.stat2_label;
            homeStat3Num.value = data.stat3_num;
            homeStat3Label.value = data.stat3_label;
        }
    } catch (error) {
        console.error('Error loading home content:', error.message);
    }
}

if (homeForm) {
    homeForm.onsubmit = async (e) => {
        e.preventDefault();
        const saveBtn = document.getElementById('saveHomeBtn');
        const originalText = saveBtn.textContent;
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SAVING...';

        const updateData = {
            hero_badge: homeHeroBadge.value,
            hero_title: homeHeroTitle.value,
            hero_desc: homeHeroDesc.value,
            hero_subtext: homeHeroSubtext.value,
            stat1_num: homeStat1Num.value,
            stat1_label: homeStat1Label.value,
            stat2_num: homeStat2Num.value,
            stat2_label: homeStat2Label.value,
            stat3_num: homeStat3Num.value,
            stat3_label: homeStat3Label.value,
            updated_at: new Date().toISOString()
        };

        try {
            const { error } = await _supabase
                .from('home_content')
                .update(updateData)
                .eq('id', 1);

            if (error) throw error;
            alert('Home page content updated successfully!');
        } catch (error) {
            console.error('Error updating home content:', error.message);
            alert('Error: ' + error.message);
        } finally {
            saveBtn.disabled = false;
            saveBtn.innerText = 'SAVE HOME CONTENT';
        }
    };
}

// ========================================
// Portfolio Management Logic
// ========================================

const defaultProjects = [
    {
        id: "p1",
        title: "LankaCare ERP System",
        category: "Web Development",
        short_desc: "Enterprise cloud resource planning system with multi-outlet real-time stock sync and analytics.",
        detailed_desc: "A fully integrated SaaS ERP system optimized for retail chains. It features real-time inventory adjustments, invoice generations, customer profile logs, and dynamic supply chain reporting. Currently active across 12 main branches with a sub-second syncing latency.",
        image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        technologies: "React, Node.js, Express, PostgreSQL, Redis",
        demo_url: "https://demo.lankacare.cnlglobal.tech",
        is_featured: true
    },
    {
        id: "p2",
        title: "GoFetch Mobile Delivery",
        category: "Mobile App Development",
        short_desc: "Real-time logistics tracking and dispatch system with offline buffering and map overlays.",
        detailed_desc: "Bespoke mobile dispatch application built for major cargo fleets. Featuring persistent offline caching, live geo-location coordinates, optimized navigation paths via Google Maps API, and instant push alerts. Handled 50k+ successful shipments in its first month.",
        image_url: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80",
        technologies: "Flutter, Dart, Firebase, Google Maps API",
        demo_url: "https://apps.apple.com/app/gofetch",
        is_featured: true
    },
    {
        id: "p3",
        title: "Apex Digital Banking",
        category: "UI/UX Design",
        short_desc: "Military-grade cloud containerized UX revamp for active online digital transactions.",
        detailed_desc: "Complete design transformation for a commercial mobile banking interface. Leveraged rigorous usability testing and high-fidelity wireframing to produce a clean, accessible layout compliant with absolute WCAG compliance, boosting customer satisfaction by 45%.",
        image_url: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80",
        technologies: "Figma, Adobe Creative Suite, React, CSS Grid",
        demo_url: "https://figma.com/file/apex-banking",
        is_featured: true
    },
    {
        id: "p4",
        title: "Aura Smart Retail POS",
        category: "POS Systems",
        short_desc: "Offline-first Point-of-Sale desktop application featuring instant background invoice syncing.",
        detailed_desc: "Next-gen POS software for local supermarkets. Built on electron technology, it operates completely offline during network downtime, buffering records locally, and auto-uploads batches to the centralized database once a connection is re-established.",
        image_url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
        technologies: "Electron, React, Node.js, SQLite, Supabase",
        demo_url: "https://demo.aurapos.tech",
        is_featured: true
    },
    {
        id: "p5",
        title: "CloudGuard Orchestrator",
        category: "Cloud Solutions",
        short_desc: "Fully automated, self-healing, multi-cloud Kubernetes node auto-scaling system.",
        detailed_desc: "Advanced infrastructure orchestration pipeline that monitors server clusters in real-time. Automatically scales compute instances based on CPU threshold loads, isolates security threats via automated firewalls, and maintains a strict 99.99% system uptime.",
        image_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        technologies: "Kubernetes, Docker, Terraform, AWS, Prometheus",
        demo_url: "",
        is_featured: false
    },
    {
        id: "p6",
        title: "Quantum Growth Campaign",
        category: "Digital Marketing",
        short_desc: "Data-driven ROI optimization campaign increasing corporate organic leads by 140%.",
        detailed_desc: "Comprehensive growth strategy combining technical SEO optimization, structured Google Ad campaigns, and advanced funnel tracking. Established ranking for 120+ high-traffic keywords and halved the client acquisition cost for a leading logistics partner.",
        image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        technologies: "Google Analytics, SEMrush, Meta Ads Manager, Webflow",
        demo_url: "",
        is_featured: false
    },
    {
        id: "p7",
        title: "E-Commerce Titan Gateway",
        category: "Branding",
        short_desc: "High-performance Sri Lankan localized checkout gateway and brand strategy for wholesale retailers.",
        detailed_desc: "Bespoke design, naming, and deployment of a secure e-commerce architecture for bulk merchants. Optimized payment flows for local debit channels, increasing mobile-first checkouts by 60% and solidifying the client's corporate branding.",
        image_url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
        technologies: "Shopify API, Node.js, Custom CSS, LKR Payment API",
        demo_url: "https://demo.commerce-titan.tech",
        is_featured: false
    },
    {
        id: "p8",
        title: "SyncCore IoT Hub",
        category: "Software Solutions",
        short_desc: "Bespoke industrial telemetry processing framework serving high-density sensor arrays.",
        detailed_desc: "Robust back-end application capable of processing high-volume telemetry packets from distributed machinery sensors. Visualizes temperature indexes, power flows, and logs failure predictions using secure microservice systems.",
        image_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        technologies: "C++, Python, AWS IoT, MQTT, InfluxDB",
        demo_url: "",
        is_featured: false
    }
];

// Sidebar click handler
if (navPortfolio) {
    navPortfolio.onclick = (e) => {
        e.preventDefault();
        hideAllSections();
        currentSection = 'portfolio';
        navPortfolio.classList.add('active');

        if (portfolioStats) portfolioStats.style.display = 'grid';
        if (portfolioTableCard) portfolioTableCard.style.display = 'block';

        headerTitle.innerText = 'Portfolio Management';
        headerDesc.innerText = 'Edit and organize your dynamic company showcase.';
        openModalBtn.style.display = 'inline-flex';
        openModalBtn.innerHTML = '<i class="fas fa-plus"></i> New Project';
    };
}

// Modal actions
window.openPortfolioModal = (isEdit = false) => {
    document.getElementById('portfolioModalTitle').innerText = isEdit ? 'Edit Project' : 'Create New Project';
    portfolioModal.style.display = 'flex';
};

window.closePortfolioModal = () => {
    portfolioModal.style.display = 'none';
    portfolioForm.reset();
    document.getElementById('portfolioId').value = '';
};

// Load Portfolio Data
async function loadPortfolio() {
    let projects = [];
    try {
        const { data, error } = await _supabase
            .from('portfolio')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
            projects = data;
        }
    } catch (err) {
        console.warn("Supabase portfolio query failed, attempting localStorage fallback.");
    }

    if (projects.length === 0) {
        const stored = localStorage.getItem('cnl_portfolio');
        if (stored) {
            projects = JSON.parse(stored);
        } else {
            projects = defaultProjects;
            localStorage.setItem('cnl_portfolio', JSON.stringify(defaultProjects));
        }
    }

    allProjects = projects;
    renderPortfolio(projects);
    updatePortfolioStats(projects);
}

function renderPortfolio(projects) {
    if (!portfolioBody) return;
    portfolioBody.innerHTML = '';

    projects.forEach(proj => {
        const isFeaturedVal = proj.is_featured === true || proj.is_featured === 'true';
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div style="font-weight: 600;">${proj.title}</div>
            </td>
            <td><span class="badge" style="background: rgba(6, 182, 212, 0.1); color: var(--primary-cyan);">${proj.category}</span></td>
            <td><code style="font-size: 0.85rem; color: #64748b;">${proj.technologies}</code></td>
            <td>
                <span class="badge ${isFeaturedVal ? 'badge-success' : 'badge-warn'}">
                    ${isFeaturedVal ? 'Featured' : 'Standard'}
                </span>
            </td>
            <td>
                <div class="actions">
                    <button class="btn-icon" onclick="editPortfolio('${proj.id || proj.title}')" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon btn-delete" onclick="deletePortfolio('${proj.id || proj.title}')" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        `;
        portfolioBody.appendChild(tr);
    });
}

function updatePortfolioStats(projects) {
    if (countTotalProjects) countTotalProjects.innerText = projects.length;
    if (countFeaturedProjects) {
        countFeaturedProjects.innerText = projects.filter(p => p.is_featured === true || p.is_featured === 'true').length;
    }
}

// Edit handler
window.editPortfolio = (projId) => {
    const proj = allProjects.find(p => p.id === projId || p.title === projId);
    if (!proj) return;

    document.getElementById('portfolioId').value = proj.id || proj.title;
    document.getElementById('portfolio_title').value = proj.title;
    document.getElementById('portfolio_category').value = proj.category;
    document.getElementById('portfolio_short_desc').value = proj.short_desc;
    document.getElementById('portfolio_detailed_desc').value = proj.detailed_desc || '';
    document.getElementById('portfolio_image_url').value = proj.image_url;
    document.getElementById('portfolio_is_featured').value = (proj.is_featured === true || proj.is_featured === 'true') ? 'true' : 'false';
    document.getElementById('portfolio_technologies').value = proj.technologies;
    document.getElementById('portfolio_demo_url').value = proj.demo_url || '';

    openPortfolioModal(true);
};

// Form submit
if (portfolioForm) {
    portfolioForm.onsubmit = async (e) => {
        e.preventDefault();
        const saveBtn = document.getElementById('savePortfolioBtn');
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SAVING...';

        const id = document.getElementById('portfolioId').value;
        const title = document.getElementById('portfolio_title').value;
        const category = document.getElementById('portfolio_category').value;
        const short_desc = document.getElementById('portfolio_short_desc').value;
        const detailed_desc = document.getElementById('portfolio_detailed_desc').value;
        const image_url = document.getElementById('portfolio_image_url').value;
        const is_featured = document.getElementById('portfolio_is_featured').value === 'true';
        const technologies = document.getElementById('portfolio_technologies').value;
        const demo_url = document.getElementById('portfolio_demo_url').value;

        const projData = {
            id: id || "p_" + Date.now(),
            title, category, short_desc, detailed_desc, image_url, is_featured, technologies, demo_url,
            created_at: new Date().toISOString()
        };

        try {
            // Attempt to write to Supabase if it exists
            const { error } = await _supabase.from('portfolio').upsert([projData]);
            if (error) throw error;
        } catch (err) {
            console.warn("Supabase upsert failed, updating LocalStorage directly.");
        }

        // Always update LocalStorage as fallback database sync
        let localProjs = [];
        const stored = localStorage.getItem('cnl_portfolio');
        if (stored) {
            localProjs = JSON.parse(stored);
        } else {
            localProjs = defaultProjects;
        }

        if (id) {
            const idx = localProjs.findIndex(p => p.id === id || p.title === id);
            if (idx !== -1) {
                localProjs[idx] = projData;
            } else {
                localProjs.push(projData);
            }
        } else {
            localProjs.push(projData);
        }

        localStorage.setItem('cnl_portfolio', JSON.stringify(localProjs));

        await loadPortfolio();
        closePortfolioModal();

        saveBtn.disabled = false;
        saveBtn.innerText = 'SAVE PROJECT';
    };
}

// Delete handler
window.deletePortfolio = async (projId) => {
    if (!confirm('Are you sure you want to delete this project permanently?')) return;

    try {
        await _supabase.from('portfolio').delete().eq('id', projId);
    } catch (err) {
        console.warn("Supabase delete failed, removing locally.");
    }

    let localProjs = [];
    const stored = localStorage.getItem('cnl_portfolio');
    if (stored) {
        localProjs = JSON.parse(stored);
    } else {
        localProjs = defaultProjects;
    }

    const filtered = localProjs.filter(p => p.id !== projId && p.title !== projId);
    localStorage.setItem('cnl_portfolio', JSON.stringify(filtered));

    await loadPortfolio();
};

// Search filter
if (searchPortfolioInput) {
    searchPortfolioInput.oninput = (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allProjects.filter(p => 
            p.title.toLowerCase().includes(term) || 
            p.technologies.toLowerCase().includes(term) || 
            p.category.toLowerCase().includes(term)
        );
        renderPortfolio(filtered);
    };
}

// ========================================
// Customer Reviews Management Logic
// ========================================

const defaultReviews = [
    {
        id: "r1",
        client_name: "Alexander H.",
        company: "CTO, LogiGlobe Solutions",
        rating: 5,
        review_text: "CNL Global Soft Tech delivered an outstanding custom ERP software for our global logistics business. Their expertise in cloud integration and bespoke workflow automation saved us thousands of hours. Unmatched technical support!"
    },
    {
        id: "r2",
        client_name: "Sophia K.",
        company: "Product Director, FinVantage Group",
        rating: 5,
        review_text: "The team at CNL Global engineered a highly secure, scalable mobile application for our fintech company. Their technical prowess, security audits, and flawless communication made the development cycle incredibly fast."
    },
    {
        id: "r3",
        client_name: "Marcus N.",
        company: "Founder, CryptoVault Labs",
        rating: 5,
        review_text: "Outstanding bespoke Web3 application development. CNL Global Soft Tech was incredibly responsive, handling complex blockchain nodes, smart contracts, and high-performance UI components with extreme mastery."
    }
];

// ========================================
// FAQ Management Logic
// ========================================

const defaultFAQs = [
    {
        id: "f1",
        question: "What is your custom software development process?",
        answer: "We employ a comprehensive five-stage engineering cycle: strategic research & planning, rapid high-fidelity prototyping, scalable architecture design, rigorous automated unit/integration testing, and secure cloud deployment. Each phase is thoroughly documented and accessible through our real-time client tracking dashboard."
    },
    {
        id: "f2",
        question: "What are your software engineering pricing structures?",
        answer: "We offer highly flexible engagement models tailored entirely to your budget and project scope: \n\n• Fixed-Price Contracts: Perfect for well-defined MVPs and project milestones with clear deliverables.\n• Dedicated Developer Retainers: Ideal for agile, evolving products where dedicated full-stack developers collaborate directly with your team.\n\nConnect with our team to schedule a custom scope assessment."
    },
    {
        id: "f3",
        question: "What post-development support models do you provide?",
        answer: "Our commitment to your business extends far beyond deployment. We offer comprehensive, round-the-clock maintenance service models:\n\n• 24/7 Critical Support: Dedicated hotlines and SLA agreements ensuring immediate bug resolution.\n• Continuous Operations: Automatic system monitoring, real-time telemetry, database optimizations, and monthly security patches.\n• Scaling & Iteration: Seamless framework version upgrades and continuous feature rollouts."
    }
];

// Sidebar Click Handlers
if (navReviews) {
    navReviews.onclick = (e) => {
        e.preventDefault();
        hideAllSections();
        currentSection = 'reviews';
        navReviews.classList.add('active');

        if (reviewsStats) reviewsStats.style.display = 'grid';
        if (reviewsTableCard) reviewsTableCard.style.display = 'block';

        headerTitle.innerText = 'Reviews Management';
        headerDesc.innerText = 'Add, edit, or delete customer reviews on your website.';
        openModalBtn.style.display = 'inline-flex';
        openModalBtn.innerHTML = '<i class="fas fa-plus"></i> New Review';
        
        loadReviews();
    };
}

if (navFAQ) {
    navFAQ.onclick = (e) => {
        e.preventDefault();
        hideAllSections();
        currentSection = 'faq';
        navFAQ.classList.add('active');

        if (faqStats) faqStats.style.display = 'grid';
        if (faqTableCard) faqTableCard.style.display = 'block';

        headerTitle.innerText = 'FAQ Management';
        headerDesc.innerText = 'Manage the frequently asked questions section on your homepage.';
        openModalBtn.style.display = 'inline-flex';
        openModalBtn.innerHTML = '<i class="fas fa-plus"></i> New FAQ';
        
        loadFAQs();
    };
}

// Modal open/close actions
window.openReviewModal = (isEdit = false) => {
    document.getElementById('reviewModalTitle').innerText = isEdit ? 'Edit Client Review' : 'Add Client Review';
    reviewModal.style.display = 'flex';
};

window.closeReviewModal = () => {
    reviewModal.style.display = 'none';
    reviewForm.reset();
    document.getElementById('reviewId').value = '';
};

window.openFAQModal = (isEdit = false) => {
    document.getElementById('faqModalTitle').innerText = isEdit ? 'Edit FAQ' : 'Add FAQ';
    faqModal.style.display = 'flex';
};

window.closeFAQModal = () => {
    faqModal.style.display = 'none';
    faqForm.reset();
    document.getElementById('faqId').value = '';
};

// --- Load/Render Reviews ---
async function loadReviews() {
    let reviews = [];
    try {
        const { data, error } = await _supabase
            .from('client_reviews')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
            reviews = data;
        }
    } catch (err) {
        console.warn("Supabase client_reviews fetch failed, using local storage fallback.");
    }

    if (reviews.length === 0) {
        const stored = localStorage.getItem('cnl_reviews');
        if (stored) {
            reviews = JSON.parse(stored);
        } else {
            reviews = defaultReviews;
            localStorage.setItem('cnl_reviews', JSON.stringify(defaultReviews));
        }
    }

    allReviews = reviews;
    renderReviews(reviews);
    updateReviewsStats(reviews);
}

function renderReviews(reviews) {
    if (!reviewsBody) return;
    reviewsBody.innerHTML = '';
    reviews.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><div style="font-weight: 600;">${r.client_name}</div></td>
            <td><span style="color: var(--text-dim);">${r.company}</span></td>
            <td><span style="color: #ffd700;">${'⭐'.repeat(r.rating || 5)}</span></td>
            <td><span style="font-size: 0.85rem; color: #a0aec0; display: block; max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${r.review_text}</span></td>
            <td>
                <div class="actions">
                    <button class="btn-icon" onclick="editReview('${r.id}')" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon btn-delete" onclick="deleteReview('${r.id}')" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        `;
        reviewsBody.appendChild(tr);
    });
}

function updateReviewsStats(reviews) {
    if (countTotalReviews) countTotalReviews.innerText = reviews.length;
    if (avgRating && reviews.length > 0) {
        const sum = reviews.reduce((a, b) => a + (Number(b.rating) || 5), 0);
        avgRating.innerText = (sum / reviews.length).toFixed(1);
    }
}

// --- Load/Render FAQs ---
async function loadFAQs() {
    let faqs = [];
    try {
        const { data, error } = await _supabase
            .from('faq_content')
            .select('*')
            .order('created_at', { ascending: true });

        if (!error && data && data.length > 0) {
            faqs = data;
        }
    } catch (err) {
        console.warn("Supabase faq_content fetch failed, using local storage fallback.");
    }

    if (faqs.length === 0) {
        const stored = localStorage.getItem('cnl_faqs');
        if (stored) {
            faqs = JSON.parse(stored);
        } else {
            faqs = defaultFAQs;
            localStorage.setItem('cnl_faqs', JSON.stringify(defaultFAQs));
        }
    }

    allFAQs = faqs;
    renderFAQs(faqs);
    updateFAQStats(faqs);
}

function renderFAQs(faqs) {
    if (!faqBody) return;
    faqBody.innerHTML = '';
    faqs.forEach(f => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><div style="font-weight: 600; max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${f.question}</div></td>
            <td><span style="font-size: 0.85rem; color: #a0aec0; display: block; max-width: 400px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${f.answer}</span></td>
            <td>
                <div class="actions">
                    <button class="btn-icon" onclick="editFAQ('${f.id}')" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon btn-delete" onclick="deleteFAQ('${f.id}')" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        `;
        faqBody.appendChild(tr);
    });
}

function updateFAQStats(faqs) {
    if (countTotalFAQs) countTotalFAQs.innerText = faqs.length;
}

// --- Edit Handlers ---
window.editReview = (reviewId) => {
    const rev = allReviews.find(r => r.id === reviewId);
    if (!rev) return;

    document.getElementById('reviewId').value = rev.id;
    document.getElementById('review_client_name').value = rev.client_name;
    document.getElementById('review_company').value = rev.company;
    document.getElementById('review_rating').value = rev.rating;
    document.getElementById('review_text').value = rev.review_text;

    openReviewModal(true);
};

window.editFAQ = (faqId) => {
    const f = allFAQs.find(faq => faq.id === faqId);
    if (!f) return;

    document.getElementById('faqId').value = f.id;
    document.getElementById('faq_question').value = f.question;
    document.getElementById('faq_answer').value = f.answer;

    openFAQModal(true);
};

// --- Submit Handlers ---
if (reviewForm) {
    reviewForm.onsubmit = async (e) => {
        e.preventDefault();
        const saveBtn = document.getElementById('saveReviewBtn');
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SAVING...';

        const id = document.getElementById('reviewId').value;
        const client_name = document.getElementById('review_client_name').value;
        const company = document.getElementById('review_company').value;
        const rating = Number(document.getElementById('review_rating').value);
        const review_text = document.getElementById('review_text').value;

        const revData = {
            id: id || "rev_" + Date.now(),
            client_name, company, rating, review_text,
            created_at: new Date().toISOString()
        };

        try {
            await _supabase.from('client_reviews').upsert([revData]);
        } catch (err) {
            console.warn("Supabase review upsert failed, updating LocalStorage fallback.");
        }

        let localRevs = [];
        const stored = localStorage.getItem('cnl_reviews');
        if (stored) {
            localRevs = JSON.parse(stored);
        } else {
            localRevs = defaultReviews;
        }

        if (id) {
            const idx = localRevs.findIndex(r => r.id === id);
            if (idx !== -1) localRevs[idx] = revData;
        } else {
            localRevs.push(revData);
        }

        localStorage.setItem('cnl_reviews', JSON.stringify(localRevs));

        await loadReviews();
        closeReviewModal();

        saveBtn.disabled = false;
        saveBtn.innerText = 'SAVE REVIEW';
    };
}

if (faqForm) {
    faqForm.onsubmit = async (e) => {
        e.preventDefault();
        const saveBtn = document.getElementById('saveFAQBtn');
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SAVING...';

        const id = document.getElementById('faqId').value;
        const question = document.getElementById('faq_question').value;
        const answer = document.getElementById('faq_answer').value;

        const faqData = {
            id: id || "faq_" + Date.now(),
            question, answer,
            created_at: new Date().toISOString()
        };

        try {
            await _supabase.from('faq_content').upsert([faqData]);
        } catch (err) {
            console.warn("Supabase FAQ upsert failed, updating LocalStorage fallback.");
        }

        let localFAQs = [];
        const stored = localStorage.getItem('cnl_faqs');
        if (stored) {
            localFAQs = JSON.parse(stored);
        } else {
            localFAQs = defaultFAQs;
        }

        if (id) {
            const idx = localFAQs.findIndex(faq => faq.id === id);
            if (idx !== -1) localFAQs[idx] = faqData;
        } else {
            localFAQs.push(faqData);
        }

        localStorage.setItem('cnl_faqs', JSON.stringify(localFAQs));

        await loadFAQs();
        closeFAQModal();

        saveBtn.disabled = false;
        saveBtn.innerText = 'SAVE FAQ';
    };
}

// --- Delete Handlers ---
window.deleteReview = async (reviewId) => {
    if (!confirm('Are you sure you want to delete this review permanently?')) return;

    try {
        await _supabase.from('client_reviews').delete().eq('id', reviewId);
    } catch (err) {
        console.warn("Supabase review delete failed, removing locally.");
    }

    let localRevs = [];
    const stored = localStorage.getItem('cnl_reviews');
    if (stored) {
        localRevs = JSON.parse(stored);
    } else {
        localRevs = defaultReviews;
    }

    const filtered = localRevs.filter(r => r.id !== reviewId);
    localStorage.setItem('cnl_reviews', JSON.stringify(filtered));

    await loadReviews();
};

window.deleteFAQ = async (faqId) => {
    if (!confirm('Are you sure you want to delete this FAQ permanently?')) return;

    try {
        await _supabase.from('faq_content').delete().eq('id', faqId);
    } catch (err) {
        console.warn("Supabase FAQ delete failed, removing locally.");
    }

    let localFAQs = [];
    const stored = localStorage.getItem('cnl_faqs');
    if (stored) {
        localFAQs = JSON.parse(stored);
    } else {
        localFAQs = defaultFAQs;
    }

    const filtered = localFAQs.filter(faq => faq.id !== faqId);
    localStorage.setItem('cnl_faqs', JSON.stringify(filtered));

    await loadFAQs();
};

// --- Search Filters ---
if (searchReviewInput) {
    searchReviewInput.oninput = (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allReviews.filter(r => 
            r.client_name.toLowerCase().includes(term) || 
            r.company.toLowerCase().includes(term) || 
            r.review_text.toLowerCase().includes(term)
        );
        renderReviews(filtered);
    };
}

if (searchFAQInput) {
    searchFAQInput.oninput = (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allFAQs.filter(faq => 
            faq.question.toLowerCase().includes(term) || 
            faq.answer.toLowerCase().includes(term)
        );
        renderFAQs(filtered);
    };
}

