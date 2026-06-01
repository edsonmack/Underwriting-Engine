KPI_DATA = {
    "total_fetched": 142,
    "completed": 98,
    "completion_rate": 69,
    "in_flight": 40,
    "escalated": 4,
    "unassigned": 4,
    "awaiting_system_b": 18,
    "awaiting_collection": 14,
    "awaiting_policy": 8,
}

BOT_STATUS = [
    {"id": 1, "name": "Bot 1 (System A)", "last_run": "09:45 AM", "status": "success", "detail": "3 new records"},
    {"id": 2, "name": "Bot 2 (Proposals)", "last_run": "09:50 AM", "status": "success", "detail": "2 updated"},
    {"id": 3, "name": "Bot 3 (Collections)", "last_run": "09:50 AM", "status": "failed", "detail": "Run failed"},
]

TASKS = [
    {
        "id": 1,
        "risk_note": "RN-17688",
        "insured": "ALI ABDALLAH TALIB",
        "product": "Motor",
        "underwriter": "John Mwangi",
        "status": "in_progress",
        "priority": "normal",
        "age": "6 hrs",
        "due": "Due in 2 hrs",
        "sla_percent": 75,
        "vehicle_reg": "T623DTE",
        "cover_type": "Third Party Only",
        "company": "Tanzindia Assurance",
        "proposal_no": "UW-2026-00891",
        "collection_id": "-",
        "policy_no": "-",
        "premium": "-",
        "audit": [
            {"time": "09:32 AM", "actor": "Bot 1", "action": "Fetched from System A"},
            {"time": "09:32 AM", "actor": "System", "action": "Auto-assigned to John Mwangi"},
            {"time": "10:15 AM", "actor": "John Mwangi", "action": "Opened task - in progress"},
        ],
    },
    {
        "id": 2,
        "risk_note": "RN-17665",
        "insured": "JAMES OMONDI",
        "product": "Motor",
        "underwriter": "John Mwangi",
        "status": "pending_policy",
        "priority": "high",
        "age": "2 days",
        "due": "Due in 1 hr",
        "sla_percent": 90,
        "vehicle_reg": "T390DDX",
        "cover_type": "Third Party Only",
        "company": "Trans Africa Insurance Brokers",
        "proposal_no": "UW-2026-00880",
        "collection_id": "126101100000805",
        "policy_no": "-",
        "premium": "TZS 118,000",
        "audit": [
            {"time": "2 days ago", "actor": "Bot 1", "action": "Fetched and assigned"},
            {"time": "Today", "actor": "Bot 3", "action": "Collection ID found - pending policy"},
        ],
    },
]

RECONCILIATION = {
    "summary": {
        "total_fetched": 142,
        "completed": 98,
        "completion_rate": 69,
        "gap1_total": 22,
        "gap2_total": 14,
        "gap3_total": 8,
    },
    "gaps": [
        {"risk_note": "RN-17671", "insured": "FATUMA ALLY", "gap": "System A to B", "severity": "high"},
        {"risk_note": "RN-17665", "insured": "JAMES OMONDI", "gap": "Collection to Policy", "severity": "high"},
    ],
}

REPORTS = {
    "productivity": {
        "total_assigned": 164,
        "completed": 152,
        "completion_rate": 93,
        "escalated": 5,
    },
    "backlog": {"total_open": 44, "unassigned": 4, "overdue": 16},
    "turnaround": {"avg_end_to_end": "24.2 hrs"},
}

SETTINGS = {
    "underwriters": [
        {"id": 1, "name": "John Mwangi", "capacity": 20, "products": ["Motor", "Property"], "active": True},
        {"id": 2, "name": "Sara Kimaro", "capacity": 15, "products": ["Motor"], "active": True},
    ],
    "system": {"bot_interval_minutes": 30, "escalation_hours": 48, "auto_assign": True},
}
