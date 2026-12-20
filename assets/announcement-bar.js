import { Component } from '@theme/component';

/**
 * Announcement banner custom element that allows fading between content.
 * Based on the Slideshow component.
 *
 * @typedef {object} Refs
 * @property {HTMLElement} slideshowContainer
 * @property {HTMLElement[]} [slides]
 * @property {HTMLButtonElement} [previous]
 * @property {HTMLButtonElement} [next]
 *
 * @extends {Component<Refs>}
 */
export class AnnouncementBar extends Component {
  #current = 0;

  /**
   * The interval ID for automatic playback.
   * @type {number|undefined}
   */
  #interval = undefined;

  #motion = matchMedia('(prefers-reduced-motion: reduce)');
  #observer = new IntersectionObserver(([entry]) => {
    this.#visible = entry.isIntersecting;
    this.#sync();
  });
  #visible = false;
  #events = new AbortController();

  connectedCallback() {
    super.connectedCallback();
    this.#events = new AbortController();
    const options = { signal: this.#events.signal };
    for (const event of ['mouseenter', 'mouseleave', 'focusin']) {
      this.addEventListener(event, this.#sync, options);
    }
    this.addEventListener('focusout', () => queueMicrotask(this.#sync), options);
    document.addEventListener('visibilitychange', this.#sync, options);
    this.#motion.addEventListener('change', this.#sync, options);
    this.querySelector('[data-rotation]')?.addEventListener('click', () => {
      this.toggleAttribute('paused');
      this.#sync();
    }, options);
    this.#observer.observe(this);
    this.#sync();
  }

  disconnectedCallback() {
    clearInterval(this.#interval);
    this.#events.abort();
    this.#observer.disconnect();
    super.disconnectedCallback();
  }

  #sync = () => {
    clearInterval(this.#interval);
    const control = this.querySelector('[data-rotation]');
    const paused = this.hasAttribute('paused');
    if (control instanceof HTMLButtonElement) {
      control.hidden = this.#motion.matches;
      control.textContent = paused ? '▶' : 'Ⅱ';
      control.setAttribute('aria-label', paused ? 'Play announcements' : 'Pause announcements');
    }
    const stopped = paused || !this.#visible || this.#motion.matches || document.hidden || this.matches(':hover, :focus-within');
    this.setAttribute('aria-live', stopped ? 'polite' : 'off');
    if (!stopped && this.autoplayInterval) {
      this.#interval = window.setInterval(() => this.next(), this.autoplayInterval);
    }
  };

  next() {
    this.current += 1;
  }

  previous() {
    this.current -= 1;
  }

  get autoplayInterval() {
    const interval = this.getAttribute('autoplay');
    const value = parseInt(`${interval}`, 10);

    if (Number.isNaN(value)) return undefined;

    return value * 1000;
  }

  get current() {
    return this.#current;
  }

  set current(current) {
    this.#current = current;

    let relativeIndex = current % (this.refs.slides ?? []).length;
    if (relativeIndex < 0) {
      relativeIndex += (this.refs.slides ?? []).length;
    }

    this.refs.slides?.forEach((slide, index) => {
      slide.setAttribute('aria-hidden', `${index !== relativeIndex}`);
    });
  }

}

if (!customElements.get('announcement-bar-component')) {
  customElements.define('announcement-bar-component', AnnouncementBar);
}
