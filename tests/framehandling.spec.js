/* a frame is a html document embedded inside another webpage,using 
via an iframe element.
Q. how do you handle frames in PR?
ANs: We can use page.frameLocator() to locate element inside an iframe
and perform actions such as clicking, filling text and validating text.
Q. Diffence between page.Locator and page.frameLocator
page.locator - locates elements in the main page.
page.frameLocator - locates elements inside an iframe.


*/

import{test,expect} from '@playwright/test'
test('frame handling',async ({page})=>{
    page.goto('https://demoqa.com/frames')
    const framepage = page.frameLocator('#frame1')
    console.log(await framepage.locator('#sampleHeading').textContent())
await page.waitForTimeout(3000)

})