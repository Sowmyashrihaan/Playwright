/*
BDD - Behavour driven development
BDD in pR is an approach of writing test in a business readable format,
usually using gherkin syntax such as given,when, then
CUCMBER 
It is an BDD framework or tool used to write test case in a simple,human readable 
language called gherkin.
Main keywords in CUCUMBER:
 >Feature - Functionality being tested
 >Scenario - Individual test case
 >Given - Pre- condition
>When - Action
>Then - Expected result
>And -Additional test

Feature : Login Functionality
Scenario Login with valid credential
Given User is on the login page
When User enters valid username and password
And User clicks the login button
Then User should see the home page.

Folder Name - features
 File Name - login.feature

 login.feature - It is a feature file, it contains test scenarios, written in BDD format, 
 using keywords like Feature, Scenario, When, Given, Then. It is written in 
 simple english. Even non -technical users can understand.
 It describes application behaviour: It explains how login fn should work.

 Foler name - Step Definition : 
 FileNme : login.step.js
 login.step.js is called step definition file, it contains the actual automation code for
 the each steps written inside the feature file.
 Difference between login.feature and login.spec.js

 Login.feature                  login.spec.js
 1) contains test scenario      1) contains automation code
 2) written in english          2) Written in javascript
 3) Easy for business users.    3) Easy for automation testers
 4) Uses given,when etc         4) Use playwright+cucumber code


 Cucumber Hooks
 1. BeforeAll - Runs only one before scenario.
 2. AfterAll - executes one time after all scenarios are execcuted.
 Before - This hook execute before each scenarion 
 after - This hook executes after each scenario
 Beforestep - This hok executes before every step in a scenario.
 after step- 


 









*/