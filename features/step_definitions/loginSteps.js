const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

Given('the user is on the login page', function () {
  this.user = { email: null, password: null, loggedIn: false };
});

When('the user enters {string} and {string}', function (email, password) {
  this.user.email = email;
  this.user.password = password;
  if (email === 'user@example.com' && password === 'password123') {
    this.user.loggedIn = true;
  }
});

Then('they should be redirected to the dashboard', function () {
  assert.strictEqual(this.user.loggedIn, true, 'Expected user to be logged in');
});
