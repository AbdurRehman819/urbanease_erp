-- Urbanease Footwear Factory ERP PostgreSQL Schema

DROP TABLE IF EXISTS purchase_order_extras, purchase_order_lines, purchase_orders CASCADE;

CREATE TABLE IF NOT EXISTS factory_settings (
  key VARCHAR(64) PRIMARY KEY,
  value TEXT NOT NULL,
  description TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS sizes (
  size_code VARCHAR(10) PRIMARY KEY,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS articles (
  code VARCHAR(30) PRIMARY KEY,
  is_single_size_packed BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS colors (
  name VARCHAR(50) PRIMARY KEY,
  is_primary_column BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS inventory_items (
  id SERIAL PRIMARY KEY,
  sr_no INT,
  name VARCHAR(120) UNIQUE NOT NULL,
  category VARCHAR(60) NOT NULL DEFAULT 'General Store',
  unit VARCHAR(30) NOT NULL DEFAULT 'pcs',
  min_level NUMERIC(12, 2),
  is_insole_packet BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ensure column exists if upgrading from earlier schema
ALTER TABLE inventory_items ADD COLUMN IF NOT EXISTS category VARCHAR(60) NOT NULL DEFAULT 'General Store';

CREATE TABLE IF NOT EXISTS inventory_transactions (
  id SERIAL PRIMARY KEY,
  tx_date DATE NOT NULL,
  item_id INT NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
  tx_type VARCHAR(10) NOT NULL CHECK (tx_type IN ('IN', 'OUT')),
  qty NUMERIC(12, 2) NOT NULL CHECK (qty > 0),
  party_remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Direct Raw Uppers Received in pairs (no upper bag / carton multiplier)
CREATE TABLE IF NOT EXISTS upper_receipts (
  id SERIAL PRIMARY KEY,
  receipt_date DATE NOT NULL,
  article_code VARCHAR(30) NOT NULL,
  size_code VARCHAR(10) NOT NULL,
  color_name VARCHAR(50) NOT NULL,
  qty_pairs INT NOT NULL CHECK (qty_pairs > 0),
  supplier_remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS upper_strobel_logs (
  id SERIAL PRIMARY KEY,
  log_date DATE NOT NULL,
  direction VARCHAR(10) NOT NULL CHECK (direction IN ('OUT', 'IN')),
  article_code VARCHAR(30) NOT NULL,
  size_code VARCHAR(10) NOT NULL,
  color_name VARCHAR(50) NOT NULL,
  qty_pairs INT NOT NULL CHECK (qty_pairs > 0),
  remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS assembly_issues (
  id SERIAL PRIMARY KEY,
  issue_date DATE NOT NULL,
  article_code VARCHAR(30) NOT NULL,
  size_code VARCHAR(10) NOT NULL,
  color_name VARCHAR(50) NOT NULL,
  qty_pairs INT NOT NULL CHECK (qty_pairs > 0),
  remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS insole_movements (
  id SERIAL PRIMARY KEY,
  move_date DATE NOT NULL,
  stage VARCHAR(20) NOT NULL CHECK (stage IN ('TO_PRINTING', 'TO_ASSEMBLY')),
  size_code VARCHAR(10) NOT NULL,
  qty_insoles INT NOT NULL CHECK (qty_insoles > 0),
  remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS finished_goods_logs (
  id SERIAL PRIMARY KEY,
  pack_date DATE NOT NULL,
  article_code VARCHAR(30) NOT NULL,
  color_name VARCHAR(50) NOT NULL,
  grade VARCHAR(5) NOT NULL DEFAULT 'A' CHECK (grade IN ('A', 'B', 'C')),
  cartons INT NOT NULL DEFAULT 0 CHECK (cartons >= 0),
  packing_mode VARCHAR(20) NOT NULL DEFAULT 'regular' CHECK (packing_mode IN ('regular', 'cut_size', 'loose')),
  p_36 INT NOT NULL DEFAULT 0,
  p_37 INT NOT NULL DEFAULT 0,
  p_38 INT NOT NULL DEFAULT 0,
  p_39 INT NOT NULL DEFAULT 0,
  p_40 INT NOT NULL DEFAULT 0,
  p_41 INT NOT NULL DEFAULT 0,
  remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dispatch_logs (
  id SERIAL PRIMARY KEY,
  dispatch_date DATE NOT NULL,
  article_code VARCHAR(30) NOT NULL,
  color_name VARCHAR(50) NOT NULL,
  grade VARCHAR(5) NOT NULL DEFAULT 'A' CHECK (grade IN ('A', 'B', 'C')),
  cartons INT NOT NULL DEFAULT 0 CHECK (cartons >= 0),
  packing_mode VARCHAR(20) NOT NULL DEFAULT 'regular' CHECK (packing_mode IN ('regular', 'cut_size', 'loose')),
  p_36 INT NOT NULL DEFAULT 0,
  p_37 INT NOT NULL DEFAULT 0,
  p_38 INT NOT NULL DEFAULT 0,
  p_39 INT NOT NULL DEFAULT 0,
  p_40 INT NOT NULL DEFAULT 0,
  p_41 INT NOT NULL DEFAULT 0,
  invoice_no VARCHAR(80) DEFAULT '',
  gate_pass_no VARCHAR(80) DEFAULT '',
  unit_rate NUMERIC(12, 2),
  is_sample BOOLEAN NOT NULL DEFAULT FALSE,
  issue_reason VARCHAR(30) NOT NULL DEFAULT 'sale',
  customer_remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE dispatch_logs ADD COLUMN IF NOT EXISTS invoice_no VARCHAR(80) DEFAULT '';
ALTER TABLE dispatch_logs ADD COLUMN IF NOT EXISTS gate_pass_no VARCHAR(80) DEFAULT '';
ALTER TABLE dispatch_logs ADD COLUMN IF NOT EXISTS unit_rate NUMERIC(12, 2);
ALTER TABLE dispatch_logs ADD COLUMN IF NOT EXISTS is_sample BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE dispatch_logs ADD COLUMN IF NOT EXISTS issue_reason VARCHAR(30) NOT NULL DEFAULT 'sale';

CREATE SEQUENCE IF NOT EXISTS invoice_no_seq START 1001;

CREATE TABLE IF NOT EXISTS dispatch_invoices (
  id SERIAL PRIMARY KEY,
  invoice_no VARCHAR(80) UNIQUE NOT NULL,
  dispatch_date DATE NOT NULL,
  customer_name VARCHAR(150) NOT NULL,
  reference_party VARCHAR(150) DEFAULT '',
  customer_contact VARCHAR(80) DEFAULT '',
  customer_address TEXT DEFAULT '',
  gate_pass_no VARCHAR(80) NOT NULL DEFAULT '',
  discount_per_pair NUMERIC(12, 2) NOT NULL DEFAULT 0,
  notes TEXT DEFAULT '',
  subtotal NUMERIC(14, 2) NOT NULL DEFAULT 0,
  total_discount NUMERIC(14, 2) NOT NULL DEFAULT 0,
  grand_total NUMERIC(14, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE dispatch_invoices ADD COLUMN IF NOT EXISTS reference_party VARCHAR(150) DEFAULT '';

CREATE TABLE IF NOT EXISTS loose_carton_conversions (
  id SERIAL PRIMARY KEY,
  convert_date DATE NOT NULL,
  article_code VARCHAR(30) NOT NULL,
  color_name VARCHAR(50) NOT NULL,
  grade VARCHAR(5) NOT NULL DEFAULT 'A' CHECK (grade IN ('A', 'B', 'C')),
  p_36 INT NOT NULL CHECK (p_36 >= 1),
  p_37 INT NOT NULL CHECK (p_37 >= 1),
  p_38 INT NOT NULL CHECK (p_38 >= 1),
  p_39 INT NOT NULL CHECK (p_39 >= 1),
  p_40 INT NOT NULL CHECK (p_40 >= 1),
  p_41 INT NOT NULL CHECK (p_41 >= 1),
  remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS fixed_assets (
  id SERIAL PRIMARY KEY,
  sr_no INT,
  asset_name VARCHAR(150) NOT NULL,
  qty INT NOT NULL DEFAULT 1,
  location VARCHAR(100) DEFAULT '',
  condition VARCHAR(50) DEFAULT '',
  purchase_date DATE,
  cost_pkr NUMERIC(14, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS accounts (
  id SERIAL PRIMARY KEY,
  account_type VARCHAR(20) NOT NULL CHECK (account_type IN ('CUSTOMER', 'VENDOR')),
  name VARCHAR(150) NOT NULL,
  contact VARCHAR(80) DEFAULT '',
  address TEXT DEFAULT '',
  opening_balance NUMERIC(14, 2) NOT NULL DEFAULT 0,
  notes TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE (account_type, name)
);

CREATE TABLE IF NOT EXISTS account_transactions (
  id SERIAL PRIMARY KEY,
  account_id INT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  tx_date DATE NOT NULL,
  tx_type VARCHAR(20) NOT NULL CHECK (tx_type IN ('BILL', 'PAYMENT', 'ADJUSTMENT', 'RETURN')),
  reference_no VARCHAR(80) DEFAULT '',
  payment_method VARCHAR(40) DEFAULT 'Cash',
  amount NUMERIC(14, 2) NOT NULL CHECK (amount > 0),
  remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE account_transactions DROP CONSTRAINT IF EXISTS account_transactions_tx_type_check;
ALTER TABLE account_transactions ADD CONSTRAINT account_transactions_tx_type_check CHECK (tx_type IN ('BILL', 'PAYMENT', 'ADJUSTMENT', 'RETURN'));

CREATE TABLE IF NOT EXISTS scrap_sales (
  id SERIAL PRIMARY KEY,
  sale_date DATE NOT NULL,
  item_type VARCHAR(120) NOT NULL,
  qty NUMERIC(12, 2) NOT NULL DEFAULT 1,
  unit VARCHAR(30) DEFAULT 'pcs',
  buyer_name VARCHAR(150) NOT NULL DEFAULT 'Scrap Buyer',
  payment_method VARCHAR(40) DEFAULT 'Cash',
  received_status VARCHAR(20) NOT NULL DEFAULT 'PAID' CHECK (received_status IN ('PAID', 'CREDIT')),
  amount NUMERIC(14, 2) NOT NULL CHECK (amount > 0),
  remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_accounts_type_name ON accounts(account_type, name);
CREATE INDEX IF NOT EXISTS idx_account_tx_account ON account_transactions(account_id, tx_date);

CREATE TABLE IF NOT EXISTS daily_expenses (
  id SERIAL PRIMARY KEY,
  expense_date DATE NOT NULL,
  category VARCHAR(80) NOT NULL DEFAULT 'General',
  description VARCHAR(200) NOT NULL,
  paid_to VARCHAR(120) DEFAULT '',
  payment_method VARCHAR(40) DEFAULT 'Cash',
  amount NUMERIC(14, 2) NOT NULL CHECK (amount > 0),
  remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employees (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  department VARCHAR(80) DEFAULT 'Production',
  designation VARCHAR(80) DEFAULT '',
  contact VARCHAR(80) DEFAULT '',
  monthly_salary NUMERIC(14, 2) NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS salary_payments (
  id SERIAL PRIMARY KEY,
  employee_id INT NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  pay_month VARCHAR(10) NOT NULL,
  pay_date DATE NOT NULL,
  base_salary NUMERIC(14, 2) NOT NULL DEFAULT 0,
  absent_days INT NOT NULL DEFAULT 0,
  advance_deducted NUMERIC(14, 2) NOT NULL DEFAULT 0,
  bonus NUMERIC(14, 2) NOT NULL DEFAULT 0,
  deduction NUMERIC(14, 2) NOT NULL DEFAULT 0,
  net_paid NUMERIC(14, 2) NOT NULL CHECK (net_paid >= 0),
  payment_method VARCHAR(40) DEFAULT 'Cash',
  remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE salary_payments ADD COLUMN IF NOT EXISTS absent_days INT NOT NULL DEFAULT 0;
ALTER TABLE salary_payments ADD COLUMN IF NOT EXISTS advance_deducted NUMERIC(14, 2) NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS employee_advances (
  id SERIAL PRIMARY KEY,
  employee_id INT NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  advance_date DATE NOT NULL,
  pay_month VARCHAR(10) NOT NULL,
  amount NUMERIC(14, 2) NOT NULL CHECK (amount > 0),
  payment_method VARCHAR(40) DEFAULT 'Cash',
  remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS capital_entries (
  id SERIAL PRIMARY KEY,
  entry_date DATE NOT NULL,
  entry_type VARCHAR(20) NOT NULL CHECK (entry_type IN ('CAPITAL_IN', 'DRAWINGS')),
  partner_name VARCHAR(120) NOT NULL DEFAULT 'Owner',
  payment_method VARCHAR(40) DEFAULT 'Cash',
  amount NUMERIC(14, 2) NOT NULL CHECK (amount > 0),
  remarks TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_daily_expenses_date ON daily_expenses(expense_date);
CREATE INDEX IF NOT EXISTS idx_salary_payments_month ON salary_payments(pay_month, employee_id);
CREATE INDEX IF NOT EXISTS idx_employee_advances_month ON employee_advances(pay_month, employee_id);
CREATE INDEX IF NOT EXISTS idx_capital_entries_date ON capital_entries(entry_date);

CREATE INDEX IF NOT EXISTS idx_inv_tx_item ON inventory_transactions(item_id, tx_type);
CREATE INDEX IF NOT EXISTS idx_upper_rec_art_col_size ON upper_receipts(article_code, color_name, size_code);
CREATE INDEX IF NOT EXISTS idx_strobel_art_col_size ON upper_strobel_logs(article_code, color_name, size_code, direction);
CREATE INDEX IF NOT EXISTS idx_assembly_art_col_size ON assembly_issues(article_code, color_name, size_code);
CREATE INDEX IF NOT EXISTS idx_insole_stage_size ON insole_movements(stage, size_code);
CREATE INDEX IF NOT EXISTS idx_fg_art_col_grade ON finished_goods_logs(article_code, color_name, grade);
CREATE INDEX IF NOT EXISTS idx_dispatch_art_col_grade ON dispatch_logs(article_code, color_name, grade);
