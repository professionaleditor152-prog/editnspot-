import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import TestimonialHallWidget from './components/TestimonialHallWidget';
import { ensureFontsLoaded } from './lib/fonts';
import widgetCss from './styles/widget.css?inline';

export class NeTestimonialsElement extends HTMLElement {
  private reactRoot: Root | null = null;
  private mountPoint: HTMLDivElement | null = null;

  static get observedAttributes(): string[] {
    return ['height', 'accent', 'autoplay-on-open'];
  }

  connectedCallback(): void {
    ensureFontsLoaded();

    if (!this.shadowRoot) {
      const shadow = this.attachShadow({ mode: 'open' });
      const styleEl = document.createElement('style');
      styleEl.textContent = widgetCss;
      shadow.appendChild(styleEl);

      this.mountPoint = document.createElement('div');
      this.mountPoint.style.width = '100%';
      this.mountPoint.style.height = '100%';
      shadow.appendChild(this.mountPoint);
    }

    this.applyHostSizing();
    this.renderWidget();
  }

  attributeChangedCallback(): void {
    this.applyHostSizing();
    this.renderWidget();
  }

  disconnectedCallback(): void {
    if (this.reactRoot) {
      this.reactRoot.unmount();
      this.reactRoot = null;
    }
  }

  private applyHostSizing(): void {
    const heightAttr = this.getAttribute('height');
    if (heightAttr) {
      this.style.height = /^\d+$/.test(heightAttr) ? `${heightAttr}px` : heightAttr;
    } else if (!this.style.height) {
      this.style.height = '100%';
    }
    if (!this.style.display) {
      this.style.display = 'block';
    }
    if (!this.style.width) {
      this.style.width = '100%';
    }
  }

  private renderWidget(): void {
    if (!this.mountPoint) return;
    if (!this.reactRoot) {
      this.reactRoot = createRoot(this.mountPoint);
    }
    const accent = this.getAttribute('accent') || '#B8893E';
    const autoplayAttr = this.getAttribute('autoplay-on-open');
    const autoplayOnOpen =
      autoplayAttr !== null && autoplayAttr !== 'false' && autoplayAttr !== '0';

    this.reactRoot.render(
      <React.StrictMode>
        <TestimonialHallWidget accent={accent} autoplayOnOpen={autoplayOnOpen} />
      </React.StrictMode>
    );
  }
}

export function registerNeTestimonials(): void {
  if (typeof window !== 'undefined' && typeof customElements !== 'undefined') {
    if (!customElements.get('ne-testimonials')) {
      customElements.define('ne-testimonials', NeTestimonialsElement);
    }
  }
}

registerNeTestimonials();
