import Page from './page'

class CoursePage extends Page {

    public get txtSearch() {
        return $('input[placeholder*="search"], input[placeholder*="Search"], input.search-input, [role="searchbox"]')
    }

    public get courseName() {
        return $('//*[contains(text(),"automated created course")]')
    }

    public get btnBuyNow() {
        return $('//*[contains(text(),"Buy Now")]')
    }

 

    async buyCourse() {

        await this.courseName.waitForDisplayed({ timeout: 10000 })
        await this.courseName.click()

        await this.btnBuyNow.waitForClickable({ timeout: 10000 })
        await this.btnBuyNow.click()
    }
}

export default new CoursePage()