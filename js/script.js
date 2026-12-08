/* FST-tech Group interactions — organised with small reusable classes. */
class Navigation {
  constructor() {
    this.toggle = document.querySelector('.menu-toggle');
    this.menu = document.querySelector('.nav-links');
    this.links = document.querySelectorAll('.nav-link, .nav-cta');
    this.sections = document.querySelectorAll('main section[id]');
    this.bindEvents();
  }
  bindEvents() {
    this.toggle?.addEventListener('click', () => this.toggleMenu());
    this.links.forEach(link => link.addEventListener('click', () => this.closeMenu()));
    window.addEventListener('scroll', () => this.updateActiveLink(), { passive: true });
  }
  toggleMenu() {
    const isOpen = this.menu.classList.toggle('open');
    this.toggle.setAttribute('aria-expanded', String(isOpen));
    this.toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  }
  closeMenu() {
    this.menu.classList.remove('open');
    this.toggle.setAttribute('aria-expanded', 'false');
    this.toggle.setAttribute('aria-label', 'Open navigation menu');
  }
  updateActiveLink() {
    let current = 'home';
    this.sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) current = section.id;
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }
}

class ContactForm {
  constructor(formSelector, feedbackSelector, recipient) {
    this.form = document.querySelector(formSelector);
    this.feedback = document.querySelector(feedbackSelector);
    this.recipient = recipient;
    this.form?.addEventListener('submit', event => this.handleSubmit(event));
  }
  handleSubmit(event) {
    event.preventDefault();
    if (!this.form.reportValidity()) return;
    const data = new FormData(this.form);
    const subject = encodeURIComponent(`Website enquiry: ${data.get('service')}`);
    const body = encodeURIComponent(
      `Hello FST-tech Group,\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\nProject details:\n${data.get('message')}\n\n`
    );
    this.feedback.textContent = 'Opening your email application…';
    window.location.href = `mailto:${this.recipient}?subject=${subject}&body=${body}`;
  }
}

class Site {
  constructor() {
    new Navigation();
    // Replace this placeholder with the company's confirmed business email before launch.
    new ContactForm('#contactForm', '#formFeedback', 'hello@fsttechgroup.com');
    const year = document.querySelector('#year');
    if (year) year.textContent = new Date().getFullYear();
  }
}

document.addEventListener('DOMContentLoaded', () => new Site());

document.addEventListener("DOMContentLoaded", function () {
    const backTop = document.querySelector(".back-top");

    if (backTop) {
        backTop.addEventListener("click", function (event) {
            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});
