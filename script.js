const emaill = document.getElementById('emaila');
const pwd = document.getElementById('passworda');
const signo = document.getElementById('signout');
const logbtn = document.getElementById('logbtn');
const wrapper= document.getElementById('wrappa');
const ifcor = document.getElementById('ifcorrect');
const invald = document.getElementById('inval');

function toggleAcct(){
    if(emaill.value==="PremiumOnly" && pwd.value==="Premium101$"){
        wrapper.classList.toggle('hidden');
        ifcor.classList.toggle('hidden');
        emaill.value = '';
        pwd.value = '';
    } else invald.classList.toggle('hidden');
};
function removere(){
    ifcor.classList.toggle('hidden');
    wrapper.classList.toggle('hidden');
    invald.classList.remove('hidden');
};
logbtn.addEventListener('click', toggleAcct);
signo.addEventListener('click', removere);