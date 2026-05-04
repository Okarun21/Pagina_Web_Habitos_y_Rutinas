'use strict';

function initializeNavigation() {
  const navLinks = document.querySelectorAll('nav a');
  
  navLinks.forEach(link => {
    link.addEventListener('click', handleNavClick);
  });
}

function handleNavClick(event) {
  event.preventDefault();
  
  const targetId = this.getAttribute('href');
  const targetElement = document.querySelector(targetId);
  
  if (targetElement) {
    smoothScrollTo(targetElement);
  }
}

function smoothScrollTo(element) {
  element.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

function initializeScrollEffects() {
  window.addEventListener('scroll', handleScroll);
}

function handleScroll() {
  const nav = document.querySelector('nav');
  
  if (window.scrollY > 50) {
    nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3), 0 0 20px rgba(0, 255, 255, 0.15)';
  } else {
    nav.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.1)';
  }
}

function initializeApp() {
  initializeNavigation();
  initializeScrollEffects();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}
