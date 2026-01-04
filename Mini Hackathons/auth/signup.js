import supabase from './config.js'

window.signupUser = async function () {
  console.log('SIGNUP CLICKED');

  const form = document.getElementById('signupForm');

  const email = form.email.value;
  const password = form.password.value;
  const confirm = document.getElementById('confirmPassword').value;

  if (password !== confirm) {
    Swal.fire('Error', 'Passwords do not match', 'error');
    return;
  }

  const { error } = await supabase.auth.signUp({
    email,
    password
  });

  if (error) {
    Swal.fire('Error', error.message, 'error');
  } else {
    Swal.fire('Success', 'Account created!', 'success')
      .then(() => {
        window.location.href = 'login.html';
      });
  }
};
