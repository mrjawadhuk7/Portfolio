// toggle icon navbar

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
} 

// scroll section

let sections = document.querySelectorAll('section');
let navLinks =document.querySelectorAll('header nav a');

window.onscroll = () => {

    sections.forEach(sec => {
        let top =window.scrollY;
        let offset =sec.offsetTop -100;
        let height =sec.offsetHeight;
        let id =sec.getAttribute('id');

        if(top >= offset && top <offset + height){
            // active navbar links
            navLinks.forEach(links =>{
                links.classList.remove('active');
                document.querySelector('header nav a[href*='+ id +']').classList.add('active');
            });
            //action section for animation on scroll
            sec.classList.add('show-animate');
        };
        // if want to use animation that repeats on scroll use this   
        sec.classList.remove('show-animate');
    });
     // sticky header
    let header = document.querySelector('header');
    header.classList.toggle('sticky',window.scrollY > 100)

    // romove toggle icon

    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
}

// document.getElementById('').onclick = function(){
  
// }

//

const form = document.getElementById('form');
const result = document.getElementById('result');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const formData = new FormData(form);
  const object = Object.fromEntries(formData);
  const json = JSON.stringify(object);
  result.innerHTML = "Please wait..."

    fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: json
        })
        .then(async (response) => {
            let json = await response.json();
            if (response.status == 200) {
                result.innerHTML = "Form submitted successfully";
            } else {
                console.log(response);
                result.innerHTML = json.message;
            }
        })
        .catch(error => {
            console.log(error);
            result.innerHTML = "Something went wrong!";
        })
        .then(function() {
            form.reset();
            setTimeout(() => {
                result.style.display = "none";
            }, 3000);
        });
});

//emailjs script  js

document.getElementById('contact-form')
.addEventListener('submit',(e)=>{
    e.preventDefault();
    let params={
        form_data:document.getElementById('full-name').value,
      
        mobile_number:document.getElementById('mobile-number').value,

        Email : document.getElementById('email-s').value,

        Email_subject:document.getElementById('email-sub').value,

        Message:document.getElementById('message-input').value,


    }
    console.log(params)
})