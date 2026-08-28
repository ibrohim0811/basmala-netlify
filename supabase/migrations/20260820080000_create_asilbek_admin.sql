-- Bootstrap the owner account used by the hidden /badmin login page.
-- The username is converted by the app to asilbek@basmalafarm.local.
DO $$
DECLARE
  admin_user_id uuid;
BEGIN
  SELECT id
  INTO admin_user_id
  FROM auth.users
  WHERE email = 'asilbek@basmalafarm.local';

  IF admin_user_id IS NULL THEN
    admin_user_id := gen_random_uuid();

    INSERT INTO auth.users (
      id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
      confirmation_token, recovery_token
    ) VALUES (
      admin_user_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
      'asilbek@basmalafarm.local', crypt('112233', gen_salt('bf')), now(),
      '{"provider":"email","providers":["email"]}', '{"username":"asilbek"}', now(), now(), '', ''
    );

    INSERT INTO auth.identities (
      id, user_id, identity_data, provider, provider_id, created_at, updated_at, last_sign_in_at
    ) VALUES (
      gen_random_uuid(), admin_user_id,
      jsonb_build_object('sub', admin_user_id::text, 'email', 'asilbek@basmalafarm.local'),
      'email', 'asilbek@basmalafarm.local', now(), now(), now()
    );
  ELSE
    UPDATE auth.users
    SET encrypted_password = crypt('112233', gen_salt('bf')),
        email_confirmed_at = COALESCE(email_confirmed_at, now()),
        raw_user_meta_data = COALESCE(raw_user_meta_data, '{}'::jsonb) || '{"username":"asilbek"}'::jsonb,
        updated_at = now()
    WHERE id = admin_user_id;
  END IF;

  INSERT INTO public.user_roles (user_id, email, role)
  SELECT admin_user_id, 'asilbek@basmalafarm.local', 'super_admin'
  WHERE NOT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = admin_user_id
  );
END $$;
