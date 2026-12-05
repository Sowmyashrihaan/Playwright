Feature:Login Functionality
@login
Scenario:Login with valid credentials

Given user is on the login page
When user enters valid user name and password
Then user should be logged in 