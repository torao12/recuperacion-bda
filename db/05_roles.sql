DO
$do$
BEGIN
   IF NOT EXISTS (
      SELECT FROM pg_catalog.pg_roles
      WHERE  rolname = 'app_user') THEN
      CREATE ROLE app_user WITH LOGIN PASSWORD 'secure_password_123';
   END IF;
END
$do$;

GRANT CONNECT ON DATABASE reportes_db TO app_user;
GRANT USAGE ON SCHEMA public TO app_user;
GRANT SELECT ON vw_category_performance TO app_user;
GRANT SELECT ON vw_vip_customers TO app_user;
GRANT SELECT ON vw_monthly_growth TO app_user;
GRANT SELECT ON vw_product_rankings TO app_user;
GRANT SELECT ON vw_regional_risks TO app_user;
REVOKE ALL ON orders FROM app_user;
REVOKE ALL ON users FROM app_user;
REVOKE ALL ON products FROM app_user;