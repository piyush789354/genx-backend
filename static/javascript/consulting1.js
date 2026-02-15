const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      // optional: unobserve after reveal
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 }); // 10% visible triggers

reveals.forEach(el => revealObserver.observe(el));
//hero section text
const el = document.getElementById("split-text");
const nodes = Array.from(el.childNodes);

el.innerHTML = "";
let delay = 0;

nodes.forEach(node => {

  // TEXT NODE → split into characters
  if (node.nodeType === Node.TEXT_NODE) {

    node.textContent.split("").forEach(char => {

      if (char === " ") {
        el.append(" ");
        return;
      }

      const span = document.createElement("span");
      span.classList.add("char");
      span.style.animationDelay = `${delay}s`;
      span.textContent = char;

      el.appendChild(span);
      delay += 0.035;
    });

  } 
  // ELEMENT NODE → keep intact (€113B)
  else if (node.nodeType === Node.ELEMENT_NODE) {

    const wrapper = document.createElement("span");
    wrapper.innerHTML = node.outerHTML;
    wrapper.classList.add("char");
    wrapper.style.animationDelay = `${delay}s`;

    el.appendChild(wrapper);
    delay += 0.15;
  }
});

// on scroll into view animation
const blurHeading = document.getElementById("blur-text-heading");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            blurHeading.style.opacity = 1;
            blurHeading.style.filter = "blur(0px)";
        }
    });
}, { threshold: 0.5 });

observer.observe(blurHeading);

//3ed section
const testimonialColumns = document.querySelectorAll('.testimonial-column');

testimonialColumns.forEach((column, index) => {
  let scrollY = 0;
  let speed = 1; // px per frame
  const maxScroll = column.scrollHeight / 2;

  function animate() {
    if (index % 2 === 0) {
      // Left column → downward
      scrollY += speed;
      if (scrollY >= maxScroll) scrollY = 0;
      column.style.transform = `translateY(-${scrollY}px)`;
    } else {
      // Right column → upward
      scrollY -= speed;
      if (scrollY <= -maxScroll) scrollY = maxScroll; // <-- fix here
      column.style.transform = `translateY(-${scrollY}px)`;
    }

    requestAnimationFrame(animate);
  }

  animate();

  // Pause scroll on hover
  column.addEventListener('mouseenter', () => { speed = 0; });
  column.addEventListener('mouseleave', () => { speed = 1; });
});

//section 6
// Function to reveal elements sequentially
function revealLinesSequentially() {
  const reveals = document.querySelectorAll('.reveal');

  reveals.forEach((el, index) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 150;

    if (elementTop < windowHeight - revealPoint && !el.classList.contains('active')) {
      // Add delay for each element sequentially
      setTimeout(() => {
        el.classList.add('active');
      }, index * 300); // 300ms per line, you can adjust this
    }
  });
}

// Trigger reveal effect on scroll and load
window.addEventListener('scroll', revealLinesSequentially);
window.addEventListener('load', revealLinesSequentially);


//section7
// Select all info cards
const cards = document.querySelectorAll('.info-card');

// Create IntersectionObserver
const cardsObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add active class to trigger CSS animation
      entry.target.classList.add('active');

      // Stop observing once animated
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.3 // Trigger when 30% of card is visible
});

// Observe each card
cards.forEach(card => cardsObserver.observe(card));


//service
const stackCards = document.querySelectorAll('#scroll-stack .stack-card');

function updateStackCards() {
  const scrollTop = window.pageYOffset;

  stackCards.forEach(card => {
    const cardTop = card.offsetTop;
    const distance = scrollTop - cardTop + window.innerHeight / 2;

    if(distance > 0){
      const scale = Math.max(0.92, 1 - distance / 1500);
      card.style.transform = `scale(${scale})`;
    } else {
      card.style.transform = "scale(1)";
    }
  });
}

window.addEventListener('scroll', updateStackCards);
window.addEventListener('resize', updateStackCards);
updateStackCards();


//7 step
const timelineContents = document.querySelectorAll('.timeline-content');

function revealTimeline() {
  const windowHeight = window.innerHeight;
  timelineContents.forEach(content => {
    const elementTop = content.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      content.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealTimeline);
window.addEventListener('load', revealTimeline);

//last 
const track = document.querySelector('.carousel-track');
const testimonialcards = Array.from(track.children);
const nextBtn = document.querySelector('.carousel-btn.next');
const prevBtn = document.querySelector('.carousel-btn.prev');

let cardWidth = cards[0].getBoundingClientRect().width + 30; // card width + margin
let currentIndex = 0;

// Button functions
nextBtn.addEventListener('click', () => {
  if (currentIndex < cards.length - 1) {
    currentIndex++;
    track.style.transform = `translateX(-${cardWidth * currentIndex}px)`;
  }
});

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    track.style.transform = `translateX(-${cardWidth * currentIndex}px)`;
  }
});

// Optional: Auto scroll every 5s
setInterval(() => {
  if (currentIndex < cards.length - 1) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  track.style.transform = `translateX(-${cardWidth * currentIndex}px)`;
}, 5000);

function revealWarningItems() {
  const items = document.querySelectorAll('.warning-item');

  items.forEach((el, index) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 150;

    if (elementTop < windowHeight - revealPoint && !el.classList.contains('active')) {
      setTimeout(() => {
        el.classList.add('active');
      }, index * 800); // stagger typewriter effect
    }
  });
}

window.addEventListener('scroll', revealWarningItems);
window.addEventListener('load', revealWarningItems);
