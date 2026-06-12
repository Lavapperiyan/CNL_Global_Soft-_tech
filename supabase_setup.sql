-- ==========================================
-- CNL Global Soft Tech - Database Schema Setup
-- Run this SQL in your Supabase SQL Editor
-- ==========================================

-- 1. admin_users Table
CREATE TABLE IF NOT EXISTS admin_users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed default admin emails
INSERT INTO admin_users (email) VALUES 
('admin@cnlsoft.tech'),
('cnlglobalsofttech@gmail.com')
ON CONFLICT (email) DO NOTHING;


-- 2. services Table
CREATE TABLE IF NOT EXISTS services (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    heading VARCHAR(255),
    short_desc TEXT,
    detailed_desc TEXT,
    icon VARCHAR(100),
    is_featured BOOLEAN DEFAULT FALSE,
    inclusions TEXT[], -- Array of inclusions
    pricing JSONB,     -- JSON array of pricing options
    special_offer TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial services data
INSERT INTO services (title, heading, short_desc, detailed_desc, icon, is_featured, inclusions, pricing, special_offer) VALUES
('Server Maintenance', 'Professional Server Maintenance', 'Ensure 24/7 uptime and peak performance for your business-critical servers with our proactive monitoring.', 'Your infrastructure is the backbone of your business. Our server maintenance services provide comprehensive oversight, including security patching, performance optimization, and hardware health checks to prevent downtime before it occurs.', 'fa-server', true, ARRAY['24/7 Real-time Monitoring & Alerting', 'Security Patching & Kernel Updates', 'Performance Tuning & Optimization', 'Automated Backup & Disaster Recovery'], '[{"label": "Basic Support", "value": "Rs. 5,000 / mo"}, {"label": "Enterprise Managed", "value": "Rs. 25,000+ / mo"}]', '🔥 FREE Infrastructure Audit and Security Scan for first-time monthly subscribers.'),
('Backend Support', 'Robust Backend Systems', 'Scale your applications with robust backend architecture, database optimization, and secure API management.', 'We specialize in building and maintaining the invisible engine that powers your frontend. From MongoDB/MySQL optimization to complex server-side logic in Node.js or Python, we ensure your backend is fast, secure.', 'fa-database', false, ARRAY['API Architecture & Development', 'Database Design & Optimization', 'Server-side Logic Implementation', 'Legacy System Migration'], '[{"label": "Small Projects", "value": "Rs. 15,000 – 35,000"}, {"label": "Monthly Maintenance", "value": "Rs. 8,000 / mo"}]', '🔥 20% Discount on first API integration for new business clients.'),
('Web Development', 'Custom Web Applications', 'Transform your digital presence with modern, responsive, and SEO-ready websites designed to convert visitors.', 'We build more than just websites; we build business tools. Our web development team focuses on creating high-performance digital experiences using the latest frameworks like Next.js and MERN stack.', 'fa-code', true, ARRAY['Custom Corporate Websites', 'Full E-commerce (Shopify/WooCommerce)', 'Responsive UI/UX Design', 'CMS Integration'], '[{"label": "Startup Package", "value": "Rs. 25,000 – 50,000"}, {"label": "Business Pro", "value": "Rs. 50,000 – 120,000"}]', '🔥 FREE 1-Year Premium Hosting & SSL certificate with every Business Pro package launch.'),
('Mobile App Development', 'Native & Cross-Platform Apps', 'Reach your audience anywhere with feature-rich native and cross-platform mobile applications for iOS and Android.', 'From ideation to App Store launch, we handle the entire mobile lifecycle. Our developers use Flutter and React Native to deliver apps that feel native and perform perfectly on both iOS and Android platforms.', 'fa-mobile-alt', false, ARRAY['Native iOS & Android Development', 'Cross-Platform Solutions (Flutter)', 'Intuitive Mobile UX Design', 'App Store Publishing'], '[{"label": "MVP (Single Platform)", "value": "Rs. 100,000+"}, {"label": "Full Cross-Platform App", "value": "Rs. 250,000+"}]', '🔥 Get a FREE Mobile UI Prototype for your app idea this month.'),
('UI/UX Design', 'Modern User Experience Design', 'Craft intuitive user experiences and stunning visual interfaces that delight your users and elevate your brand.', 'Design is not just how it looks; it is how it works. Our UI/UX team conducts user research and wireframing to create layouts that are both beautiful and functional.', 'fa-paint-brush', false, ARRAY['User Research & Wireframing', 'High-Fidelity UI Mockups', 'Interactive Prototypes', 'Brand Identity & Logo Design'], '[{"label": "Per Screen Design", "value": "Rs. 3,500"}, {"label": "Full Project Design", "value": "Rs. 35,000+"}]', '🔥 FREE Homepage UI Redesign consultation for existing businesses.'),
('Software Development', 'Bespoke Software Engineering', 'Solve complex business challenges with custom-built software solutions tailored specifically to your operational needs.', 'Whether it is an ERP system, a CRM, or a unique automation tool, we develop custom software that integrates perfectly with your business processes.', 'fa-cogs', false, ARRAY['Custom Business Automation', 'ERP & CRM Development', 'Desktop Application (Windows/Mac)', 'Quality Assurance & Testing'], '[{"label": "Consultation", "value": "FREE"}, {"label": "Custom Project Development", "value": "Request Quote"}]', '🔥 FREE Technology Roadmap & Strategy Document for all new enterprise software queries.');


-- 3. offers Table
CREATE TABLE IF NOT EXISTS offers (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    icon VARCHAR(100),
    tag VARCHAR(50),
    features TEXT[],
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial offers data
INSERT INTO offers (title, description, icon, tag, features, is_active) VALUES
('MERN Stack Special', 'Get a complete business website developed on Node, React, and MongoDB with premium layout.', 'fa-code', 'Popular', ARRAY['Responsive UI/UX Layout', 'Secure Database Connections', '1 Year Free Server Maintenance'], true),
('Cloud Infrastructure Optimization', 'Migrate your traditional server setup to AWS or Google Cloud with zero downtime and optimized bills.', 'fa-cloud', 'Enterprise', ARRAY['Up to 30% Cost Savings', 'Self-Healing Auto-scaling Setup', 'Automated Backups & Firewall'], true);


-- 4. about_content Table
CREATE TABLE IF NOT EXISTS about_content (
    id INT PRIMARY KEY DEFAULT 1,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT single_about_row CHECK (id = 1)
);

-- Seed initial about us content
INSERT INTO about_content (id, title, description) VALUES (
    1, 
    'Empowering Global Businesses Through World-Class Engineering',
    'At CNL Global Soft Tech (PVT) LTD, we build future-proof software architectures. Our team of certified developers, UI/UX designers, and infrastructure experts collaborate to transform business operations through modern software systems.'
) ON CONFLICT (id) DO NOTHING;


-- 5. customer_profiles Table
CREATE TABLE IF NOT EXISTS customer_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    last_login TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


-- 6. contact_settings Table
CREATE TABLE IF NOT EXISTS contact_settings (
    id INT PRIMARY KEY DEFAULT 1,
    phone_primary VARCHAR(50),
    phone_secondary VARCHAR(50),
    email VARCHAR(255),
    location TEXT,
    facebook_url TEXT,
    instagram_url TEXT,
    whatsapp_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT single_contact_row CHECK (id = 1)
);

-- Seed initial contact settings
INSERT INTO contact_settings (id, phone_primary, phone_secondary, email, location, facebook_url, instagram_url, whatsapp_url) VALUES (
    1, 
    '+94 701 505 427', 
    '+94 701 505 427', 
    'cnlglobalsofttech@gmail.com', 
    '305 Kachcheri Nallur Rd, Jaffna', 
    'https://facebook.com/cnlglobal', 
    'https://instagram.com/cnlglobal', 
    'https://wa.me/94701505427'
) ON CONFLICT (id) DO NOTHING;


-- 7. social_links Table
CREATE TABLE IF NOT EXISTS social_links (
    id SERIAL PRIMARY KEY,
    platform_name VARCHAR(100) NOT NULL,
    icon_class VARCHAR(100),
    url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial social links
INSERT INTO social_links (platform_name, icon_class, url) VALUES
('LinkedIn', 'fab fa-linkedin', 'https://linkedin.com/company/cnl-global-soft-tech'),
('Facebook', 'fab fa-facebook-f', 'https://facebook.com/cnl-global-soft-tech'),
('WhatsApp', 'fab fa-whatsapp', 'https://wa.me/94701505427');


-- 8. site_analytics Table
CREATE TABLE IF NOT EXISTS site_analytics (
    id VARCHAR(50) PRIMARY KEY DEFAULT 'main_site',
    views_count BIGINT DEFAULT 0,
    last_visit TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial analytics row
INSERT INTO site_analytics (id, views_count) VALUES ('main_site', 1250) ON CONFLICT (id) DO NOTHING;


-- 9. home_content Table
CREATE TABLE IF NOT EXISTS home_content (
    id INT PRIMARY KEY DEFAULT 1,
    hero_badge VARCHAR(255),
    hero_title VARCHAR(255),
    hero_desc TEXT,
    hero_subtext VARCHAR(255),
    stat1_num VARCHAR(50),
    stat1_label VARCHAR(100),
    stat2_num VARCHAR(50),
    stat2_label VARCHAR(100),
    stat3_num VARCHAR(50),
    stat3_label VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT single_home_row CHECK (id = 1)
);

-- Seed initial homepage content
INSERT INTO home_content (id, hero_badge, hero_title, hero_desc, hero_subtext, stat1_num, stat1_label, stat2_num, stat2_label, stat3_num, stat3_label) VALUES (
    1, 
    '🔥 Endless Service Commitment to Excellence', 
    'Delivering Custom-Built Software & Next-Gen Cloud Solutions', 
    'We design, build, and deploy premium enterprise-grade websites, mobile applications, and automation systems tailored for Sri Lankan and global markets.', 
    'Guaranteed 99.9% Uptime SLAs & Round-The-Clock Critical Infrastructure Maintenance', 
    '150+', 'Success Deployments', 
    '24/7', 'System Reliability Support', 
    '99.9%', 'Client SLA Satisfaction'
) ON CONFLICT (id) DO NOTHING;


-- 10. portfolio Table
CREATE TABLE IF NOT EXISTS portfolio (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    short_desc TEXT,
    detailed_desc TEXT,
    image_url TEXT,
    technologies TEXT, -- Comma-separated list of tech
    demo_url TEXT,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial portfolio projects
INSERT INTO portfolio (id, title, category, short_desc, detailed_desc, image_url, technologies, demo_url, is_featured) VALUES
('p1', 'LankaCare ERP System', 'Web Development', 'Enterprise cloud resource planning system with multi-outlet real-time stock sync.', 'A fully integrated SaaS ERP system optimized for retail chains. Features real-time stock adjustments, invoice generation, customer logs.', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80', 'React, Node.js, Express, PostgreSQL, Redis', 'https://demo.lankacare.cnlglobal.tech', true),
('p2', 'GoFetch Mobile Delivery', 'Mobile App Development', 'Real-time logistics tracking and dispatch system with offline buffering.', 'Bespoke mobile dispatch application built for major cargo fleets. Featuring persistent offline caching, live geo-location coordinates.', 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80', 'Flutter, Dart, Firebase, Google Maps API', 'https://apps.apple.com/app/gofetch', true),
('p3', 'Aura Smart Retail POS', 'POS Systems', 'Offline-first Point-of-Sale desktop application featuring background sync.', 'Next-gen POS software for local supermarkets. Built on electron technology, it operates completely offline during network downtime.', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80', 'Electron, React, Node.js, SQLite, Supabase', 'https://demo.aurapos.tech', true);


-- 11. client_reviews Table
CREATE TABLE IF NOT EXISTS client_reviews (
    id VARCHAR(100) PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    rating INT DEFAULT 5,
    review_text TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial client reviews
INSERT INTO client_reviews (id, client_name, company, rating, review_text) VALUES
('r1', 'Alexander H.', 'CTO, LogiGlobe Solutions', 5, 'CNL Global Soft Tech delivered an outstanding ERP software for our global logistics business. Their expertise in cloud integration saved us thousands of hours.'),
('r2', 'Sophia K.', 'Product Director, FinVantage Group', 5, 'The team at CNL Global engineered a highly secure, scalable mobile application for our fintech company. Technical prowess is unmatched.'),
('r3', 'Marcus N.', 'Founder, CryptoVault Labs', 5, 'Outstanding bespoke Web3 application development. CNL Global Soft Tech was incredibly responsive, handling complex systems with extreme mastery.');


-- 12. faq_content Table
CREATE TABLE IF NOT EXISTS faq_content (
    id VARCHAR(100) PRIMARY KEY,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial FAQs
INSERT INTO faq_content (id, question, answer) VALUES
('f1', 'What is your custom software development process?', 'We employ a comprehensive five-stage engineering cycle: strategic research & planning, rapid high-fidelity prototyping, scalable architecture design, rigorous automated unit/integration testing, and secure cloud deployment.'),
('f2', 'What are your software engineering pricing structures?', 'We offer highly flexible engagement models: Fixed-price contracts (for well-defined MVPs) and Dedicated developer retainers.'),
('f3', 'What post-development support models do you provide?', 'We offer round-the-clock maintenance models: 24/7 Critical support (SLA agreements), continuous operations (monitoring and patches), and framework upgrades.');


-- 13. contact_inquiries Table
CREATE TABLE IF NOT EXISTS contact_inquiries (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- Security & Permissions (Highly Recommended)
-- ==========================================
-- Make tables readable by public (for anonymous visitors)
-- Make sure write permissions are enabled where needed

-- Enable RLS (Row Level Security) on all tables if desired,
-- or leave them accessible if your Supabase anon key is restricted
-- through standard SELECT policies:
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read-only access" ON services FOR SELECT USING (true);
CREATE POLICY "Allow admins to modify" ON services FOR ALL USING (
    (select auth.role() = 'authenticated')
);

ALTER TABLE offers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read-only access" ON offers FOR SELECT USING (true);
CREATE POLICY "Allow admins to modify" ON offers FOR ALL USING (
    (select auth.role() = 'authenticated')
);

ALTER TABLE about_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read-only access" ON about_content FOR SELECT USING (true);
CREATE POLICY "Allow admins to modify" ON about_content FOR ALL USING (
    (select auth.role() = 'authenticated')
);

ALTER TABLE customer_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow users to insert profiles" ON customer_profiles FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow admins to read profiles" ON customer_profiles FOR SELECT USING (
    (select auth.role() = 'authenticated')
);

ALTER TABLE contact_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read-only access" ON contact_settings FOR SELECT USING (true);
CREATE POLICY "Allow admins to modify" ON contact_settings FOR ALL USING (
    (select auth.role() = 'authenticated')
);

ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read-only access" ON social_links FOR SELECT USING (true);
CREATE POLICY "Allow admins to modify" ON social_links FOR ALL USING (
    (select auth.role() = 'authenticated')
);

ALTER TABLE site_analytics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read-only access" ON site_analytics FOR SELECT USING (true);
CREATE POLICY "Allow public updates" ON site_analytics FOR UPDATE USING (true);
CREATE POLICY "Allow admins all access" ON site_analytics FOR ALL USING (
    (select auth.role() = 'authenticated')
);

ALTER TABLE home_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read-only access" ON home_content FOR SELECT USING (true);
CREATE POLICY "Allow admins to modify" ON home_content FOR ALL USING (
    (select auth.role() = 'authenticated')
);

ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read-only access" ON portfolio FOR SELECT USING (true);
CREATE POLICY "Allow admins to modify" ON portfolio FOR ALL USING (
    (select auth.role() = 'authenticated')
);

ALTER TABLE client_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read-only access" ON client_reviews FOR SELECT USING (true);
CREATE POLICY "Allow admins to modify" ON client_reviews FOR ALL USING (
    (select auth.role() = 'authenticated')
);

ALTER TABLE faq_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read-only access" ON faq_content FOR SELECT USING (true);
CREATE POLICY "Allow admins to modify" ON faq_content FOR ALL USING (
    (select auth.role() = 'authenticated')
);

ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insertions" ON contact_inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow admins to read inquiries" ON contact_inquiries FOR SELECT USING (
    (select auth.role() = 'authenticated')
);
