

  const menuBtn = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".navbar ul");
  
  menuBtn.onclick = () => {
    navMenu.classList.toggle("active");
  }
  
  