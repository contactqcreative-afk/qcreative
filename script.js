const coins = document.querySelectorAll(".coin");
const heroCopy = document.querySelector(".hero-copy");
const about = document.querySelector("#about");

const aboutTools = document.querySelector(".about-tools");

const base = [
  { x: -335, y: -178, r: -15 },
  { x: -86, y: -248, r: 8 },
  { x: 205, y: -220, r: 16 },
  { x: 340, y: -42, r: -13 },
  { x: 275, y: 160, r: 17 },
  { x: 18, y: 235, r: -8 },
  { x: -252, y: 170, r: 12 },
  { x: -370, y: -8, r: -16 }
];

let mx = 0;
let my = 0;
let sx = 0;
let sy = 0;

document.addEventListener("mousemove", (event) => {
  mx = (event.clientX / window.innerWidth - 0.5) * 2;
  my = (event.clientY / window.innerHeight - 0.5) * 2;
});

/* NO 360 SPIN anymore */

function animate() {
  sx += (mx - sx) * 0.055;
  sy += (my - sy) * 0.055;

  /*
    scroll goes from 0 to 1 while leaving hero.
    This creates Matveyan-like transition:
    - text blurs and fades
    - coins grow BIG
    - coins move far outside screen
    - second section becomes clear
  */
  const scroll = Math.min(window.scrollY / (window.innerHeight * 0.9), 1);

  coins.forEach((coin, i) => {
    const b = base[i];
    const speed = Number(coin.dataset.speed || 18);
    const awayX = Number(coin.dataset.awayX || 0);
    const awayY = Number(coin.dataset.awayY || 0);

    const float = Math.sin(Date.now() * 0.001 + i) * 10;

    const grow = 1 + scroll * 2.8; // BIG growth while scrolling
    const x = b.x + sx * speed + awayX * scroll;
    const y = b.y + sy * speed + float + awayY * scroll;
    const r = b.r + sx * 5 + scroll * 18;

    coin.style.transform =
      `translate(${x}px, ${y}px) rotate(${r}deg) rotateX(${62 + sy * 6}deg) scale(${grow})`;

    coin.style.opacity = String(1 - scroll * 0.18);
    coin.style.filter = `blur(${scroll * 2.5}px) brightness(${1 - scroll * 0.15})`;
  });

  if (heroCopy) {
    heroCopy.style.opacity = Math.max(1 - scroll * 1.15, 0);
    heroCopy.style.transform = `translateY(${scroll * 160}px) scale(${1 - scroll * 0.08})`;
    heroCopy.style.filter = `blur(${scroll * 14}px)`;
  }

  if (about) {
    const aboutProgress = Math.min(Math.max((window.scrollY - window.innerHeight * 0.35) / (window.innerHeight * 0.45), 0), 1);
    about.style.opacity = aboutProgress;
    about.style.transform = `translateY(${70 - aboutProgress * 70}px)`;
    about.style.filter = `blur(${14 - aboutProgress * 14}px)`;
  }

  if (aboutTools) {
    const time = Date.now() * 0.001;

    const x = sx * 18 + Math.sin(time * 1.2) * 10;
    const y = sy * 18 + Math.cos(time * 1.1) * 12;
    const r = sx * 4 + Math.sin(time * 0.8) * 2;

    aboutTools.style.transform =
      `translate(${x}px, ${y}px) rotate(${r}deg)`;
  }

  requestAnimationFrame(animate);
}

animate();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && entry.target.id !== "about") {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

















const revealSections = document.querySelectorAll(".reveal");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

revealSections.forEach((section) => {
  sectionObserver.observe(section);
});



const texts = document.querySelectorAll(".about h2, .about p, .work h2, .work p, .contact h2, .contact p");

texts.forEach((text) => {
  const words = text.textContent.trim().split(/\s+/);
  text.innerHTML = words.map(word => `<span class="word">${word}</span>`).join(" ");
});

const wordObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const words = entry.target.querySelectorAll(".word");

      words.forEach((word, index) => {
        setTimeout(() => {
          word.classList.add("show-word");
        }, index * 70);
      });
    }
  });
}, { threshold: 0.35 });

texts.forEach((text) => wordObserver.observe(text));





const serviceItems = document.querySelectorAll(".reveal-service");

const serviceObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show-service");
    }
  });
}, { threshold: 0.25 });

serviceItems.forEach((item) => {
  serviceObserver.observe(item);
});



const revealCards = document.querySelectorAll(".service-card, .portfolio-card");

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const cards = [...entry.target.parentElement.children];

      cards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add("show-card");
        }, index * 450);
      });
    }
  });
}, { threshold: 0.25 });

revealCards.forEach((card) => {
  card.classList.add("reveal-card");
  cardObserver.observe(card);
});


const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});



const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const formData = new FormData(contactForm);

    submitButton.disabled = true;
    submitButton.textContent = "SENDING...";
    formStatus.textContent = "";

    try {
      const response = await fetch(contactForm.action, {
        method: contactForm.method,
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        formStatus.textContent =
          "Thank you! Your message has been sent successfully.";
        formStatus.classList.remove("error");
        formStatus.classList.add("success");

        contactForm.reset();
      } else {
        throw new Error("Form submission failed.");
      }
    } catch (error) {
      formStatus.textContent =
        "Something went wrong. Please try again.";
      formStatus.classList.remove("success");
      formStatus.classList.add("error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "SEND MESSAGE";
    }
  });
}