class CommonUtils {
    constructor(page) {
        this.page = page;
    }

    async navigateTo(url) {
        await this.page.goto(url);
    }

    async waitForElement(selector) {
        await this.page.waitForSelector(selector);
    }

    async clickElement(selector) {
        await this.page.click(selector);
    }

    async fillInput(selector, text) {
        await this.page.fill(selector, text);
    }

    async getText(selector) {
        return await this.page.textContent(selector);
    }

    async isElementVisible(selector) {
        return await this.page.isVisible(selector);
    }
}

module.exports = CommonUtils;
