CREATE SCHEMA IF NOT EXISTS ops;
REVOKE ALL ON SCHEMA ops FROM PUBLIC, anon, authenticated;
CREATE TABLE IF NOT EXISTS ops.site_visits (
 day date NOT NULL, visit uuid NOT NULL,
 views integer NOT NULL DEFAULT 1 CHECK (views BETWEEN 1 AND 1000),
 last_seen timestamptz NOT NULL DEFAULT now(), last_path text NOT NULL,
 PRIMARY KEY(day,visit)
);
ALTER TABLE ops.site_visits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON ops.site_visits FROM PUBLIC, anon, authenticated;
CREATE OR REPLACE FUNCTION public.track_site_visit(p_visit uuid,p_path text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE today date := (now() AT TIME ZONE 'Africa/Dakar')::date;
BEGIN
 IF p_visit IS NULL OR p_path IS NULL OR NOT p_path = ANY(ARRAY['/','/talents','/talents/:profil','/opportunites','/opportunites/:offre','/structures','/structures/:fiche','/ecosysteme','/marketplace','/boutiques','/evenements','/actualites','/partenaires','/confiance','/confidentialite','/comparer']) THEN RETURN; END IF;
 INSERT INTO ops.site_visits AS v(day,visit,last_path) VALUES(today,p_visit,p_path)
 ON CONFLICT(day,visit) DO UPDATE SET views=v.views+1,last_seen=now(),last_path=excluded.last_path
 WHERE v.views<1000 AND (v.last_path<>excluded.last_path OR v.last_seen<now()-interval '3 seconds');
 IF random()<0.01 THEN DELETE FROM ops.site_visits WHERE day<today-89; END IF;
END $$;
REVOKE ALL ON FUNCTION public.track_site_visit(uuid,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.track_site_visit(uuid,text) TO anon, authenticated;
CREATE OR REPLACE FUNCTION public.site_traffic_daily(p_days integer DEFAULT 30)
RETURNS TABLE(day date,visits bigint,page_views bigint)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE today date := (now() AT TIME ZONE 'Africa/Dakar')::date;
BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.profiles WHERE id=auth.uid() AND role='admin') THEN RAISE EXCEPTION 'Accès administrateur requis' USING ERRCODE='42501'; END IF;
 RETURN QUERY SELECT d::date,count(v.visit),coalesce(sum(v.views),0)::bigint
 FROM generate_series(today-(greatest(1,least(coalesce(p_days,30),90))-1),today,interval '1 day') d
 LEFT JOIN ops.site_visits v ON v.day=d::date GROUP BY d ORDER BY d;
END $$;
REVOKE ALL ON FUNCTION public.site_traffic_daily(integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.site_traffic_daily(integer) TO authenticated;
NOTIFY pgrst, 'reload schema';
