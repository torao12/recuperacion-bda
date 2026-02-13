CREATE OR REPLACE VIEW vw_category_performance AS
SELECT 
    p.category,
    COUNT(DISTINCT oi.order_id) as total_sales_count,
    SUM(oi.quantity) as total_items_sold,
    SUM(oi.quantity * oi.unit_price) as total_revenue,
    AVG(oi.unit_price) as avg_item_price
FROM order_items oi
JOIN products p ON oi.product_id = p.id
JOIN orders o ON oi.order_id = o.id
WHERE o.status = 'completed'
GROUP BY p.category;

CREATE OR REPLACE VIEW vw_vip_customers AS
SELECT 
    u.name,
    u.country,
    COUNT(o.id) as completed_orders,
    SUM(oi.quantity * oi.unit_price) as total_spent,
    CASE 
        WHEN SUM(oi.quantity * oi.unit_price) > 1000 THEN 'Platinum'
        WHEN SUM(oi.quantity * oi.unit_price) > 500 THEN 'Gold'
        ELSE 'Silver'
    END as customer_tier,
    (SUM(oi.quantity * oi.unit_price) / NULLIF(COUNT(o.id), 0)) as avg_ticket_value
FROM users u
JOIN orders o ON u.id = o.user_id
JOIN order_items oi ON o.id = oi.order_id
WHERE o.status = 'completed'
GROUP BY u.id, u.name, u.country
HAVING COUNT(o.id) >= 1;

CREATE OR REPLACE VIEW vw_monthly_growth AS
WITH monthly_stats AS (
    SELECT 
        TO_CHAR(o.created_at, 'YYYY-MM') as sales_month,
        SUM(oi.quantity * oi.unit_price) as monthly_revenue
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    WHERE o.status = 'completed'
    GROUP BY TO_CHAR(o.created_at, 'YYYY-MM')
)
SELECT 
    sales_month,
    monthly_revenue,
    LAG(monthly_revenue) OVER (ORDER BY sales_month) as previous_month_revenue,
    COALESCE(
        ROUND(
            ((monthly_revenue - LAG(monthly_revenue) OVER (ORDER BY sales_month)) / 
            NULLIF(LAG(monthly_revenue) OVER (ORDER BY sales_month), 0)) * 100, 
        2), 
    0) as growth_percentage
FROM monthly_stats;

CREATE OR REPLACE VIEW vw_product_rankings AS
SELECT 
    p.name as product_name,
    p.category,
    SUM(oi.quantity) as total_units_sold,
    DENSE_RANK() OVER (PARTITION BY p.category ORDER BY SUM(oi.quantity) DESC) as rank_in_category
FROM products p
JOIN order_items oi ON p.id = oi.product_id
JOIN orders o ON oi.order_id = o.id
WHERE o.status = 'completed'
GROUP BY p.id, p.name, p.category;

CREATE OR REPLACE VIEW vw_regional_risks AS
SELECT 
    u.country,
    COUNT(o.id) as total_orders,
    SUM(CASE WHEN o.status IN ('cancelled', 'refunded') THEN 1 ELSE 0 END) as problem_orders,
    ROUND(
        (SUM(CASE WHEN o.status IN ('cancelled', 'refunded') THEN 1 ELSE 0 END)::decimal / COUNT(o.id)) * 100, 
    2) as failure_rate_percentage
FROM users u
JOIN orders o ON u.id = o.user_id
GROUP BY u.country
HAVING COUNT(o.id) > 1;