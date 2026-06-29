(function () {
  'use strict';

  angular.module('instagramLogin', [])
    .controller('LoginController', LoginController);

  function LoginController($timeout) {
    var vm = this;

    vm.username = '';
    vm.password = '';
    vm.usernameFocus = false;
    vm.passwordFocus = false;
    vm.isLoading = false;
    vm.errorMessage = '';
    vm.successMessage = '';

    vm.login = login;
    vm.loginWithFacebook = loginWithFacebook;
    vm.forgotPassword = forgotPassword;
    vm.createAccount = createAccount;

    function login() {
      vm.errorMessage = '';
      vm.successMessage = '';

      if (!vm.username.trim() || vm.password.length < 6) {
        vm.errorMessage = 'Please enter a valid username and password (min 6 characters).';
        return;
      }

      vm.isLoading = true;

      $timeout(function () {
        vm.isLoading = false;

        if (vm.username.toLowerCase() === 'demo' && vm.password === 'password') {
          vm.successMessage = 'Welcome back, ' + vm.username + '! (Demo login successful)';
        } else {
          vm.errorMessage = 'Sorry, your password was incorrect. Please double-check your password.';
        }
      }, 1200);
    }

    function loginWithFacebook() {
      vm.errorMessage = '';
      vm.successMessage = 'Facebook login is not connected in this demo.';
    }

    function forgotPassword(event) {
      event.preventDefault();
      vm.errorMessage = '';
      vm.successMessage = 'Password reset link would be sent to your email or phone.';
    }

    function createAccount() {
      vm.errorMessage = '';
      vm.successMessage = 'Create account page is not implemented in this demo.';
    }
  }

  LoginController.$inject = ['$timeout'];
})();
