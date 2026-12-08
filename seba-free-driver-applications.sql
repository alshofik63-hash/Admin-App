-- SEBA: waive the application fee for all existing driver applications.
-- This does NOT auto-approve drivers; admin approval is still required.
update public.driver_applications
set fee_amount = 0,
    payment_status = 'paid',
    payment_method = null,
    transaction_id = null
where fee_amount is distinct from 0
   or payment_status is distinct from 'paid'
   or payment_method is not null
   or transaction_id is not null;
