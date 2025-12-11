-- Seed data for Payment Collection App (MySQL)
-- Sample customers with loan details

INSERT INTO customers (account_number, customer_name, issue_date, interest_rate, tenure, emi_due, loan_amount)
VALUES 
    ('ACC001', 'Rajesh Kumar', '2024-01-15', 12.50, 24, 15000.00, 300000.00),
    ('ACC002', 'Priya Sharma', '2024-03-01', 11.75, 36, 12500.00, 400000.00),
    ('ACC003', 'Amit Patel', '2023-11-20', 13.00, 48, 18000.00, 750000.00),
    ('ACC004', 'Sneha Reddy', '2024-06-10', 10.50, 12, 22000.00, 250000.00),
    ('ACC005', 'Mohammed Khan', '2024-02-28', 12.00, 60, 9500.00, 500000.00)
ON DUPLICATE KEY UPDATE customer_name = customer_name;

-- Sample payment history
INSERT INTO payments (customer_id, account_number, payment_amount, status, payment_date)
VALUES 
    (1, 'ACC001', 15000.00, 'completed', '2024-02-15'),
    (1, 'ACC001', 15000.00, 'completed', '2024-03-15'),
    (2, 'ACC002', 12500.00, 'completed', '2024-04-01'),
    (3, 'ACC003', 18000.00, 'completed', '2023-12-20'),
    (3, 'ACC003', 18000.00, 'completed', '2024-01-20');
