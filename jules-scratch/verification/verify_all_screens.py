import time
from playwright.sync_api import sync_playwright, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context()
    page = context.new_page()

    try:
        # Navigate to the app
        page.goto("http://localhost:8081", timeout=60000)

        # Welcome Screen
        expect(page.get_by_text("Your space for growth and reflection.")).to_be_visible(timeout=30000)
        page.screenshot(path="jules-scratch/verification/01_welcome_screen.png")
        page.get_by_text("Sign Up with Email").click()

        # Home Screen
        expect(page.get_by_text("Good Morning, Alex")).to_be_visible(timeout=30000)
        page.screenshot(path="jules-scratch/verification/02_home_screen.png")

        # Journal Screen
        page.get_by_text("Journal").click()
        expect(page.get_by_text("What's on your mind?")).to_be_visible(timeout=30000)
        page.screenshot(path="jules-scratch/verification/03_journal_screen.png")
        page.get_by_text("arrow-back-ios").click() # Go back to Home

        # Goals Screen
        page.get_by_text("Goals").click()
        expect(page.get_by_text("Find a goal...")).to_be_visible(timeout=30000)
        page.screenshot(path="jules-scratch/verification/04_goals_screen.png")
        page.get_by_text("menu").click() # Go back to Home (using menu icon for now)

        # Affirmations Screen
        page.get_by_text("Today's Affirmation").click()
        expect(page.get_by_text("What do you want to focus on today?")).to_be_visible(timeout=30000)
        page.screenshot(path="jules-scratch/verification/05_affirmations_screen.png")
        page.get_by_text("arrow-back").click() # Go back to Home

        # Progress Screen
        page.get_by_text("Daily Goals").click()
        expect(page.get_by_text("This Week's Snapshot")).to_be_visible(timeout=30000)
        page.screenshot(path="jules-scratch/verification/06_progress_screen.png")

    finally:
        browser.close()

with sync_playwright() as playwright:
    run(playwright)