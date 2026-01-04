import supabase from './config.js'

window.loginUser = async function () {
  console.log('LOGIN CLICKED');

  const form = document.getElementById('loginForm');

  const email = form.email.value;
  const password = form.password.value;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    Swal.fire({
      icon: 'error',
      title: 'Invalid Credentials',
      text: 'Email or password is incorrect'
    });
  } else {
    Swal.fire({
      icon: 'success',
      title: 'Login Successful',
      text: 'Welcome 🎉'
    }).then(() => {
      window.location.href = '../index.html';
    });
  }
};
