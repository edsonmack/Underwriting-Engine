from dataclasses import dataclass
import re
from urllib.parse import urljoin

from playwright.sync_api import Locator, Page, TimeoutError as PlaywrightTimeoutError, sync_playwright

from app.core.config import settings


@dataclass
class SystemARiskNote:
    risk_note: str
    insured: str
    product: str
    system_a_id: str | None = None
    system_id: str | None = None
    vehicle_reg: str | None = None
    cover_type: str | None = None
    cover_start: str | None = None
    cover_end: str | None = None
    company: str | None = None


class SystemAScraper:
    def __init__(
        self,
        url: str = settings.system_a_url,
        user_id: str = settings.system_a_user_id,
        password: str = settings.system_a_password,
        headless: bool = settings.system_a_headless,
        browser_channel: str = settings.system_a_browser_channel,
    ) -> None:
        self.url = url
        self.user_id = user_id
        self.password = password
        self.headless = headless
        self.browser_channel = browser_channel

    def fetch_risk_notes(
        self,
        from_date: str | None = None,
        to_date: str | None = None,
    ) -> list[SystemARiskNote]:
        self._validate_credentials()
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(
                headless=self.headless,
                channel=self.browser_channel or None,
            )
            page = browser.new_page()
            try:
                page.goto(self.url, wait_until="domcontentloaded")
                self._login(page)
                records = self._parse_current_page(page, from_date=from_date, to_date=to_date)
                return records
            finally:
                browser.close()

    def _login(self, page: Page) -> None:
        user_input = self._first_visible(
            "User Id",
            [
                page.get_by_label("User Id"),
                page.get_by_placeholder("User Id"),
                page.get_by_role("textbox", name="User Id"),
                page.get_by_role("textbox").nth(0),
                page.locator("input[type='text'], input[type='email'], input:not([type])").nth(0),
            ],
        )
        password_input = self._first_visible(
            "Password",
            [
                page.get_by_label("Password"),
                page.get_by_placeholder("Password"),
                page.get_by_role("textbox", name="Password"),
                page.get_by_role("textbox").nth(1),
                page.locator("input[type='password']").nth(0),
            ],
        )

        user_input.fill(self.user_id)
        password_input.fill(self.password)
        page.get_by_role("button", name="Login").click()
        page.wait_for_load_state("domcontentloaded")

    def _first_visible(self, name: str, candidates: list[Locator]) -> Locator:
        last_error: PlaywrightTimeoutError | None = None
        for locator in candidates:
            try:
                locator.wait_for(state="visible", timeout=5_000)
                return locator
            except PlaywrightTimeoutError as exc:
                last_error = exc

        raise RuntimeError(f"Could not find visible System A login field: {name}") from last_error

    def _validate_credentials(self) -> None:
        if not self.user_id or not self.password:
            raise RuntimeError(
                "SYSTEM_A_USER_ID and SYSTEM_A_PASSWORD must be set before running Bot 1."
            )

    def _parse_current_page(
        self,
        page: Page,
        from_date: str | None = None,
        to_date: str | None = None,
    ) -> list[SystemARiskNote]:
        try:
            page.goto(urljoin(self.url, "wfICNM.aspx"), wait_until="domcontentloaded")
            page.locator("#sort_table").wait_for(state="visible", timeout=20_000)
            self._select_all_branches(page)
            self._apply_date_filter(page, from_date=from_date, to_date=to_date)
        except PlaywrightTimeoutError:
            raise RuntimeError(
                "Logged in, but Bot 1 could not find the Risk Note table."
            )

        rows = self._read_all_table_rows(page)
        records: list[SystemARiskNote] = []
        for row in rows:
            if not row or len(row) == 1 and "No data available" in row[0]:
                continue
            if len(row) < 7:
                continue

            risk_note_lines = self._lines(row[2])
            insured_lines = self._lines(row[3])
            cover_lines = self._lines(row[4])
            cover_period_lines = self._lines(row[5])
            cover_details = self._parse_cover_details(row[4])

            risk_note = self._first_line(risk_note_lines)
            if not risk_note:
                continue

            records.append(
                SystemARiskNote(
                    risk_note=risk_note,
                    insured=self._first_line(insured_lines) or "Unknown insured",
                    product=cover_details.get("product") or self._first_line(cover_lines) or "Unknown product",
                    system_a_id=risk_note,
                    system_id=risk_note_lines[1] if len(risk_note_lines) > 1 else None,
                    vehicle_reg=cover_details.get("vehicle_reg"),
                    cover_type=cover_details.get("cover_type"),
                    cover_start=cover_period_lines[0] if cover_period_lines else None,
                    cover_end=cover_period_lines[1] if len(cover_period_lines) > 1 else None,
                    company=self._first_line(self._lines(row[6])),
                )
            )

        return records

    def _select_all_branches(self, page: Page) -> None:
        branch = page.locator("#MainContent_cmbBranch")
        branch.wait_for(state="attached", timeout=20_000)
        branch.select_option(value="")
        page.evaluate(
            """() => {
                const branch = document.getElementById("MainContent_cmbBranch");
                if (!branch) return;
                branch.dispatchEvent(new Event("change", { bubbles: true }));
            }"""
        )
        page.wait_for_timeout(1_000)

    def _read_all_table_rows(self, page: Page) -> list[list[str]]:
        rows: list[list[str]] = []
        seen_pages: set[str] = set()

        while True:
            current_page = self._current_page_number(page)
            if current_page in seen_pages:
                break
            seen_pages.add(current_page)
            rows.extend(self._read_visible_table_rows(page))

            next_button = page.locator("#sort_table_next")
            class_name = next_button.get_attribute("class") or ""
            if "disabled" in class_name:
                break

            next_button.click()
            page.wait_for_timeout(2_000)

        return rows

    def _read_visible_table_rows(self, page: Page) -> list[list[str]]:
        return page.locator("#sort_table tbody tr").evaluate_all(
            """rows => rows.map(row =>
                Array.from(row.querySelectorAll("td")).map(cell => cell.innerText.trim())
            )"""
        )

    def _current_page_number(self, page: Page) -> str:
        return page.locator("#sort_table_paginate .paginate_button.current").inner_text(
            timeout=5_000
        )

    def _apply_date_filter(
        self,
        page: Page,
        from_date: str | None = None,
        to_date: str | None = None,
    ) -> None:
        if not from_date and not to_date:
            return

        page.evaluate(
            """({ fromDate, toDate }) => {
                const setValue = (id, value) => {
                    if (!value) return;
                    const el = document.getElementById(id);
                    if (!el) throw new Error(`Missing ${id}`);
                    el.value = value;
                    el.dispatchEvent(new Event("input", { bubbles: true }));
                    el.dispatchEvent(new Event("change", { bubbles: true }));
                };
                setValue("MainContent_txtSrchFromDate", fromDate);
                setValue("MainContent_txtSrchToDate", toDate);
            }""",
            {"fromDate": from_date, "toDate": to_date},
        )
        page.locator("#MainContent_btnSearch").click()
        try:
            page.wait_for_load_state("domcontentloaded", timeout=20_000)
        except PlaywrightTimeoutError:
            pass
        page.locator("#sort_table").wait_for(state="visible", timeout=20_000)
        page.wait_for_timeout(5_000)

    def _lines(self, value: str) -> list[str]:
        return [line.strip() for line in value.splitlines() if line.strip()]

    def _first_line(self, lines: list[str]) -> str | None:
        return lines[0] if lines else None

    def _match_label(self, lines: list[str], label: str) -> str | None:
        prefix = f"{label}:"
        for line in lines:
            if line.lower().startswith(prefix.lower()):
                return line.split(":", 1)[1].strip() or None
        return None

    def _parse_cover_details(self, value: str) -> dict[str, str | None]:
        product = value.split("#", 1)[0].strip() if "#" in value else None
        vehicle_match = re.search(r"#\s*([^,\s]+)", value)
        cover_match = re.search(r"Cover\s+#\s*([^,\s]+)\s*(.*)$", value)
        return {
            "product": product,
            "vehicle_reg": vehicle_match.group(1) if vehicle_match else None,
            "cover_type": cover_match.group(2).strip() if cover_match else None,
        }
