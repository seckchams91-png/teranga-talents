-- ====================================================================
-- MIGRATION 5: Row Level Security (RLS) Policies & Anti-Tampering Triggers
-- Hardened against role escalation, self-verification, and unauthorized minor contact leaks.
-- ====================================================================

-- 1. Enable RLS on all public tables
ALTER TABLE public.regions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.disciplines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.positions_specialties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.professional_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.talent_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.talent_private_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.talent_career_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.talent_season_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.talent_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunity_requirements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_talents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shortlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shortlist_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.verification_requests ENABLE ROW LEVEL SECURITY;

-- 2. LOOKUP TABLES POLICIES (Public read-only)
CREATE POLICY "Public read regions" ON public.regions FOR SELECT USING (true);
CREATE POLICY "Public read sports" ON public.sports FOR SELECT USING (true);
CREATE POLICY "Public read disciplines" ON public.disciplines FOR SELECT USING (true);
CREATE POLICY "Public read positions" ON public.positions_specialties FOR SELECT USING (true);

-- 3. PROFILES POLICIES & AUDITED PUBLIC VIEW
-- Dedicated view for public discovery: strictly exposes non-sensitive identity fields.
-- security_invoker = true enforces caller permissions and RLS on public.profiles.
CREATE OR REPLACE VIEW public.public_profiles
WITH (security_invoker = true) AS
  SELECT
    id,
    display_name,
    avatar_url,
    role
  FROM public.profiles;

GRANT SELECT ON public.public_profiles TO anon, authenticated;

-- RLS on public.profiles
CREATE POLICY "Public can view basic profiles"
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own non-role profile fields"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile at signup"
  ON public.profiles FOR INSERT
  WITH CHECK (
    auth.uid() = id
    AND role IN ('talent', 'organization', 'professional')
  );

-- 4. ANTI-TAMPERING TRIGGER: PREVENT ROLE ESCALATION
-- Regular users can NEVER modify profiles.role to become admin or alter their business role.
CREATE OR REPLACE FUNCTION public.prevent_role_escalation()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    ) THEN
      RAISE EXCEPTION 'Interdiction de modification du rôle : seul un administrateur peut modifier un rôle utilisateur.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_prevent_role_escalation
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.prevent_role_escalation();

-- 5. ANTI-TAMPERING TRIGGER: PREVENT ADMIN ROLE CREATION ON SIGNUP
-- Public signups can NEVER assign role = 'admin'
CREATE OR REPLACE FUNCTION public.validate_profile_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NEW.role = 'admin' THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    ) THEN
      RAISE EXCEPTION 'Attribution du rôle admin interdite lors d’une inscription publique.';
    END IF;
  END IF;

  IF NEW.role NOT IN ('talent', 'organization', 'professional') THEN
    NEW.role := 'talent';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_validate_profile_insert
  BEFORE INSERT ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.validate_profile_insert();

-- 6. ANTI-TAMPERING TRIGGER: PREVENT SELF-VERIFICATION (INSERT & UPDATE)
-- Profile owners CANNOT change verification_status -> 'verified'. Only admins can verify.
CREATE OR REPLACE FUNCTION public.prevent_self_verification()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  -- On INSERT: must start as 'unverified' unless inserted by an admin
  IF TG_OP = 'INSERT' THEN
    IF NEW.verification_status IS DISTINCT FROM 'unverified' THEN
      IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin') THEN
        NEW.verification_status := 'unverified';
      END IF;
    END IF;
  END IF;

  -- On UPDATE: only admin can promote to 'verified'
  IF TG_OP = 'UPDATE' THEN
    IF NEW.verification_status = 'verified' AND (OLD.verification_status IS DISTINCT FROM 'verified') THEN
      IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin') THEN
        RAISE EXCEPTION 'Seul un administrateur habilité peut certifier cette entité (verification_status = verified)';
      END IF;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER check_org_verification_status
  BEFORE INSERT OR UPDATE ON public.organizations
  FOR EACH ROW EXECUTE FUNCTION public.prevent_self_verification();

CREATE TRIGGER check_pro_verification_status
  BEFORE INSERT OR UPDATE ON public.professional_profiles
  FOR EACH ROW EXECUTE FUNCTION public.prevent_self_verification();

CREATE TRIGGER check_talent_verification_status
  BEFORE INSERT OR UPDATE ON public.talent_profiles
  FOR EACH ROW EXECUTE FUNCTION public.prevent_self_verification();

-- 7. ORGANIZATIONS POLICIES
CREATE POLICY "Public can view organizations"
  ON public.organizations FOR SELECT
  USING (true);

CREATE POLICY "Owners can insert organizations"
  ON public.organizations FOR INSERT
  WITH CHECK (auth.uid() = owner_user_id AND verification_status = 'unverified');

CREATE POLICY "Owners can update their organizations"
  ON public.organizations FOR UPDATE
  USING (auth.uid() = owner_user_id)
  WITH CHECK (auth.uid() = owner_user_id);

-- 8. PROFESSIONAL PROFILES POLICIES
-- E. Un professionnel individuel n'hérite pas automatiquement des privilèges d'une organisation
CREATE POLICY "Public can view professionals"
  ON public.professional_profiles FOR SELECT
  USING (true);

CREATE POLICY "Professionals can insert own profile"
  ON public.professional_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id AND verification_status = 'unverified');

CREATE POLICY "Professionals can update own profile"
  ON public.professional_profiles FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 9. TALENT PROFILES POLICIES
-- A. Talent A ne peut pas modifier Talent B
CREATE POLICY "Public can view public talent profiles"
  ON public.talent_profiles FOR SELECT
  USING (
    profile_visibility = 'public'
    OR (profile_visibility = 'registered_only' AND auth.role() = 'authenticated')
    OR (auth.uid() = user_id)
  );

CREATE POLICY "Talents can insert own profile"
  ON public.talent_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id AND verification_status = 'unverified');

CREATE POLICY "Talents can update own profile"
  ON public.talent_profiles FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 10. TALENT PRIVATE CONTACTS & STRICT GUARDIAN / MINOR PROTECTION
-- F. Anonymous users CANNOT read private contacts.
-- G. Organizations receiving applications CANNOT directly read private contacts of minors.
-- Contacts accessible ONLY to:
-- - The talent user themselves
-- - The explicitly authorized guardian
-- - Authorized platform administrators
CREATE POLICY "Talents and guardians can view private contacts"
  ON public.talent_private_contacts FOR SELECT
  USING (
    auth.role() = 'authenticated'
    AND (
      talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
      OR (guardian_user_id = auth.uid() AND is_guardian_authorized = TRUE)
      OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    )
  );

CREATE POLICY "Talents can insert own private contacts"
  ON public.talent_private_contacts FOR INSERT
  WITH CHECK (
    talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
    AND is_guardian_authorized = FALSE
  );

CREATE POLICY "Talents can update own private contacts"
  ON public.talent_private_contacts FOR UPDATE
  USING (
    talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
  )
  WITH CHECK (
    talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
  );

-- Anti-tampering on guardian authorization
CREATE OR REPLACE FUNCTION public.protect_guardian_authorization()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NEW.is_guardian_authorized = TRUE AND (OLD.is_guardian_authorized IS DISTINCT FROM TRUE) THEN
    IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin') THEN
      RAISE EXCEPTION 'Seul un administrateur peut valider l''autorisation légale d''un représentant ou tuteur (is_guardian_authorized).';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_protect_guardian_authorization
  BEFORE UPDATE ON public.talent_private_contacts
  FOR EACH ROW EXECUTE FUNCTION public.protect_guardian_authorization();

-- 11. TALENT CAREER ENTRIES & STATS
CREATE POLICY "Public can view career entries of visible talents"
  ON public.talent_career_entries FOR SELECT
  USING (
    talent_id IN (
      SELECT id FROM public.talent_profiles
      WHERE profile_visibility = 'public'
         OR (profile_visibility = 'registered_only' AND auth.role() = 'authenticated')
         OR user_id = auth.uid()
    )
  );

CREATE POLICY "Talents can manage own career entries"
  ON public.talent_career_entries FOR ALL
  USING (
    talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Public can view stats of visible talents"
  ON public.talent_season_stats FOR SELECT
  USING (
    talent_id IN (
      SELECT id FROM public.talent_profiles
      WHERE profile_visibility = 'public'
         OR (profile_visibility = 'registered_only' AND auth.role() = 'authenticated')
         OR user_id = auth.uid()
    )
  );

CREATE POLICY "Talents can manage own stats"
  ON public.talent_season_stats FOR ALL
  USING (
    talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
  );

-- 12. TALENT VIDEOS POLICIES
CREATE POLICY "Public can view approved public videos"
  ON public.talent_videos FOR SELECT
  USING (
    (visibility = 'public' AND moderation_status = 'approved')
    OR (visibility = 'registered_only' AND moderation_status = 'approved' AND auth.role() = 'authenticated')
    OR talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Talents can manage own videos"
  ON public.talent_videos FOR ALL
  USING (
    talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
  );

-- 13. OPPORTUNITIES POLICIES
CREATE POLICY "Public can view published opportunities"
  ON public.opportunities FOR SELECT
  USING (
    status = 'published'
    OR organization_id IN (SELECT id FROM public.organizations WHERE owner_user_id = auth.uid())
  );

CREATE POLICY "Organizations can manage own opportunities"
  ON public.opportunities FOR ALL
  USING (
    organization_id IN (SELECT id FROM public.organizations WHERE owner_user_id = auth.uid())
  );

CREATE POLICY "Public can view opportunity requirements"
  ON public.opportunity_requirements FOR SELECT
  USING (true);

CREATE POLICY "Organizations can manage opportunity requirements"
  ON public.opportunity_requirements FOR ALL
  USING (
    opportunity_id IN (
      SELECT o.id FROM public.opportunities o
      JOIN public.organizations org ON org.id = o.organization_id
      WHERE org.owner_user_id = auth.uid()
    )
  );

-- 14. APPLICATIONS POLICIES
-- B. Organisation A ne peut PAS lire les candidatures d'une opportunité d'Organisation B
CREATE POLICY "Applications viewable by applicant talent or recipient organization"
  ON public.applications FOR SELECT
  USING (
    -- The candidate talent who applied
    talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
    OR
    -- The organization owning this specific opportunity
    opportunity_id IN (
      SELECT o.id FROM public.opportunities o
      JOIN public.organizations org ON org.id = o.organization_id
      WHERE org.owner_user_id = auth.uid()
    )
  );

CREATE POLICY "Talents can submit applications"
  ON public.applications FOR INSERT
  WITH CHECK (
    talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Organizations can update status of received applications"
  ON public.applications FOR UPDATE
  USING (
    opportunity_id IN (
      SELECT o.id FROM public.opportunities o
      JOIN public.organizations org ON org.id = o.organization_id
      WHERE org.owner_user_id = auth.uid()
    )
  );

-- 15. APPLICATION NOTES POLICIES
-- B. Organisation A ne peut PAS lire les notes internes d'Organisation B
-- C. Un talent ne peut JAMAIS lire application_notes
CREATE POLICY "Organizations can view notes on their own applications"
  ON public.application_notes FOR SELECT
  USING (
    application_id IN (
      SELECT a.id FROM public.applications a
      JOIN public.opportunities o ON o.id = a.opportunity_id
      JOIN public.organizations org ON org.id = o.organization_id
      WHERE org.owner_user_id = auth.uid()
    )
  );

CREATE POLICY "Organizations can insert notes on their own applications"
  ON public.application_notes FOR INSERT
  WITH CHECK (
    auth.uid() = author_user_id
    AND application_id IN (
      SELECT a.id FROM public.applications a
      JOIN public.opportunities o ON o.id = a.opportunity_id
      JOIN public.organizations org ON org.id = o.organization_id
      WHERE org.owner_user_id = auth.uid()
    )
  );

CREATE POLICY "Authors can update own notes"
  ON public.application_notes FOR UPDATE
  USING (author_user_id = auth.uid())
  WITH CHECK (author_user_id = auth.uid());

-- 16. SHORTLISTS & SAVED TALENTS POLICIES
-- B. Organisation A ne peut PAS lire les shortlists d'Organisation B
CREATE POLICY "Organizations can manage own saved talents"
  ON public.saved_talents FOR ALL
  USING (
    organization_id IN (SELECT id FROM public.organizations WHERE owner_user_id = auth.uid())
  );

CREATE POLICY "Organizations can manage own shortlists"
  ON public.shortlists FOR ALL
  USING (
    organization_id IN (SELECT id FROM public.organizations WHERE owner_user_id = auth.uid())
  );

CREATE POLICY "Organizations can manage shortlist members"
  ON public.shortlist_members FOR ALL
  USING (
    shortlist_id IN (
      SELECT s.id FROM public.shortlists s
      JOIN public.organizations org ON org.id = s.organization_id
      WHERE org.owner_user_id = auth.uid()
    )
  );

-- 17. SAVED OPPORTUNITIES POLICIES
CREATE POLICY "Users can manage own saved opportunities"
  ON public.saved_opportunities FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 18. VERIFICATION REQUESTS POLICIES
CREATE POLICY "Users can view own verification requests"
  ON public.verification_requests FOR SELECT
  USING (
    auth.uid() = submitted_by
    OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Users can submit verification requests"
  ON public.verification_requests FOR INSERT
  WITH CHECK (
    auth.uid() = submitted_by
    AND status = 'pending'
  );

CREATE POLICY "Only admins can review verification requests"
  ON public.verification_requests FOR UPDATE
  USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );
