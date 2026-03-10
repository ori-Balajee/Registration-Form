const password = document.querySelector("#password");
const showPass = document.querySelector("#showPass");
const phoneNum = document.querySelector("#phone");
const sub = document.querySelector(".sum");

showPass.addEventListener("click",()=>{
    if(password.type === "password"){
        password.type = "text";
        showPass.textContent = "HIDE";
    }else{
        password.type = "password";
        showPass.textContent = "SHOW";
    }
});

phoneNum.addEventListener('input', () => {
  if (/^\d{10}$/.test(phone.value)) {
    phoneNum.style.borderColor = 'green'; // valid
  } else {
    phoneNum.style.borderColor = 'red'; // invalid
  }
});

let submissions = JSON.parse(localStorage.getItem('logs')) || [];

sub.addEventListener('click',(e)=>{
    e.preventDefault();
    const entry = {
        phone: phoneNum.value,
        password: password.value
    };

  submissions.push(entry);
  localStorage.setItem("logs", JSON.stringify(submissions));
  console.log(submissions);
});