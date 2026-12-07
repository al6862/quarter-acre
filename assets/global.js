/**
 * A custom element that manages the main menu drawer.
 */
class HeaderDrawer extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.mobileMenu = this.querySelector('.header__mobile-menu');
    this.mobileMenuContainer = this.querySelector('.header__mobile-menu-container');
    this.openButton = this.querySelector('.open-menu-button');
    this.closeButton = this.querySelector('.close-menu-button')
    this.bindedHandleKeyUp = this.handleKeyUp.bind(this);
    this.bindedHandleClick = this.handleClick.bind(this);
    this.bindedHandleScroll = this.handleScroll.bind(this);

    this.addEventListener('keyup', this.bindedHandleKeyUp);
    this.mobileMenuContainer.addEventListener('click', this.bindedHandleClick);
    window.addEventListener('scroll', this.bindedHandleScroll);
  }

  disconnectedCallback() {
    this.removeEventListener('keyup', this.bindedHandleKeyUp);
    this.mobileMenuContainer.removeEventListener('click', this.bindedHandleClick);
    window.removeEventListener('scroll', this.bindedHandleScroll);
  }

  handleScroll() {
    if(window.scrollY == 0){
      this.classList.remove('scrolled');
    } else {
      this.classList.add('scrolled');
    }
  }

  /**
   * Close the main menu drawer when the Escape key is pressed
   */
  handleKeyUp = (event) => {
    if (event.key !== 'Escape') return;

    this.close();
  };

  /**
   * Open menu when menu button clicked
   */
  handleClick = (event) => {
    if (!event.target.closest('.header__mobile-menu') || event.target.closest('.close-menu-button')) {
      this.mobileMenu.classList.contains('open')? this.close() : this.open();
    }
  }

  /**
   * Open the closest drawer or the main menu drawer
   */
  open() {
    this.openButton.setAttribute('aria-expanded', 'true');
    this.closeButton.setAttribute('aria-expanded', 'true');
    this.mobileMenu.classList.add('open');
  }

  /**
   * Close the closest menu or submenu that is open
   */
  close() {
    this.openButton.setAttribute('aria-expanded', 'false');
    this.closeButton.setAttribute('aria-expanded', 'false');
    this.mobileMenu.classList.remove('open');
  }
}

customElements.define('header-drawer', HeaderDrawer);

class HeaderElement extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    window.addEventListener('scroll', (event) => {
      if (window.scrollY == 0) {
        this.classList.remove('scrolled-past-top');
      } else {
        this.classList.add('scrolled-past-top');
      }
    })
  }
}

customElements.define('header-element', HeaderElement);

class DesktopReviewSlideshow extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.activeIndex = 0;
    this.lastIndex = this.dataset.lastIndex;
    this.bindedHandlePrevClick = this.handlePrevClick.bind(this);
    this.bindedHandleNextClick = this.handleNextClick.bind(this);

    this.querySelector('.pagination .prev-arrow').addEventListener('click', this.bindedHandlePrevClick);
    this.querySelector('.pagination .next-arrow').addEventListener('click', this.bindedHandleNextClick);
  }

  disconnectedCallback() {
    this.querySelector('.pagination .prev-arrow').removeEventListener('click', this.bindedHandlePrevClick);
    this.querySelector('.pagination .next-arrow').removeEventListener('click', this.bindedHandleNextClick);
  }

  handlePrevClick(event) {
    if (this.activeIndex > 0) {
      this.querySelector(`.review__name[data-index="${this.activeIndex}"]`).classList.remove('active');
      this.querySelector(`.review__name[data-index="${this.activeIndex - 1}"]`).classList.add('active');
      this.querySelector(`.review__quote[data-index="${this.activeIndex}"]`).classList.remove('active');
      this.querySelector(`.review__quote[data-index="${this.activeIndex - 1}"]`).classList.add('active');
      this.querySelector(`.review__image[data-index="${this.activeIndex}"]`).classList.remove('active');
      this.querySelector(`.review__image[data-index="${this.activeIndex - 1}"]`).classList.add('active');

      this.activeIndex = this.activeIndex - 1 ;
      this.querySelector('.pagination .active-review').textContent = this.activeIndex + 1;
      event.currentTarget.removeAttribute('disabled');
    } else {
      event.currentTarget.setAttribute('disabled', 'disabled');
    }
  }

  handleNextClick(event) {
    if (this.activeIndex < this.lastIndex) {
      this.querySelector(`.review__name[data-index="${this.activeIndex}"]`).classList.remove('active');
      this.querySelector(`.review__name[data-index="${this.activeIndex + 1}"]`).classList.add('active');
      this.querySelector(`.review__quote[data-index="${this.activeIndex}"]`).classList.remove('active');
      this.querySelector(`.review__quote[data-index="${this.activeIndex + 1}"]`).classList.add('active');
      this.querySelector(`.review__image[data-index="${this.activeIndex}"]`).classList.remove('active');
      this.querySelector(`.review__image[data-index="${this.activeIndex + 1}"]`).classList.add('active');

      this.activeIndex = this.activeIndex + 1 ;
      this.querySelector('.pagination .active-review').textContent = this.activeIndex + 1;
      event.currentTarget.removeAttribute('disabled');
    } else {
      event.currentTarget.setAttribute('disabled', 'disabled');
    }
  }
}

customElements.define('desktop-review-slideshow', DesktopReviewSlideshow);

class MobileReviewSlideshow extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.bindedHandleSlideClick = this.handleSlideClick.bind(this);

    this.querySelectorAll('.mobile-review-slides .review').forEach((ele) => ele.addEventListener('click', this.bindedHandleSlideClick));
  }

  disconnectedCallback() {
    this.querySelectorAll('.mobile-review-slides .review').forEach((ele) => ele.removeEventListener('click', this.bindedHandleSlideClick));
  }

  handleSlideClick(event) {
    this.querySelector('.mobile-big-review .review.active').classList.remove('active');
    this.querySelector(`.mobile-big-review .review[data-index="${event.currentTarget.dataset.index}"]`).classList.add('active');
  }
}

customElements.define('mobile-review-slideshow', MobileReviewSlideshow);

class DrawersElement extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.drawerHeadings = this.querySelectorAll('.drawers-element__desktop .drawers-element__heading');
    this.drawerBlocks = this.querySelectorAll('.drawers-element__desktop .drawers-element__block');
    this.marker = this.querySelector('.drawers-element__desktop .marker');
    this.detailSummaries = this.querySelectorAll('.drawers-element__mobile summary');

    this.bindedHandleDesktopClick = this.handleDesktopClick.bind(this);
    this.bindedHandleMobileClick = this.handleMobileClick.bind(this);
    this.bindedHandleObserve = this.handleObserve.bind(this);

    const options = {
      rootMargin: "-54px 0px 0px 0px",
    };
    this.observer = new IntersectionObserver(this.bindedHandleObserve, options);
    this.drawerBlocks.forEach((ele) => this.observer.observe(ele));

    this.drawerHeadings.forEach((ele) => ele.addEventListener('click', this.bindedHandleDesktopClick));
    this.detailSummaries.forEach((ele) => ele.addEventListener('click', this.bindedHandleMobileClick));
  }

  disconnectedCallback() {
    this.observer.disconnect();
    this.drawerHeadings.forEach((ele) => ele.removeEventListener('click', this.bindedHandleDesktopClick));
    this.detailSummaries.forEach((ele) => ele.removeEventListener('click', this.bindedHandleMobileClick));
  }

  handleObserve(entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currIndex = entry.target.dataset.index;

        this.marker.style.top = `calc(1.375rem + (2.75rem + 1px) * ${currIndex} - 0.5 * 0.5625rem)`;

        this.drawerHeadings.forEach((ele) => {
          if (ele.dataset.index == currIndex) {
            ele.classList.add('active');
          } else {
            ele.classList.remove('active');
          }
        })
      }
    });
  }

  handleDesktopClick(event) {
    const currIndex = event.currentTarget.dataset.index;

    this.marker.style.top = `calc(1.375rem + (2.75rem + 1px) * ${currIndex} - 0.5 * 0.5625rem)`;

    this.drawerHeadings.forEach((ele) => {
      if (ele.dataset.index == currIndex) {
        ele.classList.add('active');
      } else {
        ele.classList.remove('active');
      }
    })

    this.drawerBlocks.forEach((ele) => {
      if (ele.dataset.index == currIndex) {
        ele.scrollIntoView({block: 'start', behavior: 'smooth'})
      }
    })
  }

  handleMobileClick(event) {
    event.preventDefault();
    const details = event.currentTarget.closest('details');
    if (details.hasAttribute('open')) {
      details.classList.remove('open');
      details.querySelector('.drawers-element__container').addEventListener('transitionend', () => {
        details.removeAttribute('open');
      }, {once: true});
    } else {
      details.setAttribute('open', '');
      setTimeout(() => details.classList.add('open'));
    }
  }
}

customElements.define('drawers-element', DrawersElement);

class FAQElement extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.drawerHeadings = this.querySelectorAll('.faq__nav > a');
    this.drawerBlocks = this.querySelectorAll('.faq-question__heading');
    this.marker = this.querySelector('.faq__nav .marker');
    this.detailSummaries = this.querySelectorAll('.faq__questions summary');

    this.bindedHandleHeadingClick = this.handleHeadingClick.bind(this);
    this.bindedHandleSummaryClick = this.handleSummaryClick.bind(this);
    this.bindedHandleObserve = this.handleObserve.bind(this);

    const options = {
      rootMargin: "-54px 0px 0px 0px",
    };
    this.observer = new IntersectionObserver(this.bindedHandleObserve, options);
    this.drawerBlocks.forEach((ele) => this.observer.observe(ele));

    this.drawerHeadings.forEach((ele) => ele.addEventListener('click', this.bindedHandleHeadingClick));
    this.detailSummaries.forEach((ele) => ele.addEventListener('click', this.bindedHandleSummaryClick));
  }

  disconnectedCallback() {
    this.observer.disconnect();
    this.drawerHeadings.forEach((ele) => ele.removeEventListener('click', this.bindedHandleHeadingClick));
    this.detailSummaries.forEach((ele) => ele.removeEventListener('click', this.bindedHandleSummaryClick));
  }

  handleObserve(entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currIndex = entry.target.dataset.index;

        this.marker.style.top = `calc(1.375rem + (2.75rem + 1px) * ${currIndex} - 0.5 * 0.5625rem)`;

        this.drawerHeadings.forEach((ele) => {
          if (ele.dataset.index == currIndex) {
            ele.classList.add('active');
          } else {
            ele.classList.remove('active');
          }
        })
      }
    });
  }

  handleHeadingClick(event) {
    const currIndex = event.currentTarget.dataset.index;

    this.marker.style.top = `calc(1.375rem + (2.75rem + 1px) * ${currIndex} - 0.5 * 0.5625rem)`;

    this.drawerHeadings.forEach((ele) => {
      if (ele.dataset.index == currIndex) {
        ele.classList.add('active');
      } else {
        ele.classList.remove('active');
      }
    })
  }

  handleSummaryClick(event) {
    event.preventDefault();
    const details = event.currentTarget.closest('details');
    if (details.hasAttribute('open')) {
      details.classList.remove('open');
      details.querySelector('.faq-question__content-container').addEventListener('transitionend', () => {
        details.removeAttribute('open');
      }, {once: true});
    } else {
      details.setAttribute('open', '');
      setTimeout(() => details.classList.add('open'));
    }
  }
}

customElements.define('faq-element', FAQElement);

class IncludeRunModal extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.openButton = this.querySelector('button[aria-label="open"]');
    this.closeButton = this.querySelector('button[aria-label="close"]');
    this.dialog = this.querySelector('dialog');
    this.handleClick = this.handleClick.bind(this);


    this.addEventListener('click', this.handleClick);
  }

  disconnectedCallback() {

  }

  handleClick(event) {
    event.preventDefault();
    if (!event.target.closest('.include-run-modal__dialog') || event.target.closest('.include-run-modal__close-button')) {
      if (this.dialog.hasAttribute('open')) {
        this.dialog.classList.remove('open');
        this.addEventListener('transitionend', () => {
          this.dialog.removeAttribute('open');
        }, {once: true});
      } else {
        this.dialog.setAttribute('open', 'open');
        setTimeout(() => {this.dialog.classList.add('open')});
      }
    }
  }
}

customElements.define('include-run-modal', IncludeRunModal);

class ImageGrid extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.blocks = Array.from(this.querySelectorAll('.image-grid__block'));
    this.thumbnails = Array.from(this.querySelectorAll('.image-grid__thumbnails > *'));
    this.handleClick = this.handleClick.bind(this);

    this.thumbnails.forEach(ele => ele.addEventListener('click', this.handleClick));
  }

  disconnectedCallback() {
    this.thumbnails.forEach(ele => ele.removeEventListener('click', this.handleClick));
  }

  handleClick(event) {
    const newIndex = this.thumbnails.indexOf(event.currentTarget);
    this.thumbnails.forEach(ele => ele.classList.remove('active'));
    event.currentTarget.classList.add('active');

    this.blocks.forEach(ele => ele.classList.remove('active'));
    this.blocks[newIndex].classList.add('active');
  }
}

customElements.define('image-grid', ImageGrid);

class AnnouncementBar extends HTMLElement {
  connectedCallback() {
    this.messages = Array.from(this.querySelectorAll('.announcement-bar__message'));
    if (this.messages.length < 2) return;

    this.index = 0;
    this.pauseButton = this.querySelector('[data-action="pause"]');
    this.paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.handleClick = this.handleClick.bind(this);
    this.addEventListener('click', this.handleClick);
    this.updatePauseState();
  }

  disconnectedCallback() {
    this.removeEventListener('click', this.handleClick);
    this.stop();
  }

  handleClick(event) {
    const button = event.target.closest('[data-action]');
    if (!button) return;

    const action = button.dataset.action;
    if (action === 'prev') this.show(this.index - 1);
    if (action === 'next') this.show(this.index + 1);
    if (action === 'pause') {
      this.paused = !this.paused;
      this.updatePauseState();
    }
  }

  show(index) {
    this.messages[this.index].classList.remove('active');
    this.index = (index + this.messages.length) % this.messages.length;
    this.messages[this.index].classList.add('active');
    if (!this.paused) this.start();
  }

  start() {
    this.stop();
    this.timer = setInterval(() => this.show(this.index + 1), 5000);
  }

  stop() {
    clearInterval(this.timer);
  }

  updatePauseState() {
    this.classList.toggle('is-paused', this.paused);
    this.pauseButton.setAttribute('aria-label', this.paused ? 'Play announcements' : 'Pause announcements');
    this.paused ? this.stop() : this.start();
  }
}

customElements.define('announcement-bar', AnnouncementBar);

class SplitSlider extends HTMLElement {
  constructor() {
    super();
    this.index = 0;
    this.addEventListener('click', (event) => {
      const button = event.target.closest('[data-action]');
      if (!button) return;
      this.show(this.index + (button.dataset.action === 'next' ? 1 : -1));
    });
  }

  show(index) {
    const slides = this.querySelectorAll('.split-slider__slide');
    slides[this.index].classList.remove('active');
    this.index = (index + slides.length) % slides.length;
    slides[this.index].classList.add('active');
  }
}

customElements.define('split-slider', SplitSlider);

class VideoPlayer extends HTMLElement {
  constructor() {
    super();
    this.addEventListener('click', () => {
      const video = this.querySelector('video');
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
      this.classList.toggle('is-playing', !video.paused);
    });
    this.addEventListener('ended', () => this.classList.remove('is-playing'), true);
  }
}

customElements.define('video-player', VideoPlayer);



class ProductGallery extends HTMLElement {
  constructor() {
    super();
    this.addEventListener('click', (event) => {
      const thumbnail = event.target.closest('[data-thumbnail-index]');
      const arrow = event.target.closest('[data-action]');
      const slides = this.querySelectorAll('.product__slide');
      const current = Array.from(slides).findIndex((slide) => slide.classList.contains('active'));
      if (thumbnail) {
        this.show(Number(thumbnail.dataset.thumbnailIndex));
      } else if (arrow) {
        const direction = arrow.dataset.action === 'next' ? 1 : -1;
        this.show((current + direction + slides.length) % slides.length);
      }
    });
  }

  show(index) {
    this.querySelectorAll('.product__slide').forEach((slide, i) => slide.classList.toggle('active', i === index));
    this.querySelectorAll('.product__thumbnail').forEach((thumbnail, i) => thumbnail.classList.toggle('active', i === index));
  }
}

customElements.define('product-gallery', ProductGallery);

class HotspotFeatures extends HTMLElement {
  constructor() {
    super();
    this.addEventListener('click', (event) => {
      const viewButton = event.target.closest('[data-view-button]');
      if (viewButton) {
        this.dataset.view = viewButton.dataset.viewButton;
        return;
      }
      const button = event.target.closest('[data-feature]');
      if (!button) return;
      this.querySelectorAll('[data-feature]').forEach((element) => {
        element.classList.toggle('active', element.dataset.feature === button.dataset.feature);
      });
    });
  }
}

customElements.define('hotspot-features', HotspotFeatures);

class TabbedImages extends HTMLElement {
  constructor() {
    super();
    this.addEventListener('click', (event) => {
      const tab = event.target.closest('button[data-tab]');
      if (!tab) return;
      this.querySelectorAll('[data-tab]').forEach((element) => {
        element.classList.toggle('active', element.dataset.tab === tab.dataset.tab);
      });
    });
  }
}

customElements.define('tabbed-images', TabbedImages);

class ScrollRow extends HTMLElement {
  constructor() {
    super();
    this.addEventListener('click', (event) => {
      const button = event.target.closest('[data-action]');
      if (!button) return;
      const track = this.querySelector('[data-track]');
      const item = Array.from(track.children).find((child) => child.offsetWidth > 0);
      const direction = button.dataset.action === 'next' ? 1 : -1;
      track.scrollBy({ left: direction * item.offsetWidth, behavior: 'smooth' });
    });

    const track = this.querySelector('[data-track]');
    const nextButton = this.querySelector('[data-action="next"]');
    const updateNextButton = () => {
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      nextButton?.classList.toggle('disabled', atEnd);
    };
    track.addEventListener('scroll', updateNextButton);
    updateNextButton();
  }
}

customElements.define('scroll-row', ScrollRow);

class SetupOptions extends HTMLElement {
  constructor() {
    super();
    this.addEventListener('click', (event) => {
      const button = event.target.closest('[data-option-value]');
      if (!button) return;
      const optionValue = CSS.escape(button.dataset.optionValue);
      const input = document.querySelector(`.product__option-fieldset input[value="${optionValue}"]`);
      if (input) input.click();
    });
    this.handleOptionChange = (event) => {
      if (event.target.matches('.product__option-fieldset input')) this.select(event.target.value);
    };
  }

  connectedCallback() {
    document.addEventListener('change', this.handleOptionChange);
  }

  disconnectedCallback() {
    document.removeEventListener('change', this.handleOptionChange);
  }

  select(optionValue) {
    this.querySelectorAll('.setup-compare__tile').forEach((tile) => {
      const button = tile.querySelector('[data-option-value]');
      tile.classList.toggle('selected', button?.dataset.optionValue === optionValue);
    });
  }
}

customElements.define('setup-options', SetupOptions);

class StickyCta extends HTMLElement {
  connectedCallback() {
    const mainButton = document.querySelector('.product__cta');
    if (!mainButton) return;
    this.observer = new IntersectionObserver(([entry]) => {
      const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      this.classList.toggle('visible', scrolledPast);
    });
    this.observer.observe(mainButton);
  }

  disconnectedCallback() {
    this.observer?.disconnect();
  }
}

customElements.define('sticky-cta', StickyCta);

class AccordionGroup extends HTMLElement {
  constructor() {
    super();
    this.addEventListener('click', (event) => {
      const summary = event.target.closest('summary');
      if (!summary) return;
      event.preventDefault();
      const details = summary.parentElement;
      if (details.open) {
        details.classList.remove('expanded');
        summary.nextElementSibling.addEventListener('transitionend', () => {
          details.open = false;
        }, { once: true });
      } else {
        details.open = true;
        requestAnimationFrame(() => details.classList.add('expanded'));
      }
    });
  }
}

customElements.define('accordion-group', AccordionGroup);
