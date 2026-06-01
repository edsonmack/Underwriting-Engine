"""system a import fields

Revision ID: 20260601_0002
Revises: 20260601_0001
Create Date: 2026-06-01
"""
from alembic import op
import sqlalchemy as sa

revision = "20260601_0002"
down_revision = "20260601_0001"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column(
        "underwriting_tasks",
        sa.Column("system_a_id", sa.String(length=120), nullable=True),
    )
    op.create_index(
        "ix_underwriting_tasks_system_a_id",
        "underwriting_tasks",
        ["system_a_id"],
        unique=False,
    )


def downgrade() -> None:
    op.drop_index("ix_underwriting_tasks_system_a_id", table_name="underwriting_tasks")
    op.drop_column("underwriting_tasks", "system_a_id")
