/*playwright is an open source automation testing framework developed by Microsoft.
It is mainly used to automate and test web applications.
Playwright can automate : Web browsers,Mouse actions
(click,mouse hovering, drag and drop,right click etc)
,Forms and input fields,multiple windows and tabs,
alerts or dialogues,frames,assertions(for validations),
api testing,visual testing.
Browsers : Chromium, Firefox,Webkit. 
Languages : Javascript, typescript, java, Python, .net.
Playwright.config.js : Playwright .config.js is a 
central configuaration file in a playwright project.
It is used to manage settings such as Test Directory, Browser,
Time Out, Screenshot,Videos,Reports and other test execution options.

                 
Feature     Selenium                                 Playwright
            1.Browser Automation Tool.                  1. Modern Browser automation framework
 Languages   2.Java,Python,Csharp,Javascript,Ruby        2.JS,TS,Java,Python,.net    
 Browsers   3. Chrome,Firefox,Edge,Safari               3.Chromium,Firefox,Webkit
 Speed         4. Slower                                4. Faster generally
auto-waiting  5. Not builtin for all operations         5. Built in
wait-handling   6.explict,implicit,fluent, wait          6.automatic waiting+explicit wait when required.
locators        7.id,name,classname,css,Xpath,etc        7.general locators+special locators
screenshots     8.requires additional set up            8.Built in  set up
video recording 9.requires additional setup             9.Built in set up

//playwright test runner
/*test ->used to create test case
//expect -> used to validate
//@playwright /test ->official playwritght test runner package used to write,
,execute and validate test case.*/

/*fixtute is a resuable set up function. here it is browser
//broser fixture pass cheyumbol browser automatic launch avum
//context fixture : provide fresh browser set up like incognito
//context fixture : a fresh browser section like incognito
//means a clean browser environment with no cookies or histories.
//page fixture : a single browser tab.
//await : aa line of code execute cheythe adutha line ilotu move cheyu
//new context -used to create a new broswer session/new context*/

/*12/11/26 
Design Pattern 
Page Object Model [POM] - POM stands for Page Object Model
It is a design pattern used in playwrigt automation testing to organise code, reduce duplication, and make testcripts 
easier to maintain.
Q : Why do we use POM?
Ans : Suppose we are testing the source demo website
We need to test login with valid credentials, invalid credentials etc
Without POM, we might write the same locators and login steps repeatedly in every test cases.
With POM , we write the locators and reusable methods in one page class and call them from multiple testcase.
Advantages :
1. Code resuablility
2. Less code duplication
3. Easy maintaenance
4. Better code organisation
5. Easier to manage large automation projects.

Eg: login 
loginpage.js- Page class contains locators and resuable methods.
login.spec.js - test class
test class contains testcases and validations.



*/