"""initial schema

Revision ID: 20260601_0001
Revises:
Create Date: 2026-06-01
"""
from alembic import op
import sqlalchemy as sa

revision = "20260601_0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "users",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("name", sa.String(120), nullable=False),
        sa.Column("email", sa.String(180), nullable=False),
        sa.Column("role", sa.String(60), nullable=False),
        sa.Column("branch", sa.String(120), nullable=True),
        sa.Column("is_active", sa.Boolean(), nullable=False),
        sa.Column("created_at", sa.DateTime(), nullable=False),
    )
    op.create_index("ix_users_email", "users", ["email"], unique=True)
    op.create_index("ix_users_name", "users", ["name"])
    op.create_index("ix_users_role", "users", ["role"])

    op.create_table(
        "underwriting_tasks",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("risk_note", sa.String(40), nullable=False),
        sa.Column("insured", sa.String(200), nullable=False),
        sa.Column("product", sa.String(80), nullable=False),
        sa.Column("underwriter", sa.String(120), nullable=True),
        sa.Column("status", sa.String(60), nullable=False),
        sa.Column("priority", sa.String(40), nullable=False),
        sa.Column("age", sa.String(40), nullable=False),
        sa.Column("due", sa.String(80), nullable=False),
        sa.Column("sla_percent", sa.Integer(), nullable=False),
        sa.Column("vehicle_reg", sa.String(80), nullable=True),
        sa.Column("tacl_no", sa.String(80), nullable=True),
        sa.Column("cover_type", sa.String(120), nullable=True),
        sa.Column("cover_start", sa.String(80), nullable=True),
        sa.Column("cover_end", sa.String(80), nullable=True),
        sa.Column("company", sa.String(180), nullable=True),
        sa.Column("proposal_no", sa.String(80), nullable=True),
        sa.Column("system_id", sa.String(80), nullable=True),
        sa.Column("collection_id", sa.String(80), nullable=True),
        sa.Column("policy_no", sa.String(120), nullable=True),
        sa.Column("premium", sa.String(80), nullable=True),
        sa.Column("sum_insured", sa.String(80), nullable=True),
        sa.Column("notes", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=False),
        sa.Column("updated_at", sa.DateTime(), nullable=False),
    )
    op.create_index("ix_underwriting_tasks_risk_note", "underwriting_tasks", ["risk_note"], unique=True)
    op.create_index("ix_underwriting_tasks_insured", "underwriting_tasks", ["insured"])
    op.create_index("ix_underwriting_tasks_product", "underwriting_tasks", ["product"])
    op.create_index("ix_underwriting_tasks_status", "underwriting_tasks", ["status"])

    op.create_table(
        "audit_logs",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("task_id", sa.Integer(), sa.ForeignKey("underwriting_tasks.id"), nullable=True),
        sa.Column("actor", sa.String(120), nullable=False),
        sa.Column("action", sa.String(120), nullable=False),
        sa.Column("detail", sa.Text(), nullable=False),
        sa.Column("created_at", sa.DateTime(), nullable=False),
    )
    op.create_index("ix_audit_logs_actor", "audit_logs", ["actor"])
    op.create_index("ix_audit_logs_action", "audit_logs", ["action"])


def downgrade() -> None:
    op.drop_index("ix_audit_logs_action", table_name="audit_logs")
    op.drop_index("ix_audit_logs_actor", table_name="audit_logs")
    op.drop_table("audit_logs")
    op.drop_index("ix_underwriting_tasks_status", table_name="underwriting_tasks")
    op.drop_index("ix_underwriting_tasks_product", table_name="underwriting_tasks")
    op.drop_index("ix_underwriting_tasks_insured", table_name="underwriting_tasks")
    op.drop_index("ix_underwriting_tasks_risk_note", table_name="underwriting_tasks")
    op.drop_table("underwriting_tasks")
    op.drop_index("ix_users_role", table_name="users")
    op.drop_index("ix_users_name", table_name="users")
    op.drop_index("ix_users_email", table_name="users")
    op.drop_table("users")
