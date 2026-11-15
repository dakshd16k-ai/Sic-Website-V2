-- ===================================================================
-- Supabase / PostgreSQL DDL & Row-Level Security (RLS) Schema
-- Choithram School Innovation Council (SIC) Platform
-- ===================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Enumerations
CREATE TYPE cell_type AS ENUM ('I-Cell', 'E-Cell', 'Good Earth');
CREATE TYPE project_stage AS ENUM ('Ideation', 'Prototype', 'Validation', 'Production/Market');
CREATE TYPE enterprise_status AS ENUM ('Active', 'Incubating', 'Scaling');
CREATE TYPE leader_category AS ENUM ('Universal Dean', 'Chairman', 'Convener', 'Advisor');

-- 3. Apex Leadership Table
-- Contains Mr. Vishal Sanwatsar as the universal constant Dean, alongside Council Chairman and Convener
CREATE TABLE IF NOT EXISTS apex_leadership (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(64) UNIQUE NOT NULL,
    name VARCHAR(128) NOT NULL,
    title VARCHAR(128) NOT NULL,
    role_category leader_category NOT NULL,
    is_consortium_universal BOOLEAN NOT NULL DEFAULT true,
    credentials TEXT NOT NULL,
    bio TEXT NOT NULL,
    quote TEXT,
    initials VARCHAR(4) NOT NULL,
    email VARCHAR(128),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Campuses Table
CREATE TABLE IF NOT EXISTS campuses (
    id VARCHAR(64) PRIMARY KEY, -- 'manik-bagh', 'north-campus', 'international', 'tirathbai-kalachand'
    name VARCHAR(128) NOT NULL,
    short_name VARCHAR(64) NOT NULL,
    canonical_slug VARCHAR(64) UNIQUE NOT NULL,
    aliases TEXT[] NOT NULL DEFAULT '{}',
    tagline TEXT NOT NULL,
    description TEXT NOT NULL,
    established_year INT NOT NULL,
    campus_dean VARCHAR(128) NOT NULL DEFAULT 'Mr. Vishal Sanwatsar',
    contact_email VARCHAR(128) NOT NULL,
    contact_phone VARCHAR(32) NOT NULL,
    address TEXT NOT NULL,
    has_atl_lab BOOLEAN DEFAULT false,
    atl_lab_name VARCHAR(128),
    atl_in_charge VARCHAR(128),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Campus Autonomous Leadership Table
CREATE TABLE IF NOT EXISTS campus_leadership (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    campus_id VARCHAR(64) NOT NULL REFERENCES campuses(id) ON DELETE CASCADE,
    name VARCHAR(128) NOT NULL,
    role VARCHAR(128) NOT NULL,
    designation VARCHAR(128) NOT NULL,
    email VARCHAR(128),
    initials VARCHAR(4) NOT NULL,
    is_dean_constant BOOLEAN DEFAULT false,
    display_order INT DEFAULT 0
);

-- 6. Campus Student-Run Enterprises Table
CREATE TABLE IF NOT EXISTS campus_enterprises (
    id VARCHAR(64) PRIMARY KEY,
    campus_id VARCHAR(64) UNIQUE NOT NULL REFERENCES campuses(id) ON DELETE CASCADE,
    company_name VARCHAR(128) NOT NULL,
    brand_tagline VARCHAR(255) NOT NULL,
    philosophy TEXT NOT NULL,
    founding_year INT NOT NULL,
    status enterprise_status DEFAULT 'Active',
    accent_theme VARCHAR(32) DEFAULT 'amber',
    sustainability_score VARCHAR(64),
    units_or_orders VARCHAR(64),
    beneficiaries_reach VARCHAR(128),
    incubation_stage TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. Enterprise Products Table
CREATE TABLE IF NOT EXISTS enterprise_products (
    id VARCHAR(64) PRIMARY KEY,
    enterprise_id VARCHAR(64) NOT NULL REFERENCES campus_enterprises(id) ON DELETE CASCADE,
    name VARCHAR(128) NOT NULL,
    category VARCHAR(64) NOT NULL,
    description TEXT NOT NULL,
    price_or_stage VARCHAR(64) NOT NULL,
    impact_metric TEXT NOT NULL,
    badge VARCHAR(64),
    display_order INT DEFAULT 0
);

-- 8. Master Innovation Wall (Single-Universe Project Registry)
CREATE TABLE IF NOT EXISTS master_innovation_projects (
    id VARCHAR(64) PRIMARY KEY,
    slug VARCHAR(128) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    campus_id VARCHAR(64) NOT NULL REFERENCES campuses(id) ON DELETE CASCADE,
    cell cell_type NOT NULL,
    domain VARCHAR(128) NOT NULL,
    stage project_stage NOT NULL,
    summary TEXT NOT NULL,
    problem_statement TEXT NOT NULL,
    solution_architecture TEXT NOT NULL,
    student_inventors JSONB NOT NULL DEFAULT '[]', -- [{name, grade, role}]
    faculty_mentor JSONB NOT NULL, -- {name, designation}
    tags TEXT[] NOT NULL DEFAULT '{}',
    sdg_alignments TEXT[] NOT NULL DEFAULT '{}',
    metrics VARCHAR(255) NOT NULL,
    featured BOOLEAN DEFAULT false,
    prototype_specs TEXT,
    date_added DATE DEFAULT CURRENT_DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. InnoVerse Annual Flagship Competition Table
CREATE TABLE IF NOT EXISTS innoverse_tracks (
    id VARCHAR(64) PRIMARY KEY,
    year INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    cell_alignment cell_type NOT NULL,
    tagline TEXT NOT NULL,
    eligibility VARCHAR(128) NOT NULL,
    problem_statements TEXT[] NOT NULL DEFAULT '{}',
    awards TEXT NOT NULL,
    display_order INT DEFAULT 0
);

-- ===================================================================
-- ROW-LEVEL SECURITY (RLS) POLICIES
-- ===================================================================

ALTER TABLE apex_leadership ENABLE ROW LEVEL SECURITY;
ALTER TABLE campuses ENABLE ROW LEVEL SECURITY;
ALTER TABLE campus_leadership ENABLE ROW LEVEL SECURITY;
ALTER TABLE campus_enterprises ENABLE ROW LEVEL SECURITY;
ALTER TABLE enterprise_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE master_innovation_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE innoverse_tracks ENABLE ROW LEVEL SECURITY;

-- Public READ-ONLY Access for All Visitors (Consortium Showcase)
CREATE POLICY "Public Read Apex Leadership" ON apex_leadership FOR SELECT USING (true);
CREATE POLICY "Public Read Campuses" ON campuses FOR SELECT USING (true);
CREATE POLICY "Public Read Campus Leadership" ON campus_leadership FOR SELECT USING (true);
CREATE POLICY "Public Read Campus Enterprises" ON campus_enterprises FOR SELECT USING (true);
CREATE POLICY "Public Read Enterprise Products" ON enterprise_products FOR SELECT USING (true);
CREATE POLICY "Public Read Innovation Projects" ON master_innovation_projects FOR SELECT USING (true);
CREATE POLICY "Public Read InnoVerse Tracks" ON innoverse_tracks FOR SELECT USING (true);

-- Authenticated Role-Based Write Policies
-- 1. Universal Dean Mr. Vishal Sanwatsar / Apex Admins can manage everything
CREATE POLICY "Apex Admin Manage Leadership" ON apex_leadership
    FOR ALL TO authenticated
    USING (auth.jwt() ->> 'role' = 'dean' OR auth.jwt() ->> 'email' = 'sic@choithramschool.com');

CREATE POLICY "Apex Admin Manage Projects" ON master_innovation_projects
    FOR ALL TO authenticated
    USING (auth.jwt() ->> 'role' = 'dean' OR auth.jwt() ->> 'campus_id' = campus_id);

CREATE POLICY "Campus Admin Manage Enterprise" ON campus_enterprises
    FOR ALL TO authenticated
    USING (auth.jwt() ->> 'role' = 'dean' OR auth.jwt() ->> 'campus_id' = campus_id);
