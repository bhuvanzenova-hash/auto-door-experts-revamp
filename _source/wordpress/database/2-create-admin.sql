-- Run this after 1-autodoor-database.sql. Edit the four lines below first.
-- If the password line is left as it is, no account is created.

SET @site  = 'https://theautodoorexperts.com.au';   -- web address of this site, no slash at the end
SET @login = 'siteadmin';                           -- username
SET @email = 'you@example.com';                     -- your email
SET @pass  = 'PUT-A-LONG-PASSWORD-HERE';            -- at least 12 characters; change it again after logging in

-- Nothing below needs editing ------------------------------------------------

INSERT INTO ade_users (ID, user_login, user_pass, user_nicename, user_email, user_registered, display_name)
SELECT 1, @login, MD5(@pass), @login, @email, NOW(), @login FROM DUAL
WHERE @pass <> 'PUT-A-LONG-PASSWORD-HERE' AND CHAR_LENGTH(@pass) >= 12;

INSERT INTO ade_usermeta (user_id, meta_key, meta_value)
SELECT ID, 'ade_capabilities', 'a:1:{s:13:"administrator";b:1;}' FROM ade_users WHERE ID = 1;

INSERT INTO ade_usermeta (user_id, meta_key, meta_value)
SELECT ID, 'ade_user_level', '10' FROM ade_users WHERE ID = 1;

UPDATE ade_options SET option_value = @email WHERE option_name = 'admin_email';
UPDATE ade_options SET option_value = @site WHERE option_name IN ('siteurl', 'home');
UPDATE ade_posts SET post_content = REPLACE(post_content, 'https://theautodoorexperts.com.au', @site), guid = REPLACE(guid, 'https://theautodoorexperts.com.au', @site);
