
DROP POLICY "public read active faqs" ON public.faqs;
CREATE POLICY "public read active faqs" ON public.faqs FOR SELECT USING (is_active = true);
DROP POLICY "public read care" ON public.care_services;
CREATE POLICY "public read care" ON public.care_services FOR SELECT USING (is_active = true);
DROP POLICY "public read about" ON public.about_sections;
CREATE POLICY "public read about" ON public.about_sections FOR SELECT USING (is_active = true);

CREATE POLICY "admins read all faqs" ON public.faqs FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE POLICY "admins read all care" ON public.care_services FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE POLICY "admins read all about" ON public.about_sections FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));

REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_admin(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_admin(uuid) TO authenticated, service_role;
