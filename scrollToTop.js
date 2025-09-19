  //  Get all hero buttons nimation
        const heroButtons = document.querySelectorAll('.hero-btn');

        heroButtons.forEach(button => {
            // Store original gradient
            // const originalGradient = 'linear-gradient(to right, rgb(141, 2, 2), rgb(227, 30, 36))';
            const originalGradient = 'linear-gradient(to right, rgb(80, 0, 0), rgb(141, 2, 2), rgb(200, 20, 20), rgb(227, 30, 36))';

  
            const hoverColor = 'rgb(227, 30, 36)';

            // Mouse enter event
            button.addEventListener('mouseenter', function() {
                this.style.background = hoverColor;
            });

            // Mouse leave event
            button.addEventListener('mouseleave', function() {
                this.style.background = originalGradient;
            });
        });




//  sticky navbar  
 window.addEventListener("scroll", function() {
    const nav = document.querySelector("nav");
    if (window.scrollY > 0) {
        nav.classList.add("sticky");
    } else {
        nav.classList.remove("sticky");
    }
});




// scroll to top 
const scrollBtn = document.getElementById("scrollToTopBtn");


window.onscroll = function() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};


scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
