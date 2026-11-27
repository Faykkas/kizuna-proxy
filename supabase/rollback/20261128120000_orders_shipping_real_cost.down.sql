-- Retour arrière de 20261128120000_orders_shipping_real_cost.sql.
-- Supprime la colonne shipping_real_cost_jpy : les coûts réels d'envoi saisis sont perdus (le reste de la commande ne bouge pas).
alter table public.orders drop constraint if exists orders_shipping_real_cost_jpy_check;
alter table public.orders drop column if exists shipping_real_cost_jpy;
