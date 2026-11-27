-- Commandes : coût RÉEL d'envoi d'un colis (ce qui a été payé à la poste / au transporteur).
--
-- À côté de shipping_cost_jpy (livraison FACTURÉE au client), ce champ permet de voir la marge sur chaque colis
-- dans l'admin-v2 (Commandes et Comptabilité → « Marge sur les colis ») et de repérer un colis envoyé sans livraison
-- facturée. Vide (NULL) = pas encore renseigné ; 0 = envoi gratuit.
-- Ajout d'une colonne facultative : aucune donnée existante n'est modifiée, les règles d'accès de la table orders
-- s'appliquent telles quelles. Idempotent.
-- Retour arrière : supabase/rollback/20261128120000_orders_shipping_real_cost.down.sql

alter table public.orders add column if not exists shipping_real_cost_jpy integer;

alter table public.orders drop constraint if exists orders_shipping_real_cost_jpy_check;
alter table public.orders add constraint orders_shipping_real_cost_jpy_check
  check (shipping_real_cost_jpy is null or (shipping_real_cost_jpy >= 0 and shipping_real_cost_jpy <= 10000000));

comment on column public.orders.shipping_real_cost_jpy is 'Coût réel d''envoi payé au transporteur (¥). NULL = pas encore renseigné. Marge colis = shipping_cost_jpy − shipping_real_cost_jpy.';
