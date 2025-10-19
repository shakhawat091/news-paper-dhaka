 
const logos = document.querySelectorAll('.logo');
const titles = document.querySelectorAll('.title');

logos.forEach((logo, index) => {
    logo.addEventListener('mouseover', function() {
        titles[index].style.color = '#00a651';  
        logo.style.transform = 'scale(1.03)';
    });

    logo.addEventListener('mouseout', function() {
        titles[index].style.color = '';
        logo.style.transform = 'none';
    });
});

titles.forEach((title, index) => {
    title.addEventListener('mouseover', function() {
        title.style.color = '#00a651'; 
        logos[index].style.transform = 'scale(1.03)';
    }); 

    title.addEventListener('mouseout', function() {
        title.style.color = '';
        logos[index].style.transform = 'none';
    });
});







const menuTogglee = document.getElementById('menuTogglee');
const closeBtn = document.getElementById('closeBtn');
const sidebar = document.getElementById('sidebar');
const mainContent = document.querySelector('.main-content');
menuTogglee.addEventListener('click', function() {
    sidebar.classList.add('active');
    mainContent.classList.add('shifted');
    menuTogglee.style.display = 'none';
});
closeBtn.addEventListener('click', function() {
    sidebar.classList.remove('active');
    mainContent.classList.remove('shifted');
    menuTogglee.style.display = 'block'; 
});




const menuBtn = document.getElementById('menuBtn');
const closeBtnn = document.getElementById('closeBtnn');
const sidebarr = document.getElementById('sidebarr');

menuBtn.addEventListener('click', function() {
    sidebarr.style.left = '6rem';  
    menuBtn.style.display = 'none';  
});

closeBtnn.addEventListener('click', function() {
    sidebarr.style.left = '-250px';  
    menuBtn.style.display = 'block'; 
});
   
