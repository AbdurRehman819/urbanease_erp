// Auto-generated from Factory_Inventory_System_v17_(1).xlsx and Sale_Invoices.pdf
const SIZES = [
  "36",
  "37",
  "38",
  "39",
  "40",
  "41"
];

const SETTINGS = [
  {
    "key": "insoles_per_packet",
    "value": "200",
    "description": "Insoles in ONE Insole Packet"
  },
  {
    "key": "insoles_per_shoe_pair",
    "value": "1",
    "description": "Insoles needed per shoe pair (1 = pairs, 2 = single pieces)"
  },
  {
    "key": "pairs_per_finished_carton",
    "value": "12",
    "description": "Pairs of shoes in ONE finished carton"
  },
  {
    "key": "pairs_per_size_regular_carton",
    "value": "2",
    "description": "Pairs of EACH size in a regular carton"
  },
  {
    "key": "factory_name",
    "value": "Urbanease Footwear",
    "description": "Factory display name"
  }
];

const ARTICLES = [
  {
    "code": "UE01",
    "is_single_size_packed": false,
    "sort_order": 1
  },
  {
    "code": "UE02",
    "is_single_size_packed": false,
    "sort_order": 2
  },
  {
    "code": "UE03",
    "is_single_size_packed": false,
    "sort_order": 3
  },
  {
    "code": "UE04",
    "is_single_size_packed": false,
    "sort_order": 4
  },
  {
    "code": "UE05",
    "is_single_size_packed": false,
    "sort_order": 5
  },
  {
    "code": "UE06",
    "is_single_size_packed": false,
    "sort_order": 6
  },
  {
    "code": "UE07",
    "is_single_size_packed": false,
    "sort_order": 7
  },
  {
    "code": "UE08",
    "is_single_size_packed": false,
    "sort_order": 8
  },
  {
    "code": "UE09",
    "is_single_size_packed": false,
    "sort_order": 9
  },
  {
    "code": "UE10",
    "is_single_size_packed": false,
    "sort_order": 10
  },
  {
    "code": "UE101",
    "is_single_size_packed": true,
    "sort_order": 11
  },
  {
    "code": "UE102",
    "is_single_size_packed": false,
    "sort_order": 12
  },
  {
    "code": "UE103",
    "is_single_size_packed": false,
    "sort_order": 13
  },
  {
    "code": "UE104",
    "is_single_size_packed": false,
    "sort_order": 14
  },
  {
    "code": "UE105",
    "is_single_size_packed": false,
    "sort_order": 15
  },
  {
    "code": "UE106",
    "is_single_size_packed": false,
    "sort_order": 16
  },
  {
    "code": "UE107",
    "is_single_size_packed": false,
    "sort_order": 17
  },
  {
    "code": "UE108",
    "is_single_size_packed": false,
    "sort_order": 18
  },
  {
    "code": "UE109",
    "is_single_size_packed": false,
    "sort_order": 19
  },
  {
    "code": "UE110",
    "is_single_size_packed": false,
    "sort_order": 20
  },
  {
    "code": "UE111",
    "is_single_size_packed": false,
    "sort_order": 21
  },
  {
    "code": "UE112",
    "is_single_size_packed": false,
    "sort_order": 22
  },
  {
    "code": "UE701",
    "is_single_size_packed": false,
    "sort_order": 23
  },
  {
    "code": "UE703",
    "is_single_size_packed": true,
    "sort_order": 24
  }
];

const COLORS = [
  {
    "name": "Black",
    "is_primary_column": true,
    "sort_order": 1
  },
  {
    "name": "Navy",
    "is_primary_column": true,
    "sort_order": 2
  },
  {
    "name": "Maroon",
    "is_primary_column": true,
    "sort_order": 3
  },
  {
    "name": "Baby Pink",
    "is_primary_column": true,
    "sort_order": 4
  },
  {
    "name": "Pink",
    "is_primary_column": false,
    "sort_order": 5
  },
  {
    "name": "Khaki",
    "is_primary_column": false,
    "sort_order": 6
  },
  {
    "name": "Army Green",
    "is_primary_column": false,
    "sort_order": 7
  },
  {
    "name": "Light Grey",
    "is_primary_column": false,
    "sort_order": 8
  }
];

const INVENTORY_ITEMS = [
  {
    "sr_no": 1,
    "name": "Insole Packet",
    "category": "Insoles",
    "unit": "packet",
    "min_level": 10,
    "is_insole_packet": true
  },
  {
    "sr_no": 2,
    "name": "Bulb",
    "category": "General Store",
    "unit": "pcs",
    "min_level": null
  },
  {
    "sr_no": 3,
    "name": "Note Books",
    "category": "General Store",
    "unit": "pcs",
    "min_level": null
  },
  {
    "sr_no": 4,
    "name": "Cash Voucher",
    "category": "General Store",
    "unit": "pcs",
    "min_level": null
  },
  {
    "sr_no": 5,
    "name": "Account Books",
    "category": "General Store",
    "unit": "pcs",
    "min_level": null
  },
  {
    "sr_no": 6,
    "name": "Full Pass",
    "category": "General Store",
    "unit": "pcs",
    "min_level": null
  },
  {
    "sr_no": 7,
    "name": "Half Pass",
    "category": "General Store",
    "unit": "pcs",
    "min_level": null
  },
  {
    "sr_no": 8,
    "name": "DOP Drums",
    "category": "Chemicals & Raw",
    "unit": "drum",
    "min_level": 5
  },
  {
    "sr_no": 9,
    "name": "UE Inner",
    "category": "Packaging",
    "unit": "pcs",
    "min_level": 1000
  },
  {
    "sr_no": 10,
    "name": "Calcium Bags",
    "category": "Chemicals & Raw",
    "unit": "bag",
    "min_level": 10
  },
  {
    "sr_no": 11,
    "name": "Expencer Carton",
    "category": "Chemicals & Raw",
    "unit": "pcs",
    "min_level": 2
  },
  {
    "sr_no": 12,
    "name": "AC",
    "category": "Chemicals & Raw",
    "unit": "pcs",
    "min_level": null
  },
  {
    "sr_no": 13,
    "name": "Lead",
    "category": "Chemicals & Raw",
    "unit": "pcs",
    "min_level": null
  },
  {
    "sr_no": 14,
    "name": "UVTex",
    "category": "Chemicals & Raw",
    "unit": "kg",
    "min_level": null
  },
  {
    "sr_no": 15,
    "name": "Bubble Bag",
    "category": "Chemicals & Raw",
    "unit": "pcs",
    "min_level": null
  },
  {
    "sr_no": 16,
    "name": "Resin Bag",
    "category": "Chemicals & Raw",
    "unit": "pcs",
    "min_level": 20
  },
  {
    "sr_no": 17,
    "name": "Packing Tape",
    "category": "Packaging",
    "unit": "pcs",
    "min_level": 50
  },
  {
    "sr_no": 18,
    "name": "Titanium",
    "category": "Chemicals & Raw",
    "unit": "bag",
    "min_level": 2
  },
  {
    "sr_no": 19,
    "name": "UE Outer",
    "category": "Packaging",
    "unit": "pcs",
    "min_level": 200
  },
  {
    "sr_no": 20,
    "name": "Raddi kaghaz",
    "category": "Packaging",
    "unit": "kg",
    "min_level": null
  },
  {
    "sr_no": 21,
    "name": "Butter paper",
    "category": "Packaging",
    "unit": "pcs",
    "min_level": 500
  },
  {
    "sr_no": 22,
    "name": "Stylo Outer",
    "category": "Packaging",
    "unit": "pcs",
    "min_level": 100
  },
  {
    "sr_no": 23,
    "name": "Stylo Inner",
    "category": "Packaging",
    "unit": "pcs",
    "min_level": 1000
  },
  {
    "sr_no": 24,
    "name": "Naali Bag",
    "category": "Chemicals & Raw",
    "unit": "bag",
    "min_level": 5
  },
  {
    "sr_no": 25,
    "name": "Soft Cautles Black",
    "category": "Chemicals & Raw",
    "unit": "kg",
    "min_level": null
  },
  {
    "sr_no": 26,
    "name": "Soft Hadner Black",
    "category": "Chemicals & Raw",
    "unit": "kg",
    "min_level": null
  },
  {
    "sr_no": 27,
    "name": "Soft ISO Black",
    "category": "Chemicals & Raw",
    "unit": "kg",
    "min_level": null
  },
  {
    "sr_no": 28,
    "name": "Soft",
    "category": "Chemicals & Raw",
    "unit": "kg",
    "min_level": null
  }
];

const INVENTORY_TRANSACTIONS = [
  {
    "tx_date": "2026-10-16",
    "item": "Bulb",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-15",
    "item": "Insole Packet",
    "tx_type": "IN",
    "qty": 60,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-19",
    "item": "Bulb",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-15",
    "item": "Bulb",
    "tx_type": "IN",
    "qty": 350,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-15",
    "item": "Note Books",
    "tx_type": "IN",
    "qty": 24,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-19",
    "item": "Bulb",
    "tx_type": "OUT",
    "qty": 20,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-15",
    "item": "Cash Voucher",
    "tx_type": "IN",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-19",
    "item": "Bulb",
    "tx_type": "OUT",
    "qty": 25,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-15",
    "item": "Account Books",
    "tx_type": "IN",
    "qty": 5,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-23",
    "item": "Bulb",
    "tx_type": "OUT",
    "qty": 20,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-15",
    "item": "Full Pass",
    "tx_type": "IN",
    "qty": 10,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-24",
    "item": "Bulb",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-15",
    "item": "Half Pass",
    "tx_type": "IN",
    "qty": 10,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-25",
    "item": "Bulb",
    "tx_type": "OUT",
    "qty": 36,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-20",
    "item": "DOP Drums",
    "tx_type": "IN",
    "qty": 25,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-27",
    "item": "Bulb",
    "tx_type": "OUT",
    "qty": 15,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-25",
    "item": "UE Inner",
    "tx_type": "IN",
    "qty": 12000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-27",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-25",
    "item": "Calcium Bags",
    "tx_type": "IN",
    "qty": 100,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-27",
    "item": "Bubble Bag",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-25",
    "item": "Expencer Carton",
    "tx_type": "IN",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-27",
    "item": "Lead",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-25",
    "item": "AC",
    "tx_type": "IN",
    "qty": 10,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-27",
    "item": "AC",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-25",
    "item": "Lead",
    "tx_type": "IN",
    "qty": 8,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-27",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-25",
    "item": "UVTex",
    "tx_type": "IN",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-27",
    "item": "Expencer Carton",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-25",
    "item": "Bubble Bag",
    "tx_type": "IN",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-27",
    "item": "Titanium",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-26",
    "item": "Resin Bag",
    "tx_type": "IN",
    "qty": 100,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-27",
    "item": "UVTex",
    "tx_type": "OUT",
    "qty": 0.05,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-26",
    "item": "Packing Tape",
    "tx_type": "IN",
    "qty": 700,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-27",
    "item": "DOP Drums",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-29",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 4,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-29",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 500,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-25",
    "item": "Titanium",
    "tx_type": "IN",
    "qty": 8,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-30",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 9,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-28",
    "item": "UE Outer",
    "tx_type": "IN",
    "qty": 1033,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-30",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-30",
    "item": "Raddi kaghaz",
    "tx_type": "IN",
    "qty": 100,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-30",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-30",
    "item": "Butter paper",
    "tx_type": "IN",
    "qty": 900,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-30",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 30,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-31",
    "item": "Butter paper",
    "tx_type": "IN",
    "qty": 2800,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-30",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 500,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-02",
    "item": "Butter paper",
    "tx_type": "IN",
    "qty": 9350,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-31",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 600,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-02",
    "item": "Insole Packet",
    "tx_type": "IN",
    "qty": 30,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-31",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-05",
    "item": "Insole Packet",
    "tx_type": "IN",
    "qty": 30,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-31",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-10",
    "item": "Stylo Outer",
    "tx_type": "IN",
    "qty": 645,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-31",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 60,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-10",
    "item": "Stylo Inner",
    "tx_type": "IN",
    "qty": 6000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-31",
    "item": "UVTex",
    "tx_type": "OUT",
    "qty": 0.45,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-10",
    "item": "UE Outer",
    "tx_type": "IN",
    "qty": 510,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-31",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-10",
    "item": "UE Inner",
    "tx_type": "IN",
    "qty": 6000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-31",
    "item": "Titanium",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-11",
    "item": "UE Inner",
    "tx_type": "IN",
    "qty": 6020,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-31",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-11",
    "item": "UE Outer",
    "tx_type": "IN",
    "qty": 509,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-30",
    "item": "Butter paper",
    "tx_type": "OUT",
    "qty": 900,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-11",
    "item": "Stylo Outer",
    "tx_type": "IN",
    "qty": 410,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-10-31",
    "item": "Butter paper",
    "tx_type": "OUT",
    "qty": 2800,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-11",
    "item": "Stylo Inner",
    "tx_type": "IN",
    "qty": 6200,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-02",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 1000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-11",
    "item": "Resin Bag",
    "tx_type": "IN",
    "qty": 100,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-02",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 75,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-06",
    "item": "Naali Bag",
    "tx_type": "IN",
    "qty": 25,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-02",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-02",
    "item": "Resin Bag",
    "tx_type": "IN",
    "qty": 100,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-03",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 1500,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-04",
    "item": "UE Inner",
    "tx_type": "IN",
    "qty": 4800,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-03",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 71,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-04",
    "item": "UE Outer",
    "tx_type": "IN",
    "qty": 420,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-03",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 4,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-26",
    "item": "Expencer Carton",
    "tx_type": "IN",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-03",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-26",
    "item": "Titanium",
    "tx_type": "IN",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-03",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-05",
    "item": "DOP Drums",
    "tx_type": "IN",
    "qty": 25,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-04",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-11",
    "item": "Expencer Carton",
    "tx_type": "IN",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-04",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-11",
    "item": "Lead",
    "tx_type": "IN",
    "qty": 5,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-05",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 8,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-11",
    "item": "Titanium",
    "tx_type": "IN",
    "qty": 5,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-05",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 4,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-11",
    "item": "Stylo Outer",
    "tx_type": "IN",
    "qty": 245,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-05",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 1000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-15",
    "item": "Stylo Inner",
    "tx_type": "IN",
    "qty": 2690,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-05",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 75,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-19",
    "item": "UE Inner",
    "tx_type": "IN",
    "qty": 1200,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-05",
    "item": "Lead",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-19",
    "item": "UE Outer",
    "tx_type": "IN",
    "qty": 105,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-06",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 2000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-06",
    "item": "Naali Bag",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-23",
    "item": "Stylo Outer",
    "tx_type": "IN",
    "qty": 500,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-06",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-23",
    "item": "Stylo Inner",
    "tx_type": "IN",
    "qty": 7291,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-06",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-06",
    "item": "Titanium",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-05",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 1000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-06",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-06",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-07",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 13,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-07",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 4,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-07",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 1500,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-07",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 105,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-09",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-09",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 9,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-09",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-09",
    "item": "AC",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-09",
    "item": "Expencer Carton",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-09",
    "item": "Lead",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-09",
    "item": "Titanium",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-09",
    "item": "DOP Drums",
    "tx_type": "OUT",
    "qty": 7,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-10",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 2000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-10",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 80,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-11",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-11",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-12",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 60,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-12",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 1000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-12",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-12",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-13",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-13",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-16",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-16",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-16",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 1000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-17",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-17",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 1000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-17",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 45,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-18",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 800,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-18",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 750,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-18",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 105,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-19",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-19",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-20",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 1250,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-21",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-21",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-23",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-23",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-23",
    "item": "Titanium",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-24",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-24",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 4,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-24",
    "item": "Lead",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-24",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-25",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-25",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 350,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-25",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 120,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-26",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 1150,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-26",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-26",
    "item": "Titanium",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-26",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-27",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 9,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-27",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-28",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-28",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-28",
    "item": "Lead",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-30",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-30",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-30",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 25,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-11-30",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 5,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-01",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 15,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-01",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 50,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-01",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 750,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-01",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 120,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-01",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-02",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 15,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-02",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-02",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 1000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-02",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 75,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-02",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 50,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-02",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 45,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-02",
    "item": "UE Inner",
    "tx_type": "OUT",
    "qty": 10345,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-02",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 45,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-07",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-07",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-07",
    "item": "Titanium",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-07",
    "item": "Lead",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-07",
    "item": "Expencer Carton",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-07",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 1090,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-07",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 215,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-07",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 3500,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-08",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 9,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-08",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-08",
    "item": "AC",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-08",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 215,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-08",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 45,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-08",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 6,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-08",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 45,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-09",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 75,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-10",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 9,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-10",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-10",
    "item": "Titanium",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-10",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 30,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-10",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 15,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-10",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 60,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-10",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-11",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-11",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-11",
    "item": "DOP Drums",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-11",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 245,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-11",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 60,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-11",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 1000,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-12",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 9,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-12",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-12",
    "item": "DOP Drums",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-12",
    "item": "Titanium",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-12",
    "item": "Bubble Bag",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-12",
    "item": "DOP Drums",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-12",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 9,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-12",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-12",
    "item": "DOP Drums",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-14",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 45,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-14",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 1250,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-15",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 2690,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-14",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 50,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-14",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 1250,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-16",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-16",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 60,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-16",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 180,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-16",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 9,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-17",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 9,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-17",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-17",
    "item": "DOP Drums",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-17",
    "item": "Expencer Carton",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-17",
    "item": "Titanium",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-17",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 30,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-17",
    "item": "UE Outer",
    "tx_type": "OUT",
    "qty": 45,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-18",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 9,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-18",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-18",
    "item": "Lead",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-18",
    "item": "AC",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-18",
    "item": "DOP Drums",
    "tx_type": "OUT",
    "qty": 2,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-18",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 750,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-19",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 75,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-19",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 18,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-21",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 1200,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-21",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 75,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-21",
    "item": "Packing Tape",
    "tx_type": "OUT",
    "qty": 12,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-21",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 30,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-22",
    "item": "Resin Bag",
    "tx_type": "OUT",
    "qty": 15,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-22",
    "item": "Calcium Bags",
    "tx_type": "OUT",
    "qty": 3,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-22",
    "item": "Titanium",
    "tx_type": "OUT",
    "qty": 1,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-22",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 950,
    "party_remarks": "adjustment"
  },
  {
    "tx_date": "2026-12-23",
    "item": "Stylo Outer",
    "tx_type": "OUT",
    "qty": 150,
    "party_remarks": ""
  },
  {
    "tx_date": "2026-12-23",
    "item": "Stylo Inner",
    "tx_type": "OUT",
    "qty": 3000,
    "party_remarks": ""
  }
];

const UPPER_RECEIPTS = [
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-15",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-20",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 400,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  },
  {
    "receipt_date": "2026-10-27",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 200,
    "supplier_remarks": "Initial stock receipt (pairs)"
  }
];

const UPPER_STROBEL_LOGS = [
  {
    "log_date": "2026-10-16",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-19",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-19",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-21",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-21",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-22",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-22",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-22",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-22",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-20",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-22",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-22",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-22",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-22",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-23",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-24",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-27",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-27",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-27",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-27",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-27",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 400
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-27",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-29",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-29",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-29",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-29",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-29",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-27",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-29",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-29",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-29",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-29",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-31",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-31",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-31",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-31",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-31",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-31",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-26",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-10-31",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-04",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-07",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-08",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-09",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-11",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-13",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-19",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-21",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 40
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-22",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 50
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-23",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 160
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-24",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 80
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 60
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-25",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Black",
    "direction": "IN",
    "qty_pairs": 200
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Khaki",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Khaki",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Army Green",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Army Green",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Light Grey",
    "direction": "OUT",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-26",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Light Grey",
    "direction": "IN",
    "qty_pairs": 100
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-11-30",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-01",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE108",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-02",
    "article_code": "UE110",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-04",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 20
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 99
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 107
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 99
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 95
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 99
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 99
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 185
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 190
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 179
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 192
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 188
  },
  {
    "log_date": "2026-12-08",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 189
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 98
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 105
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 96
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 97
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 99
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 97
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 30
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 99
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 104
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 97
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 99
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 90
  },
  {
    "log_date": "2026-12-09",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 98
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 118
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 126
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 117
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 118
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 120
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 120
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 240
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 237
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 238
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 237
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 240
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 240
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 120
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 117
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 119
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 116
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 119
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 120
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 6
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 6
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 6
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 6
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 6
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 6
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 2
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 2
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 2
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 2
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 2
  },
  {
    "log_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 2
  },
  {
    "log_date": "2026-12-11",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 120
  },
  {
    "log_date": "2026-12-11",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 120
  },
  {
    "log_date": "2026-12-11",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 117
  },
  {
    "log_date": "2026-12-11",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 118
  },
  {
    "log_date": "2026-12-11",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 128
  },
  {
    "log_date": "2026-12-11",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 120
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 4
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Navy",
    "direction": "OUT",
    "qty_pairs": 14
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Maroon",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-14",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Baby Pink",
    "direction": "OUT",
    "qty_pairs": 10
  },
  {
    "log_date": "2026-12-19",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 340
  },
  {
    "log_date": "2026-12-19",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 373
  },
  {
    "log_date": "2026-12-19",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 339
  },
  {
    "log_date": "2026-12-19",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 339
  },
  {
    "log_date": "2026-12-19",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 340
  },
  {
    "log_date": "2026-12-19",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Black",
    "direction": "OUT",
    "qty_pairs": 339
  }
];

const ASSEMBLY_ISSUES = [
  {
    "issue_date": "2026-10-30",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-10-30",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-10-30",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-10-30",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-10-30",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-10-30",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-10-31",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-10-31",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-10-31",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-10-31",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-10-31",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-10-31",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-03",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-03",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-03",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-03",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-03",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-03",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-04",
    "article_code": "UE08",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-05",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-06",
    "article_code": "UE09",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-09",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-12",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-13",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-14",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-16",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 40
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-17",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-18",
    "article_code": "UE03",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-19",
    "article_code": "UE06",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE04",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-21",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-11-22",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-22",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-22",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-22",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-22",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-22",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 200
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Khaki",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Khaki",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Khaki",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Khaki",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Khaki",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Khaki",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Army Green",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Army Green",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Army Green",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Army Green",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Army Green",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Army Green",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "36",
    "color_name": "Light Grey",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "37",
    "color_name": "Light Grey",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "38",
    "color_name": "Light Grey",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "39",
    "color_name": "Light Grey",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "40",
    "color_name": "Light Grey",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-26",
    "article_code": "UE101",
    "size_code": "41",
    "color_name": "Light Grey",
    "qty_pairs": 100
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-11-30",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Khaki",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Khaki",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Khaki",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Khaki",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Khaki",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Khaki",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Army Green",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Army Green",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Army Green",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Army Green",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Army Green",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Army Green",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Light Grey",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Light Grey",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Light Grey",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Light Grey",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Light Grey",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-01",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Light Grey",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE102",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE102",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE102",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE102",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE102",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-02",
    "article_code": "UE102",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 50
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-03",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-05",
    "article_code": "UE01",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 60
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE05",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 30
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-07",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE105",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-08",
    "article_code": "UE106",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE107",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-09",
    "article_code": "UE108",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 295
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 299
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 286
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 303
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 297
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 297
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 8
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 8
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 8
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 8
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 8
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 8
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-10",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE109",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 20
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-11",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 148
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 155
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 146
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 147
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 149
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 147
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-12",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-14",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 149
  },
  {
    "issue_date": "2026-12-14",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 157
  },
  {
    "issue_date": "2026-12-14",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 149
  },
  {
    "issue_date": "2026-12-14",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 145
  },
  {
    "issue_date": "2026-12-14",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 148
  },
  {
    "issue_date": "2026-12-14",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 149
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE02",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 149
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE02",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 153
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE02",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 148
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE02",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 148
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE02",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 140
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE02",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 148
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 4
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 300
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 303
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 302
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 299
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 300
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 300
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE103",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 6
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-15",
    "article_code": "UE104",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 10
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 146
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 147
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 145
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 142
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 145
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 152
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "36",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "37",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "38",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "39",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "40",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "41",
    "color_name": "Black",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-18",
    "article_code": "UE110",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Navy",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE10",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 2
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Maroon",
    "qty_pairs": 146
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Maroon",
    "qty_pairs": 145
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Maroon",
    "qty_pairs": 143
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Maroon",
    "qty_pairs": 143
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Maroon",
    "qty_pairs": 154
  },
  {
    "issue_date": "2026-12-19",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Maroon",
    "qty_pairs": 146
  },
  {
    "issue_date": "2026-12-21",
    "article_code": "UE07",
    "size_code": "36",
    "color_name": "Baby Pink",
    "qty_pairs": 142
  },
  {
    "issue_date": "2026-12-21",
    "article_code": "UE07",
    "size_code": "37",
    "color_name": "Baby Pink",
    "qty_pairs": 150
  },
  {
    "issue_date": "2026-12-21",
    "article_code": "UE07",
    "size_code": "38",
    "color_name": "Baby Pink",
    "qty_pairs": 147
  },
  {
    "issue_date": "2026-12-21",
    "article_code": "UE07",
    "size_code": "39",
    "color_name": "Baby Pink",
    "qty_pairs": 148
  },
  {
    "issue_date": "2026-12-21",
    "article_code": "UE07",
    "size_code": "40",
    "color_name": "Baby Pink",
    "qty_pairs": 150
  },
  {
    "issue_date": "2026-12-21",
    "article_code": "UE07",
    "size_code": "41",
    "color_name": "Baby Pink",
    "qty_pairs": 150
  }
];

const INSOLE_MOVEMENTS = [
  {
    "move_date": "2026-10-28",
    "stage": "TO_PRINTING",
    "size_code": "36",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-30",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-10-28",
    "stage": "TO_PRINTING",
    "size_code": "37",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-30",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-10-28",
    "stage": "TO_PRINTING",
    "size_code": "38",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-30",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-10-28",
    "stage": "TO_PRINTING",
    "size_code": "39",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-30",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-10-28",
    "stage": "TO_PRINTING",
    "size_code": "40",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-30",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-10-28",
    "stage": "TO_PRINTING",
    "size_code": "41",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-30",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_PRINTING",
    "size_code": "36",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_PRINTING",
    "size_code": "37",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_PRINTING",
    "size_code": "38",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 150,
    "remarks": ""
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_PRINTING",
    "size_code": "39",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 150,
    "remarks": ""
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_PRINTING",
    "size_code": "40",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 150,
    "remarks": ""
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_PRINTING",
    "size_code": "41",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-10-31",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 150,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_PRINTING",
    "size_code": "36",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 150,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_PRINTING",
    "size_code": "37",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 150,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_PRINTING",
    "size_code": "38",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_PRINTING",
    "size_code": "39",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_PRINTING",
    "size_code": "40",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_PRINTING",
    "size_code": "41",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 100,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_PRINTING",
    "size_code": "36",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_PRINTING",
    "size_code": "37",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_PRINTING",
    "size_code": "38",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_PRINTING",
    "size_code": "39",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_PRINTING",
    "size_code": "40",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_PRINTING",
    "size_code": "41",
    "qty_insoles": 1000,
    "remarks": "For printing"
  },
  {
    "move_date": "2026-11-02",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-03",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-03",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-03",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-03",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-03",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-03",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-04",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-05",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-05",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-05",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-05",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-05",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-05",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-06",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-06",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-06",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-06",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-06",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-06",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-07",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-09",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-09",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-09",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-09",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-09",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-09",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-11",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-11",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-11",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-11",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-11",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-11",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 200,
    "remarks": ""
  },
  {
    "move_date": "2026-11-18",
    "stage": "TO_ASSEMBLY",
    "size_code": "36",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-18",
    "stage": "TO_ASSEMBLY",
    "size_code": "37",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-18",
    "stage": "TO_ASSEMBLY",
    "size_code": "38",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-18",
    "stage": "TO_ASSEMBLY",
    "size_code": "39",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-18",
    "stage": "TO_ASSEMBLY",
    "size_code": "40",
    "qty_insoles": 250,
    "remarks": ""
  },
  {
    "move_date": "2026-11-18",
    "stage": "TO_ASSEMBLY",
    "size_code": "41",
    "qty_insoles": 250,
    "remarks": ""
  }
];

const FINISHED_GOODS_LOGS = [
  {
    "pack_date": "2026-10-30",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 32,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": "207"
  },
  {
    "pack_date": "2026-10-31",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 64,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-10-31",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "B",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": "209"
  },
  {
    "pack_date": "2026-10-31",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 4,
    "p_37": 0,
    "p_38": 4,
    "p_39": 3,
    "p_40": 0,
    "p_41": 1,
    "remarks": ""
  },
  {
    "pack_date": "2026-10-31",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 0,
    "p_37": 4,
    "p_38": 0,
    "p_39": 6,
    "p_40": 2,
    "p_41": 0,
    "remarks": "211"
  },
  {
    "pack_date": "2026-10-31",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 0,
    "p_37": 6,
    "p_38": 0,
    "p_39": 3,
    "p_40": 1,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-02",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 69,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-03",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 30,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-03",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 7,
    "p_37": 1,
    "p_38": 0,
    "p_39": 1,
    "p_40": 1,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-03",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "B",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-03",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 66,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-04",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 34,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-04",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 82,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-04",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 14,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-05",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 84,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-05",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 3,
    "p_37": 0,
    "p_38": 3,
    "p_39": 2,
    "p_40": 4,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-05",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 1,
    "p_37": 5,
    "p_38": 1,
    "p_39": 3,
    "p_40": 0,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-06",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-06",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "cut_size",
    "p_36": 1,
    "p_37": 2,
    "p_38": 2,
    "p_39": 5,
    "p_40": 2,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-06",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "cut_size",
    "p_36": 1,
    "p_37": 0,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-06",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 50,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-06",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 25,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-06",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "cut_size",
    "p_36": 4,
    "p_37": 0,
    "p_38": 0,
    "p_39": 1,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-06",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 24,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-06",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "cut_size",
    "p_36": 1,
    "p_37": 3,
    "p_38": 2,
    "p_39": 4,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-09",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 30,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-09",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 25,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-10",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 25,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-10",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 25,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-10",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 25,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-10",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "cut_size",
    "p_36": 3,
    "p_37": 0,
    "p_38": 0,
    "p_39": 3,
    "p_40": 3,
    "p_41": 3,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-10",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "cut_size",
    "p_36": 1,
    "p_37": 0,
    "p_38": 0,
    "p_39": 4,
    "p_40": 4,
    "p_41": 3,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-10",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 25,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 25,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 24,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 25,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "cut_size",
    "p_36": 3,
    "p_37": 3,
    "p_38": 3,
    "p_39": 0,
    "p_40": 2,
    "p_41": 1,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "cut_size",
    "p_36": 3,
    "p_37": 3,
    "p_38": 2,
    "p_39": 0,
    "p_40": 3,
    "p_41": 1,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "cut_size",
    "p_36": 2,
    "p_37": 4,
    "p_38": 2,
    "p_39": 3,
    "p_40": 0,
    "p_41": 1,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "cut_size",
    "p_36": 2,
    "p_37": 4,
    "p_38": 3,
    "p_39": 2,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-12",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-12",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-12",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-12",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-13",
    "article_code": "UE06",
    "color_name": "Black",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-13",
    "article_code": "UE06",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-13",
    "article_code": "UE06",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-13",
    "article_code": "UE06",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-14",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-14",
    "article_code": "UE05",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-14",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-14",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-16",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-16",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-16",
    "article_code": "UE04",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-16",
    "article_code": "UE04",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-17",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-17",
    "article_code": "UE03",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-17",
    "article_code": "UE03",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-17",
    "article_code": "UE03",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-17",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-17",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-17",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-17",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-18",
    "article_code": "UE01",
    "color_name": "Black",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-18",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-18",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-18",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 28,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 14,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "cut_size",
    "p_36": 3,
    "p_37": 0,
    "p_38": 4,
    "p_39": 3,
    "p_40": 2,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-19",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-19",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-19",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 13,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-19",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-20",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-20",
    "article_code": "UE06",
    "color_name": "Black",
    "grade": "A",
    "cartons": 30,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-20",
    "article_code": "UE06",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-20",
    "article_code": "UE06",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-20",
    "article_code": "UE06",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-20",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 29,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-20",
    "article_code": "UE03",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-21",
    "article_code": "UE03",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-21",
    "article_code": "UE03",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-21",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 30,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-21",
    "article_code": "UE04",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-21",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-21",
    "article_code": "UE04",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-23",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-23",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 28,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-23",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-23",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-24",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-24",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-24",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 6,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-24",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-24",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-24",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-24",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-24",
    "article_code": "UE05",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-24",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 19,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 17,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 17,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 6,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-25",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-28",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-28",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-30",
    "article_code": "UE102",
    "color_name": "Black",
    "grade": "A",
    "cartons": 22,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-11-30",
    "article_code": "UE102",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 22,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-01",
    "article_code": "UE102",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-01",
    "article_code": "UE102",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-01",
    "article_code": "UE102",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 22,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Black",
    "grade": "A",
    "cartons": 25,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Black",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 4,
    "p_37": 4,
    "p_38": 1,
    "p_39": 0,
    "p_40": 0,
    "p_41": 3,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 22,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 5,
    "p_37": 0,
    "p_38": 4,
    "p_39": 4,
    "p_40": 3,
    "p_41": 3,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 5,
    "p_37": 3,
    "p_38": 3,
    "p_39": 4,
    "p_40": 0,
    "p_41": 5,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 1,
    "p_37": 2,
    "p_38": 1,
    "p_39": 0,
    "p_40": 0,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 5,
    "p_37": 6,
    "p_38": 2,
    "p_39": 5,
    "p_40": 0,
    "p_41": 6,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Baby Pink",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 0,
    "p_37": 1,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Black",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 0,
    "p_37": 1,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 1,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Navy",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 1,
    "p_37": 0,
    "p_38": 1,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Light Grey",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 2,
    "p_37": 3,
    "p_38": 1,
    "p_39": 1,
    "p_40": 1,
    "p_41": 1,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-02",
    "article_code": "UE102",
    "color_name": "Khaki",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 0,
    "p_37": 0,
    "p_38": 1,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-04",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-04",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-04",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-04",
    "article_code": "UE104",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-04",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-04",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-04",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-04",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-04",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-04",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 5,
    "p_37": 1,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 0,
    "p_37": 1,
    "p_38": 0,
    "p_39": 1,
    "p_40": 1,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 1,
    "p_37": 3,
    "p_38": 0,
    "p_39": 2,
    "p_40": 3,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE104",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 1,
    "p_37": 3,
    "p_38": 4,
    "p_39": 0,
    "p_40": 2,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 1,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 1,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE104",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 6,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-05",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 14,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-07",
    "article_code": "UE01",
    "color_name": "Black",
    "grade": "A",
    "cartons": 23,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-07",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-07",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 11,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-07",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 30,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-07",
    "article_code": "UE05",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-07",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-07",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-07",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-07",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-07",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 0,
    "p_37": 2,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 13,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE05",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 13,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE105",
    "color_name": "Black",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE105",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE105",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE105",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 6,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE106",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE106",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE106",
    "color_name": "Maroon",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 1,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 1,
    "p_37": 0,
    "p_38": 1,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 1,
    "p_37": 1,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 1,
    "p_37": 0,
    "p_38": 0,
    "p_39": 1,
    "p_40": 0,
    "p_41": 1,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-08",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 2,
    "p_37": 0,
    "p_38": 0,
    "p_39": 1,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-09",
    "article_code": "UE106",
    "color_name": "Black",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-09",
    "article_code": "UE106",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-09",
    "article_code": "UE107",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-09",
    "article_code": "UE107",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 52,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE107",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE107",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE107",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE107",
    "color_name": "Black",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE106",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE106",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE107",
    "color_name": "Black",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 2,
    "p_37": 2,
    "p_38": 4,
    "p_39": 0,
    "p_40": 0,
    "p_41": 5,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-10",
    "article_code": "UE106",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 2,
    "p_37": 4,
    "p_38": 0,
    "p_39": 2,
    "p_40": 0,
    "p_41": 1,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-11",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 65,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-11",
    "article_code": "UE108",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-11",
    "article_code": "UE108",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-11",
    "article_code": "UE108",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-11",
    "article_code": "UE108",
    "color_name": "Black",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-11",
    "article_code": "UE109",
    "color_name": "Black",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-11",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-11",
    "article_code": "UE108",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 0,
    "p_37": 0,
    "p_38": 1,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE109",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE109",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE109",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 23,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 14,
    "p_37": 13,
    "p_38": 25,
    "p_39": 0,
    "p_40": 17,
    "p_41": 13,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-12",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 24,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-14",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 46,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-14",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 49,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-14",
    "article_code": "UE109",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-14",
    "article_code": "UE109",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-14",
    "article_code": "UE109",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-14",
    "article_code": "UE109",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-14",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 5,
    "p_37": 7,
    "p_38": 3,
    "p_39": 0,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-14",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 3,
    "p_37": 0,
    "p_38": 0,
    "p_39": 1,
    "p_40": 1,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-14",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 1,
    "p_37": 0,
    "p_38": 1,
    "p_39": 0,
    "p_40": 1,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-15",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-15",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 24,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-15",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 48,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-16",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-16",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 2,
    "p_37": 24,
    "p_38": 10,
    "p_39": 8,
    "p_40": 11,
    "p_41": 8,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 80,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE104",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE104",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-17",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "regular",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-18",
    "article_code": "UE110",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-18",
    "article_code": "UE110",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-18",
    "article_code": "UE110",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-18",
    "article_code": "UE110",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-18",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 1,
    "p_41": 0,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-18",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 68,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-18",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 5,
    "p_37": 5,
    "p_38": 3,
    "p_39": 7,
    "p_40": 0,
    "p_41": 1,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-19",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 65,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-19",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-19",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-19",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-19",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-21",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-21",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 0,
    "p_37": 2,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 3,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-21",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 52,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-21",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 3,
    "p_37": 0,
    "p_38": 1,
    "p_39": 0,
    "p_40": 1,
    "p_41": 1,
    "remarks": ""
  },
  {
    "pack_date": "2026-12-21",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "B",
    "cartons": 0,
    "packing_mode": "loose",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 1,
    "p_40": 0,
    "p_41": 1,
    "remarks": ""
  }
];

const DISPATCH_LOGS = [
  {
    "dispatch_date": "2026-11-03",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1001",
    "gate_pass_no": "2",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-03",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 15,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1001",
    "gate_pass_no": "2",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-04",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1002",
    "gate_pass_no": "1",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Paris Shoes"
  },
  {
    "dispatch_date": "2026-11-04",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1002",
    "gate_pass_no": "1",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Paris Shoes"
  },
  {
    "dispatch_date": "2026-11-04",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1002",
    "gate_pass_no": "1",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Paris Shoes"
  },
  {
    "dispatch_date": "2026-11-05",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1003",
    "gate_pass_no": "3",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Ahmad Shoes"
  },
  {
    "dispatch_date": "2026-11-05",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1003",
    "gate_pass_no": "3",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Ahmad Shoes"
  },
  {
    "dispatch_date": "2026-11-05",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1003",
    "gate_pass_no": "3",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Ahmad Shoes"
  },
  {
    "dispatch_date": "2026-11-05",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1003",
    "gate_pass_no": "3",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Ahmad Shoes"
  },
  {
    "dispatch_date": "2026-11-05",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1003",
    "gate_pass_no": "3",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Ahmad Shoes"
  },
  {
    "dispatch_date": "2026-11-06",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 20,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1004",
    "gate_pass_no": "4",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-11-06",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1004",
    "gate_pass_no": "4",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-11-06",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1004",
    "gate_pass_no": "4",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-11-06",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1004",
    "gate_pass_no": "4",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-11-06",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1004",
    "gate_pass_no": "4",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-11",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1005",
    "gate_pass_no": "5",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 10,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1006",
    "gate_pass_no": "7",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-14",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1007",
    "gate_pass_no": "9",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1008",
    "gate_pass_no": "10",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE06",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE06",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE06",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE06",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1009",
    "gate_pass_no": "11",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Muneeb Shoes Co"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE05",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE05",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE06",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE06",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE06",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1010",
    "gate_pass_no": "12",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Chappal Store"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1011",
    "gate_pass_no": "13",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Subhan Traders"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1011",
    "gate_pass_no": "13",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Subhan Traders"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1011",
    "gate_pass_no": "13",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Subhan Traders"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1011",
    "gate_pass_no": "13",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Subhan Traders"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1011",
    "gate_pass_no": "13",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Subhan Traders"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1011",
    "gate_pass_no": "13",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Subhan Traders"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1011",
    "gate_pass_no": "13",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Subhan Traders"
  },
  {
    "dispatch_date": "2026-11-17",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1011",
    "gate_pass_no": "13",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Subhan Traders"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE06",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE06",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE06",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE06",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1012",
    "gate_pass_no": "14",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Karachi Shoes"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE06",
    "color_name": "Black",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE06",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE06",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE06",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE05",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE04",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE04",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE03",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE03",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE03",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE01",
    "color_name": "Black",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-18",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1013",
    "gate_pass_no": "15",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1014",
    "gate_pass_no": "18",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1014",
    "gate_pass_no": "18",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE03",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1014",
    "gate_pass_no": "18",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1014",
    "gate_pass_no": "18",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1014",
    "gate_pass_no": "18",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE06",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1014",
    "gate_pass_no": "18",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1014",
    "gate_pass_no": "18",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1014",
    "gate_pass_no": "18",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1014",
    "gate_pass_no": "18",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1014",
    "gate_pass_no": "18",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 6,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 6,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE04",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE04",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 6,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 6,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-19",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1015",
    "gate_pass_no": "19",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1016",
    "gate_pass_no": "20",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1016",
    "gate_pass_no": "20",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE04",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1016",
    "gate_pass_no": "20",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE01",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1016",
    "gate_pass_no": "20",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1016",
    "gate_pass_no": "20",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1016",
    "gate_pass_no": "20",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1016",
    "gate_pass_no": "20",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1016",
    "gate_pass_no": "20",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1016",
    "gate_pass_no": "20",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1016",
    "gate_pass_no": "20",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1016",
    "gate_pass_no": "20",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE03",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE03",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE03",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE04",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE04",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE05",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-21",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1017",
    "gate_pass_no": "21",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Arsalan)"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE03",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE03",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE03",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE04",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE04",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE05",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE06",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE06",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE06",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE06",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE01",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1018",
    "gate_pass_no": "22",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1019",
    "gate_pass_no": "23",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (shalimar shoes)"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE03",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1019",
    "gate_pass_no": "23",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (shalimar shoes)"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1019",
    "gate_pass_no": "23",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (shalimar shoes)"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1019",
    "gate_pass_no": "23",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (shalimar shoes)"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1019",
    "gate_pass_no": "23",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (shalimar shoes)"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE01",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-24",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1020",
    "gate_pass_no": "24",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Majid Sheikh Chappal"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-26",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1021",
    "gate_pass_no": "25",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Naeem AAA shoes)"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE03",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE03",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE03",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE06",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE06",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE06",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE06",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE04",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1022",
    "gate_pass_no": "26",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1023",
    "gate_pass_no": "27",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Shoes"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1023",
    "gate_pass_no": "27",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Shoes"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1023",
    "gate_pass_no": "27",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Shoes"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1023",
    "gate_pass_no": "27",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Shoes"
  },
  {
    "dispatch_date": "2026-11-28",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1023",
    "gate_pass_no": "27",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Shoes"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1024",
    "gate_pass_no": "28",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (AR Rizwan)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1024",
    "gate_pass_no": "28",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (AR Rizwan)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1024",
    "gate_pass_no": "28",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (AR Rizwan)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1024",
    "gate_pass_no": "28",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (AR Rizwan)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1024",
    "gate_pass_no": "28",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (AR Rizwan)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1024",
    "gate_pass_no": "28",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (AR Rizwan)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-11-30",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1025",
    "gate_pass_no": "29",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Choice Chappal)"
  },
  {
    "dispatch_date": "2026-12-01",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1026",
    "gate_pass_no": "30",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-01",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1026",
    "gate_pass_no": "30",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-01",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1026",
    "gate_pass_no": "30",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-02",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1027",
    "gate_pass_no": "31",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-02",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1027",
    "gate_pass_no": "31",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 19,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 12,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 12,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 17,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 12,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 12,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Black",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 12,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 12,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 12,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 12,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 17,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 12,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 16,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 12,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 12,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 12,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 12,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 12,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 12,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 12,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 12,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 12,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 12,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 6,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 12,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 12,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 12,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 12,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 12,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 12,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 12,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 12,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 9,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 12,
    "p_39": 0,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 7,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 12,
    "p_40": 0,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 12,
    "p_41": 0,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-04",
    "article_code": "UE101",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 8,
    "packing_mode": "cut_size",
    "p_36": 0,
    "p_37": 0,
    "p_38": 0,
    "p_39": 0,
    "p_40": 0,
    "p_41": 12,
    "invoice_no": "1028",
    "gate_pass_no": "33",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE01",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1029",
    "gate_pass_no": "34",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Shoe King"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1030",
    "gate_pass_no": "35",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Best Shoes)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1030",
    "gate_pass_no": "35",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Best Shoes)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1030",
    "gate_pass_no": "35",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Best Shoes)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1030",
    "gate_pass_no": "35",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Best Shoes)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1030",
    "gate_pass_no": "35",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Best Shoes)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1030",
    "gate_pass_no": "35",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Best Shoes)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE04",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1030",
    "gate_pass_no": "35",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Best Shoes)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE04",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1030",
    "gate_pass_no": "35",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Best Shoes)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1031",
    "gate_pass_no": "36",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Rustam Chappal)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE03",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1031",
    "gate_pass_no": "36",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Rustam Chappal)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1031",
    "gate_pass_no": "36",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Rustam Chappal)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1031",
    "gate_pass_no": "36",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Rustam Chappal)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1031",
    "gate_pass_no": "36",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Rustam Chappal)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1031",
    "gate_pass_no": "36",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Rustam Chappal)"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE102",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1032",
    "gate_pass_no": "37",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE102",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1032",
    "gate_pass_no": "37",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-05",
    "article_code": "UE102",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1032",
    "gate_pass_no": "37",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE07",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE08",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE08",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE05",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE06",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE06",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE06",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE06",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE01",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE03",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE03",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE03",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE04",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE04",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1033",
    "gate_pass_no": "38",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Abbasi Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1034",
    "gate_pass_no": "39",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Azam Shoes"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1034",
    "gate_pass_no": "39",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Azam Shoes"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1034",
    "gate_pass_no": "39",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Azam Shoes"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1034",
    "gate_pass_no": "39",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Azam Shoes"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE08",
    "color_name": "Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1035",
    "gate_pass_no": "40",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Deluxe Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE08",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1035",
    "gate_pass_no": "40",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Deluxe Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1035",
    "gate_pass_no": "40",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Deluxe Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1035",
    "gate_pass_no": "40",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Deluxe Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1035",
    "gate_pass_no": "40",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Deluxe Chappal)"
  },
  {
    "dispatch_date": "2026-12-07",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1035",
    "gate_pass_no": "40",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "AAA Naeem (Deluxe Chappal)"
  },
  {
    "dispatch_date": "2026-12-08",
    "article_code": "UE07",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1036",
    "gate_pass_no": "41",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Shoes"
  },
  {
    "dispatch_date": "2026-12-08",
    "article_code": "UE07",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1036",
    "gate_pass_no": "41",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Shoes"
  },
  {
    "dispatch_date": "2026-12-08",
    "article_code": "UE07",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1036",
    "gate_pass_no": "41",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Shoes"
  },
  {
    "dispatch_date": "2026-12-08",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1036",
    "gate_pass_no": "41",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1037",
    "gate_pass_no": "42",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sundar Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE03",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1037",
    "gate_pass_no": "42",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sundar Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE03",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1037",
    "gate_pass_no": "42",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sundar Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE06",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1037",
    "gate_pass_no": "42",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sundar Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1037",
    "gate_pass_no": "42",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sundar Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1037",
    "gate_pass_no": "42",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sundar Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE03",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1038",
    "gate_pass_no": "43",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Golden Chappal"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE03",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1038",
    "gate_pass_no": "43",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Golden Chappal"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1038",
    "gate_pass_no": "43",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Golden Chappal"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1038",
    "gate_pass_no": "43",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Golden Chappal"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1038",
    "gate_pass_no": "43",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Golden Chappal"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1038",
    "gate_pass_no": "43",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Golden Chappal"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1038",
    "gate_pass_no": "43",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Golden Chappal"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1039",
    "gate_pass_no": "44",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1039",
    "gate_pass_no": "44",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1039",
    "gate_pass_no": "44",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1039",
    "gate_pass_no": "44",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1039",
    "gate_pass_no": "44",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE104",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1039",
    "gate_pass_no": "44",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1039",
    "gate_pass_no": "44",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-09",
    "article_code": "UE104",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1039",
    "gate_pass_no": "44",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE03",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE03",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE03",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE03",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE04",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE04",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE102",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE102",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE102",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE102",
    "color_name": "Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE102",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE102",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1040",
    "gate_pass_no": "45",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "SM Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 4,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1041",
    "gate_pass_no": "46",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1041",
    "gate_pass_no": "46",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1042",
    "gate_pass_no": "47",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1042",
    "gate_pass_no": "47",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1042",
    "gate_pass_no": "47",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1042",
    "gate_pass_no": "47",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1042",
    "gate_pass_no": "47",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1042",
    "gate_pass_no": "47",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1042",
    "gate_pass_no": "47",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1042",
    "gate_pass_no": "47",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE105",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1043",
    "gate_pass_no": "48",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE105",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1043",
    "gate_pass_no": "48",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE105",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1043",
    "gate_pass_no": "48",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE105",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1043",
    "gate_pass_no": "48",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Nomi Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE01",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE04",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE04",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE04",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE04",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE05",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE05",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE05",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE10",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE10",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE10",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE10",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-10",
    "article_code": "UE104",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1044",
    "gate_pass_no": "49",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mian Waseem Shoes"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE102",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1045",
    "gate_pass_no": "50",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Jameel Shoes"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE102",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1045",
    "gate_pass_no": "50",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Jameel Shoes"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE102",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1045",
    "gate_pass_no": "50",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Jameel Shoes"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE102",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1045",
    "gate_pass_no": "50",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Jameel Shoes"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE102",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1045",
    "gate_pass_no": "50",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Jameel Shoes"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE102",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1045",
    "gate_pass_no": "50",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Jameel Shoes"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1046",
    "gate_pass_no": "151",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1046",
    "gate_pass_no": "151",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1046",
    "gate_pass_no": "151",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1046",
    "gate_pass_no": "151",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE08",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1046",
    "gate_pass_no": "151",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE102",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1047",
    "gate_pass_no": "152",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE102",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1047",
    "gate_pass_no": "152",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE105",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1047",
    "gate_pass_no": "152",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE105",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1047",
    "gate_pass_no": "152",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE105",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1047",
    "gate_pass_no": "152",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE105",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1047",
    "gate_pass_no": "152",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1048",
    "gate_pass_no": "153",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Saleem"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1048",
    "gate_pass_no": "153",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Saleem"
  },
  {
    "dispatch_date": "2026-12-11",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1048",
    "gate_pass_no": "153",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Amir Saleem"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1049",
    "gate_pass_no": "154",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1049",
    "gate_pass_no": "154",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1049",
    "gate_pass_no": "154",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1049",
    "gate_pass_no": "154",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Mode Plastic"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1050",
    "gate_pass_no": "155",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1050",
    "gate_pass_no": "155",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson Footwear"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1051",
    "gate_pass_no": "156",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Billu"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1051",
    "gate_pass_no": "156",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Billu"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1051",
    "gate_pass_no": "156",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Billu"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE104",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1051",
    "gate_pass_no": "156",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Billu"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1051",
    "gate_pass_no": "156",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Billu"
  },
  {
    "dispatch_date": "2026-12-14",
    "article_code": "UE104",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1051",
    "gate_pass_no": "156",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Sheikh Billu"
  },
  {
    "dispatch_date": "2026-12-15",
    "article_code": "UE104",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1052",
    "gate_pass_no": "157",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Ahmad Shoes"
  },
  {
    "dispatch_date": "2026-12-15",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1052",
    "gate_pass_no": "157",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Ahmad Shoes"
  },
  {
    "dispatch_date": "2026-12-15",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1052",
    "gate_pass_no": "157",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Ahmad Shoes"
  },
  {
    "dispatch_date": "2026-12-15",
    "article_code": "UE104",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1052",
    "gate_pass_no": "157",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Ahmad Shoes"
  },
  {
    "dispatch_date": "2026-12-15",
    "article_code": "UE106",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1053",
    "gate_pass_no": "158",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Madina Shoes"
  },
  {
    "dispatch_date": "2026-12-15",
    "article_code": "UE106",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1053",
    "gate_pass_no": "158",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Madina Shoes"
  },
  {
    "dispatch_date": "2026-12-15",
    "article_code": "UE106",
    "color_name": "Black",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1053",
    "gate_pass_no": "158",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Madina Shoes"
  },
  {
    "dispatch_date": "2026-12-15",
    "article_code": "UE106",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 1,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1053",
    "gate_pass_no": "158",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Madina Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE02",
    "color_name": "Black",
    "grade": "A",
    "cartons": 178,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1054",
    "gate_pass_no": "159",
    "unit_rate": 23.21,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo) / B Category"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE02",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 80,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1054",
    "gate_pass_no": "159",
    "unit_rate": 23.21,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo) / B Category"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE02",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 83,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1054",
    "gate_pass_no": "159",
    "unit_rate": 23.21,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo) / B Category"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE02",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 79,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1054",
    "gate_pass_no": "159",
    "unit_rate": 23.21,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Dadson (Stylo) / B Category"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE01",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE01",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE01",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE01",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE09",
    "color_name": "Black",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE09",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE09",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE09",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 2,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE05",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 950,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE102",
    "color_name": "Black",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE102",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE102",
    "color_name": "Khaki",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE102",
    "color_name": "Pink",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE102",
    "color_name": "Army Green",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE102",
    "color_name": "Light Grey",
    "grade": "A",
    "cartons": 5,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 1200,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE103",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE103",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE103",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE103",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE104",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE104",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE104",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE104",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE105",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE105",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE105",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE105",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE106",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE106",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE106",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE106",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE107",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE107",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE107",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE107",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE108",
    "color_name": "Baby Pink",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE108",
    "color_name": "Maroon",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE108",
    "color_name": "Navy",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  },
  {
    "dispatch_date": "2026-12-18",
    "article_code": "UE108",
    "color_name": "Black",
    "grade": "A",
    "cartons": 3,
    "packing_mode": "regular",
    "p_36": 2,
    "p_37": 2,
    "p_38": 2,
    "p_39": 2,
    "p_40": 2,
    "p_41": 2,
    "invoice_no": "1055",
    "gate_pass_no": "162",
    "unit_rate": 980,
    "is_sample": false,
    "issue_reason": "sale",
    "customer_remarks": "Y Shoes"
  }
];

const DISPATCH_INVOICES = [
  {
    "invoice_no": "1001",
    "dispatch_date": "2026-11-03",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "2",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 342000,
    "total_discount": 36000,
    "grand_total": 306000
  },
  {
    "invoice_no": "1002",
    "dispatch_date": "2026-11-04",
    "customer_name": "Paris Shoes",
    "customer_contact": "",
    "customer_address": "Shah Alam market, Lahore",
    "gate_pass_no": "1",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 285000,
    "total_discount": 30000,
    "grand_total": 255000
  },
  {
    "invoice_no": "1003",
    "dispatch_date": "2026-11-05",
    "customer_name": "Ahmad Shoes",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "3",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 684000,
    "total_discount": 72000,
    "grand_total": 612000
  },
  {
    "invoice_no": "1004",
    "dispatch_date": "2026-11-06",
    "customer_name": "SM Shoes",
    "customer_contact": "",
    "customer_address": "Haveli Lakha",
    "gate_pass_no": "4",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 684000,
    "total_discount": 72000,
    "grand_total": 612000
  },
  {
    "invoice_no": "1005",
    "dispatch_date": "2026-11-11",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "5",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 684000,
    "total_discount": 72000,
    "grand_total": 612000
  },
  {
    "invoice_no": "1006",
    "dispatch_date": "2026-11-14",
    "customer_name": "Y Shoes",
    "customer_contact": "",
    "customer_address": "Karachi",
    "gate_pass_no": "7",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 969000,
    "total_discount": 102000,
    "grand_total": 867000
  },
  {
    "invoice_no": "1007",
    "dispatch_date": "2026-11-14",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "9",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 34200,
    "total_discount": 3600,
    "grand_total": 30600
  },
  {
    "invoice_no": "1008",
    "dispatch_date": "2026-11-17",
    "customer_name": "Shoe King",
    "customer_contact": "",
    "customer_address": "Karachi",
    "gate_pass_no": "10",
    "discount_per_pair": 50,
    "notes": "Cash Sale",
    "subtotal": 182400,
    "total_discount": 9600,
    "grand_total": 172800
  },
  {
    "invoice_no": "1009",
    "dispatch_date": "2026-11-17",
    "customer_name": "Muneeb Shoes Co",
    "customer_contact": "",
    "customer_address": "Gujrawala",
    "gate_pass_no": "11",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 205200,
    "total_discount": 21600,
    "grand_total": 183600
  },
  {
    "invoice_no": "1010",
    "dispatch_date": "2026-11-17",
    "customer_name": "Sheikh Chappal Store",
    "customer_contact": "",
    "customer_address": "Gujrawala",
    "gate_pass_no": "12",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 193800,
    "total_discount": 20400,
    "grand_total": 173400
  },
  {
    "invoice_no": "1011",
    "dispatch_date": "2026-11-17",
    "customer_name": "Subhan Traders",
    "customer_contact": "",
    "customer_address": "Band road, Lahore",
    "gate_pass_no": "13",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 114000,
    "total_discount": 12000,
    "grand_total": 102000
  },
  {
    "invoice_no": "1012",
    "dispatch_date": "2026-11-18",
    "customer_name": "Karachi Shoes",
    "customer_contact": "",
    "customer_address": "Karachi",
    "gate_pass_no": "14",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 228000,
    "total_discount": 24000,
    "grand_total": 204000
  },
  {
    "invoice_no": "1013",
    "dispatch_date": "2026-11-18",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "15",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 1824000,
    "total_discount": 192000,
    "grand_total": 1632000
  },
  {
    "invoice_no": "1014",
    "dispatch_date": "2026-11-19",
    "customer_name": "Majid Sheikh Chappal",
    "customer_contact": "",
    "customer_address": "Sialkot",
    "gate_pass_no": "18",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 114000,
    "total_discount": 12000,
    "grand_total": 102000
  },
  {
    "invoice_no": "1015",
    "dispatch_date": "2026-11-19",
    "customer_name": "Dadson (Arsalan)",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "19",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 684000,
    "total_discount": 72000,
    "grand_total": 612000
  },
  {
    "invoice_no": "1016",
    "dispatch_date": "2026-11-21",
    "customer_name": "Dadson (Arsalan)",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore (order 1)",
    "gate_pass_no": "20",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 125400,
    "total_discount": 13200,
    "grand_total": 112200
  },
  {
    "invoice_no": "1017",
    "dispatch_date": "2026-11-21",
    "customer_name": "Dadson (Arsalan)",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore (order 2)",
    "gate_pass_no": "21",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 273600,
    "total_discount": 28800,
    "grand_total": 244800
  },
  {
    "invoice_no": "1018",
    "dispatch_date": "2026-11-24",
    "customer_name": "Y Shoes",
    "customer_contact": "",
    "customer_address": "Karachi",
    "gate_pass_no": "22",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 1368000,
    "total_discount": 144000,
    "grand_total": 1224000
  },
  {
    "invoice_no": "1019",
    "dispatch_date": "2026-11-24",
    "customer_name": "Dadson (shalimar shoes)",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "23",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 57000,
    "total_discount": 6000,
    "grand_total": 51000
  },
  {
    "invoice_no": "1020",
    "dispatch_date": "2026-11-24",
    "customer_name": "Majid Sheikh Chappal",
    "customer_contact": "",
    "customer_address": "Sialkot",
    "gate_pass_no": "24",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 216600,
    "total_discount": 22800,
    "grand_total": 193800
  },
  {
    "invoice_no": "1021",
    "dispatch_date": "2026-11-26",
    "customer_name": "Dadson (Naeem AAA shoes)",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "25",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 228000,
    "total_discount": 24000,
    "grand_total": 204000
  },
  {
    "invoice_no": "1022",
    "dispatch_date": "2026-11-28",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "26",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 193800,
    "total_discount": 20400,
    "grand_total": 173400
  },
  {
    "invoice_no": "1023",
    "dispatch_date": "2026-11-28",
    "customer_name": "Amir Shoes",
    "customer_contact": "",
    "customer_address": "Rawalpindi",
    "gate_pass_no": "27",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 57000,
    "total_discount": 6000,
    "grand_total": 51000
  },
  {
    "invoice_no": "1024",
    "dispatch_date": "2026-11-30",
    "customer_name": "AAA Naeem (AR Rizwan)",
    "customer_contact": "",
    "customer_address": "Hyderabad",
    "gate_pass_no": "28",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 68400,
    "total_discount": 7200,
    "grand_total": 61200
  },
  {
    "invoice_no": "1025",
    "dispatch_date": "2026-11-30",
    "customer_name": "AAA Naeem (Choice Chappal)",
    "customer_contact": "",
    "customer_address": "Karachi",
    "gate_pass_no": "29",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 182400,
    "total_discount": 19200,
    "grand_total": 163200
  },
  {
    "invoice_no": "1026",
    "dispatch_date": "2026-12-01",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "30",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 57000,
    "total_discount": 6000,
    "grand_total": 51000
  },
  {
    "invoice_no": "1027",
    "dispatch_date": "2026-12-02",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "31",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 22800,
    "total_discount": 2400,
    "grand_total": 20400
  },
  {
    "invoice_no": "1028",
    "dispatch_date": "2026-12-04",
    "customer_name": "Dadson (Stylo)",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "33",
    "discount_per_pair": 50,
    "notes": "Credit Sale",
    "subtotal": 5572800,
    "total_discount": 232200,
    "grand_total": 5340600
  },
  {
    "invoice_no": "1029",
    "dispatch_date": "2026-12-05",
    "customer_name": "Shoe King",
    "customer_contact": "",
    "customer_address": "Karachi",
    "gate_pass_no": "34",
    "discount_per_pair": 120,
    "notes": "Cash Sale",
    "subtotal": 364800,
    "total_discount": 46080,
    "grand_total": 318720
  },
  {
    "invoice_no": "1030",
    "dispatch_date": "2026-12-05",
    "customer_name": "AAA Naeem (Best Shoes)",
    "customer_contact": "",
    "customer_address": "Larkana",
    "gate_pass_no": "35",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 91200,
    "total_discount": 9600,
    "grand_total": 81600
  },
  {
    "invoice_no": "1031",
    "dispatch_date": "2026-12-05",
    "customer_name": "AAA Naeem (Rustam Chappal)",
    "customer_contact": "",
    "customer_address": "Larkana",
    "gate_pass_no": "36",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 114000,
    "total_discount": 12000,
    "grand_total": 102000
  },
  {
    "invoice_no": "1032",
    "dispatch_date": "2026-12-05",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "37",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 57600,
    "total_discount": 4800,
    "grand_total": 52800
  },
  {
    "invoice_no": "1033",
    "dispatch_date": "2026-12-07",
    "customer_name": "AAA Naeem (Abbasi Chappal)",
    "customer_contact": "",
    "customer_address": "Larkana",
    "gate_pass_no": "38",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 456000,
    "total_discount": 48000,
    "grand_total": 408000
  },
  {
    "invoice_no": "1034",
    "dispatch_date": "2026-12-07",
    "customer_name": "Azam Shoes",
    "customer_contact": "",
    "customer_address": "Neelum, Kashmir",
    "gate_pass_no": "39",
    "discount_per_pair": 80,
    "notes": "Cash Sale",
    "subtotal": 57000,
    "total_discount": 4800,
    "grand_total": 52200
  },
  {
    "invoice_no": "1035",
    "dispatch_date": "2026-12-07",
    "customer_name": "AAA Naeem (Deluxe Chappal)",
    "customer_contact": "",
    "customer_address": "Larkana",
    "gate_pass_no": "40",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 68400,
    "total_discount": 7200,
    "grand_total": 61200
  },
  {
    "invoice_no": "1036",
    "dispatch_date": "2026-12-08",
    "customer_name": "Amir Shoes",
    "customer_contact": "",
    "customer_address": "Rawalpindi",
    "gate_pass_no": "41",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 45600,
    "total_discount": 4800,
    "grand_total": 40800
  },
  {
    "invoice_no": "1037",
    "dispatch_date": "2026-12-09",
    "customer_name": "Sundar Shoes",
    "customer_contact": "",
    "customer_address": "Kamalia",
    "gate_pass_no": "42",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 114000,
    "total_discount": 12000,
    "grand_total": 102000
  },
  {
    "invoice_no": "1038",
    "dispatch_date": "2026-12-09",
    "customer_name": "Golden Chappal",
    "customer_contact": "",
    "customer_address": "Arif Alauddin - Sukkur",
    "gate_pass_no": "43",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 79800,
    "total_discount": 8400,
    "grand_total": 71400
  },
  {
    "invoice_no": "1039",
    "dispatch_date": "2026-12-09",
    "customer_name": "Nomi Shoes",
    "customer_contact": "",
    "customer_address": "Faisalabad",
    "gate_pass_no": "44",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 94080,
    "total_discount": 9600,
    "grand_total": 84480
  },
  {
    "invoice_no": "1040",
    "dispatch_date": "2026-12-10",
    "customer_name": "SM Shoes",
    "customer_contact": "",
    "customer_address": "Haveli Lakha",
    "gate_pass_no": "45",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 603600,
    "total_discount": 60000,
    "grand_total": 543600
  },
  {
    "invoice_no": "1041",
    "dispatch_date": "2026-12-10",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "46",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 82320,
    "total_discount": 8400,
    "grand_total": 73920
  },
  {
    "invoice_no": "1042",
    "dispatch_date": "2026-12-10",
    "customer_name": "Mode Plastic",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "47",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 235200,
    "total_discount": 24000,
    "grand_total": 211200
  },
  {
    "invoice_no": "1043",
    "dispatch_date": "2026-12-10",
    "customer_name": "Nomi Shoes",
    "customer_contact": "",
    "customer_address": "Faisalabad",
    "gate_pass_no": "48",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 47040,
    "total_discount": 4800,
    "grand_total": 42240
  },
  {
    "invoice_no": "1044",
    "dispatch_date": "2026-12-10",
    "customer_name": "Mian Waseem Shoes",
    "customer_contact": "",
    "customer_address": "Multan",
    "gate_pass_no": "49",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 644160,
    "total_discount": 67200,
    "grand_total": 576960
  },
  {
    "invoice_no": "1045",
    "dispatch_date": "2026-12-11",
    "customer_name": "Jameel Shoes",
    "customer_contact": "",
    "customer_address": "Arif Wala",
    "gate_pass_no": "50",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 144000,
    "total_discount": 12000,
    "grand_total": 132000
  },
  {
    "invoice_no": "1046",
    "dispatch_date": "2026-12-11",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "151",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 57000,
    "total_discount": 6000,
    "grand_total": 51000
  },
  {
    "invoice_no": "1047",
    "dispatch_date": "2026-12-11",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "152",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 75840,
    "total_discount": 7200,
    "grand_total": 68640
  },
  {
    "invoice_no": "1048",
    "dispatch_date": "2026-12-11",
    "customer_name": "Amir Saleem",
    "customer_contact": "",
    "customer_address": "Mandi Yazman",
    "gate_pass_no": "153",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 35280,
    "total_discount": 3600,
    "grand_total": 31680
  },
  {
    "invoice_no": "1049",
    "dispatch_date": "2026-12-14",
    "customer_name": "Mode Plastic",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "154",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 47040,
    "total_discount": 4800,
    "grand_total": 42240
  },
  {
    "invoice_no": "1050",
    "dispatch_date": "2026-12-14",
    "customer_name": "Dadson Footwear",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "155",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 23520,
    "total_discount": 2400,
    "grand_total": 21120
  },
  {
    "invoice_no": "1051",
    "dispatch_date": "2026-12-14",
    "customer_name": "Sheikh Billu",
    "customer_contact": "",
    "customer_address": "Pasroor",
    "gate_pass_no": "156",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 141120,
    "total_discount": 14400,
    "grand_total": 126720
  },
  {
    "invoice_no": "1052",
    "dispatch_date": "2026-12-15",
    "customer_name": "Ahmad Shoes",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "157",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 47040,
    "total_discount": 4800,
    "grand_total": 42240
  },
  {
    "invoice_no": "1053",
    "dispatch_date": "2026-12-15",
    "customer_name": "Madina Shoes",
    "customer_contact": "",
    "customer_address": "Rawalpindi",
    "gate_pass_no": "158",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 47040,
    "total_discount": 4800,
    "grand_total": 42240
  },
  {
    "invoice_no": "1054",
    "dispatch_date": "2026-12-18",
    "customer_name": "Dadson (Stylo) / B Category",
    "customer_contact": "",
    "customer_address": "Timber market, Lahore",
    "gate_pass_no": "159",
    "discount_per_pair": 0,
    "notes": "Cash Sale",
    "subtotal": 116978.4,
    "total_discount": 0,
    "grand_total": 116978.4
  },
  {
    "invoice_no": "1055",
    "dispatch_date": "2026-12-18",
    "customer_name": "Y Shoes",
    "customer_contact": "",
    "customer_address": "Karachi",
    "gate_pass_no": "162",
    "discount_per_pair": 100,
    "notes": "Credit Sale",
    "subtotal": 1518120,
    "total_discount": 147600,
    "grand_total": 1370520
  }
];

const ACCOUNTS = [
  {
    "account_type": "CUSTOMER",
    "name": "Dadson Footwear",
    "contact": "",
    "address": "Timber market, Lahore",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Paris Shoes",
    "contact": "",
    "address": "Shah Alam market, Lahore",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Ahmad Shoes",
    "contact": "",
    "address": "Timber market, Lahore",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "SM Shoes",
    "contact": "",
    "address": "Haveli Lakha",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Y Shoes",
    "contact": "",
    "address": "Karachi",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Shoe King",
    "contact": "",
    "address": "Karachi",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Muneeb Shoes Co",
    "contact": "",
    "address": "Gujrawala",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Sheikh Chappal Store",
    "contact": "",
    "address": "Gujrawala",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Subhan Traders",
    "contact": "",
    "address": "Band road, Lahore",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Karachi Shoes",
    "contact": "",
    "address": "Karachi",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Majid Sheikh Chappal",
    "contact": "",
    "address": "Sialkot",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Dadson (Arsalan)",
    "contact": "",
    "address": "Timber market, Lahore",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Dadson (shalimar shoes)",
    "contact": "",
    "address": "Timber market, Lahore",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Dadson (Naeem AAA shoes)",
    "contact": "",
    "address": "Timber market, Lahore",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Amir Shoes",
    "contact": "",
    "address": "Rawalpindi",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "AAA Naeem (AR Rizwan)",
    "contact": "",
    "address": "Hyderabad",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "AAA Naeem (Choice Chappal)",
    "contact": "",
    "address": "Karachi",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Dadson (Stylo)",
    "contact": "",
    "address": "Timber market, Lahore",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "AAA Naeem (Best Shoes)",
    "contact": "",
    "address": "Larkana",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "AAA Naeem (Rustam Chappal)",
    "contact": "",
    "address": "Larkana",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "AAA Naeem (Abbasi Chappal)",
    "contact": "",
    "address": "Larkana",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Azam Shoes",
    "contact": "",
    "address": "Neelum, Kashmir",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "AAA Naeem (Deluxe Chappal)",
    "contact": "",
    "address": "Larkana",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Sundar Shoes",
    "contact": "",
    "address": "Kamalia",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Golden Chappal",
    "contact": "",
    "address": "Arif Alauddin - Sukkur",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Nomi Shoes",
    "contact": "",
    "address": "Faisalabad",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Mode Plastic",
    "contact": "",
    "address": "Timber market, Lahore",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Mian Waseem Shoes",
    "contact": "",
    "address": "Multan",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Jameel Shoes",
    "contact": "",
    "address": "Arif Wala",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Amir Saleem",
    "contact": "",
    "address": "Mandi Yazman",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Sheikh Billu",
    "contact": "",
    "address": "Pasroor",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Madina Shoes",
    "contact": "",
    "address": "Rawalpindi",
    "opening_balance": 0,
    "notes": ""
  },
  {
    "account_type": "CUSTOMER",
    "name": "Dadson (Stylo) / B Category",
    "contact": "",
    "address": "Timber market, Lahore",
    "opening_balance": 0,
    "notes": ""
  }
];

const ACCOUNT_TRANSACTIONS = [
  {
    "account_type": "CUSTOMER",
    "account_name": "Shoe King",
    "tx_date": "2026-11-17",
    "tx_type": "PAYMENT",
    "reference_no": "INV-1008",
    "payment_method": "Cash",
    "amount": 172800,
    "remarks": "Cash Sale (GP 10)"
  },
  {
    "account_type": "CUSTOMER",
    "account_name": "Shoe King",
    "tx_date": "2026-12-05",
    "tx_type": "PAYMENT",
    "reference_no": "INV-1029",
    "payment_method": "Cash",
    "amount": 318720,
    "remarks": "Cash Sale (GP 34)"
  },
  {
    "account_type": "CUSTOMER",
    "account_name": "Azam Shoes",
    "tx_date": "2026-12-07",
    "tx_type": "PAYMENT",
    "reference_no": "INV-1034",
    "payment_method": "Cash",
    "amount": 52200,
    "remarks": "Cash Sale (GP 39)"
  },
  {
    "account_type": "CUSTOMER",
    "account_name": "Dadson (Stylo) / B Category",
    "tx_date": "2026-12-18",
    "tx_type": "PAYMENT",
    "reference_no": "INV-1054",
    "payment_method": "Cash",
    "amount": 116978.4,
    "remarks": "Cash Sale (GP 159)"
  }
];

const FIXED_ASSETS = [
  {
    "sr_no": 1,
    "asset_name": "Fans",
    "qty": 5,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 2,
    "asset_name": "Iron",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 3,
    "asset_name": "LED Lights",
    "qty": 3,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 4,
    "asset_name": "Bed",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 5,
    "asset_name": "Office Table",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 6,
    "asset_name": "Sole molds",
    "qty": 12,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 7,
    "asset_name": "Shoe Last",
    "qty": 48,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 8,
    "asset_name": "Printer",
    "qty": 2,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 9,
    "asset_name": "AC",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 10,
    "asset_name": "Wooden Rack",
    "qty": 2,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 11,
    "asset_name": "Steel Rack",
    "qty": 3,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 12,
    "asset_name": "Blower",
    "qty": 1,
    "location": "46319",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 13,
    "asset_name": "Office chairs",
    "qty": 4,
    "location": "46319",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 14,
    "asset_name": "Office Sofas",
    "qty": 10,
    "location": "46319",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 15,
    "asset_name": "Generator",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 16,
    "asset_name": "Exhaust",
    "qty": 2,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 17,
    "asset_name": "Mixture machine",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 18,
    "asset_name": "Stabbing machine",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 19,
    "asset_name": "PU Mixer",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 20,
    "asset_name": "Bike",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 21,
    "asset_name": "Loader",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 22,
    "asset_name": "TV",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 23,
    "asset_name": "Cutter machine",
    "qty": 1,
    "location": "",
    "condition": "",
    "purchase_date": null,
    "cost_pkr": null
  },
  {
    "sr_no": 24,
    "asset_name": "Lifter",
    "qty": 1,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-28",
    "cost_pkr": null
  },
  {
    "sr_no": 25,
    "asset_name": "Small Scale",
    "qty": 2,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-28",
    "cost_pkr": null
  },
  {
    "sr_no": 26,
    "asset_name": "Medium Scale",
    "qty": 1,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-28",
    "cost_pkr": null
  },
  {
    "sr_no": 27,
    "asset_name": "Big Scale",
    "qty": 1,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-28",
    "cost_pkr": null
  },
  {
    "sr_no": 28,
    "asset_name": "Ceiling Light",
    "qty": 10,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 27,
    "asset_name": "Office Plate",
    "qty": 12,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 30,
    "asset_name": "Office Glass",
    "qty": 12,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 31,
    "asset_name": "Staff Plates",
    "qty": 6,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 32,
    "asset_name": "Trays",
    "qty": 3,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 33,
    "asset_name": "Fry Pan",
    "qty": 1,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 35,
    "asset_name": "Spoons",
    "qty": 12,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 36,
    "asset_name": "Tea Spoons",
    "qty": 6,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 37,
    "asset_name": "Kitchen Rack",
    "qty": 1,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 38,
    "asset_name": "Office Cup",
    "qty": 6,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 39,
    "asset_name": "Staff Cup",
    "qty": 6,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 40,
    "asset_name": "Steal Glass",
    "qty": 6,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-29",
    "cost_pkr": null
  },
  {
    "sr_no": 41,
    "asset_name": "Compressor",
    "qty": 1,
    "location": "404",
    "condition": "",
    "purchase_date": "2026-10-30",
    "cost_pkr": null
  }
];

module.exports = {
  SIZES,
  SETTINGS,
  ARTICLES,
  COLORS,
  INVENTORY_ITEMS,
  INVENTORY_TRANSACTIONS,
  UPPER_RECEIPTS,
  UPPER_STROBEL_LOGS,
  ASSEMBLY_ISSUES,
  INSOLE_MOVEMENTS,
  FINISHED_GOODS_LOGS,
  DISPATCH_LOGS,
  DISPATCH_INVOICES,
  ACCOUNTS,
  ACCOUNT_TRANSACTIONS,
  FIXED_ASSETS,
};
