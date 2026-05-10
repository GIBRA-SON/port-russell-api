const API = 'http://localhost:3000';


const form = document.getElementById('login');
const email = document.getElementById('email');
const password = document.getElementById('password');
if(form){
  form.addEventListener('submit', async(e)=>{
    e.preventDefault();
    const res = await fetch(API+'/login',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({email:email.value,password:password.value})
    });
    const data = await res.json();

    if (!res.ok) {
  alert(data.message || "Erreur login");
  return;
}

    localStorage.setItem('token',data.token);
    localStorage.setItem('user',JSON.stringify(data.user));
    window.location='dashboard.html';
  });
}

if(document.getElementById('user')){
  const user = JSON.parse(localStorage.getItem('user'));
  document.getElementById('user').innerText = user.email;
  document.getElementById('date').innerText = new Date();
}

function logout(){
  localStorage.clear();
  window.location='index.html';
}

