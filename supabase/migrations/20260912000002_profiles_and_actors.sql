-- ====================================================================
-- MIGRATION 2: Profiles, Organizations, Professionals, Talents & Minor Protection
-- ====================================================================

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. PROFILES (Extends Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL CHECK (role IN ('talent', 'organization', 'professional', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 2. ORGANIZATIONS (Clubs, Académies, Centres, Complexes, etc.)
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  organization_type TEXT NOT NULL,
  description TEXT NOT NULL,
  mission TEXT,
  history TEXT,
  sport_id TEXT REFERENCES public.sports(id) ON DELETE SET NULL,
  region_id TEXT NOT NULL REFERENCES public.regions(id) ON DELETE RESTRICT,
  city TEXT NOT NULL,
  address_public TEXT,
  professional_email TEXT,
  professional_phone TEXT,
  website_url TEXT,
  logo_url TEXT,
  cover_url TEXT,
  founded_year INTEGER,
  verification_status TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('unverified', 'pending', 'verified')),
  is_demo BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_organizations_slug ON public.organizations(slug);
CREATE INDEX idx_organizations_region ON public.organizations(region_id);
CREATE INDEX idx_organizations_sport ON public.organizations(sport_id);

CREATE TRIGGER set_organizations_updated_at
  BEFORE UPDATE ON public.organizations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 3. PROFESSIONAL PROFILES (Coachs, Préparateurs, Agents, Scouts, Recruteurs)
CREATE TABLE IF NOT EXISTS public.professional_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
  slug TEXT NOT NULL UNIQUE,
  professional_type TEXT NOT NULL CHECK (professional_type IN ('coach', 'physical_trainer', 'agent', 'scout', 'recruiter', 'other')),
  bio TEXT,
  sport_id TEXT REFERENCES public.sports(id) ON DELETE SET NULL,
  region_id TEXT REFERENCES public.regions(id) ON DELETE SET NULL,
  city TEXT,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE SET NULL,
  verification_status TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('unverified', 'pending', 'verified')),
  is_demo BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_professional_slug ON public.professional_profiles(slug);
CREATE INDEX idx_professional_type ON public.professional_profiles(professional_type);

CREATE TRIGGER set_professional_profiles_updated_at
  BEFORE UPDATE ON public.professional_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 4. TALENT PROFILES
CREATE TABLE IF NOT EXISTS public.talent_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
  slug TEXT NOT NULL UNIQUE,
  date_of_birth DATE NOT NULL,
  gender TEXT DEFAULT 'M',
  sport_id TEXT NOT NULL REFERENCES public.sports(id) ON DELETE RESTRICT,
  discipline_id TEXT REFERENCES public.disciplines(id) ON DELETE SET NULL,
  primary_position_id TEXT REFERENCES public.positions_specialties(id) ON DELETE SET NULL,
  secondary_positions TEXT[] DEFAULT '{}',
  region_id TEXT NOT NULL REFERENCES public.regions(id) ON DELETE RESTRICT,
  city TEXT NOT NULL,
  dominant_side TEXT DEFAULT 'Droit',
  height_cm NUMERIC(5,2),
  weight_kg NUMERIC(5,2),
  bio TEXT,
  current_organization_id UUID REFERENCES public.organizations(id) ON DELETE SET NULL,
  availability_status TEXT NOT NULL DEFAULT 'available',
  verification_status TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('unverified', 'pending', 'verified')),
  profile_visibility TEXT NOT NULL DEFAULT 'public' CHECK (profile_visibility IN ('public', 'registered_only', 'private')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_talents_slug ON public.talent_profiles(slug);
CREATE INDEX idx_talents_sport ON public.talent_profiles(sport_id);
CREATE INDEX idx_talents_region ON public.talent_profiles(region_id);

CREATE TRIGGER set_talent_profiles_updated_at
  BEFORE UPDATE ON public.talent_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Function to compute whether a talent is currently a minor (< 18 years old)
-- STABLE because it evaluates relative to CURRENT_DATE (never IMMUTABLE)
CREATE OR REPLACE FUNCTION public.is_talent_minor(p_dob DATE)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
AS $$
  SELECT
    p_dob IS NOT NULL
    AND p_dob > (CURRENT_DATE - INTERVAL '18 years')::date;
$$;

-- 5. TALENT PRIVATE CONTACTS & MINOR SAFETY
-- STRICT RULE: Coordonnées privées et informations tuteurs séparées des profils publics
CREATE TABLE IF NOT EXISTS public.talent_private_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  talent_id UUID NOT NULL UNIQUE REFERENCES public.talent_profiles(id) ON DELETE CASCADE,
  private_phone TEXT,
  private_email TEXT,
  private_address TEXT,
  guardian_name TEXT,
  guardian_relationship TEXT,
  guardian_phone TEXT,
  guardian_email TEXT,
  guardian_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  is_guardian_authorized BOOLEAN NOT NULL DEFAULT FALSE,
  is_shared_with_recruiters BOOLEAN NOT NULL DEFAULT FALSE,
  parental_consent_verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_talent_private_contacts_updated_at
  BEFORE UPDATE ON public.talent_private_contacts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
