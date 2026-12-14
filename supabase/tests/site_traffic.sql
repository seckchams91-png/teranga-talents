BEGIN;
SELECT public.track_site_visit('910bd723-6001-48cf-bd23-2d49c6e543f1','/');
SELECT public.track_site_visit('910bd723-6001-48cf-bd23-2d49c6e543f1','/');
DO $$ BEGIN IF (SELECT views FROM ops.site_visits WHERE visit='910bd723-6001-48cf-bd23-2d49c6e543f1' AND day=CURRENT_DATE)<>1 THEN RAISE EXCEPTION 'Same-view deduplication failed'; END IF; END $$;
SELECT public.track_site_visit('910bd723-6001-48cf-bd23-2d49c6e543f1','/talents');
SELECT public.track_site_visit('910bd723-6001-48cf-bd23-2d49c6e543f2','/');
SELECT public.track_site_visit('910bd723-6001-48cf-bd23-2d49c6e543f3','/admin/statistiques');
DO $$ BEGIN
 IF (SELECT views FROM ops.site_visits WHERE visit='910bd723-6001-48cf-bd23-2d49c6e543f1' AND day=CURRENT_DATE)<>2 THEN RAISE EXCEPTION 'Page counts failed'; END IF;
 IF EXISTS(SELECT 1 FROM ops.site_visits WHERE visit='910bd723-6001-48cf-bd23-2d49c6e543f3') THEN RAISE EXCEPTION 'Private path was tracked'; END IF;
END $$;
SET LOCAL ROLE anon;
DO $$ BEGIN
 BEGIN PERFORM * FROM public.site_traffic_daily(7); RAISE EXCEPTION 'Anonymous statistics were readable'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN PERFORM * FROM ops.site_visits; RAISE EXCEPTION 'Anonymous raw data were readable'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
RESET ROLE;
SELECT set_config('request.jwt.claim.sub',coalesce((SELECT id::text FROM public.profiles WHERE role='admin' LIMIT 1),''),true) IS NOT NULL AS configured_test_identity;
SET LOCAL ROLE authenticated;
DO $$ BEGIN
 IF auth.uid() IS NOT NULL THEN
 IF (SELECT count(*) FROM public.site_traffic_daily(7))<>7 THEN RAISE EXCEPTION 'Daily zero-fill failed'; END IF;
 IF (SELECT count(*) FROM public.site_traffic_daily(999))<>90 THEN RAISE EXCEPTION 'Range clamp failed'; END IF;
 END IF;
END $$;
RESET ROLE;
SELECT set_config('request.jwt.claim.sub','910bd723-6001-48cf-bd23-2d49c6e543f3',true) IS NOT NULL AS configured_non_admin_identity;
SET LOCAL ROLE authenticated;
DO $$ BEGIN
 BEGIN PERFORM * FROM public.site_traffic_daily(7); RAISE EXCEPTION 'Non-admin statistics were readable'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
RESET ROLE;
ROLLBACK;
