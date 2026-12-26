import { test, expect } from '../src/fixtures/pagefixtures';
import { utils } from '../src/utils/testdata';

test.beforeEach(async ({ loginpage }) => {
    await loginpage.navigateToLoginPage();
});

for (const data of utils) {

test(`Verify Invalid Login with ${data.email}`, async ({ loginpage }) => {

        await loginpage.login(data.email, data.password);

        expect(await loginpage.isErrorMessageVisible()).toBeTruthy();

    });
}