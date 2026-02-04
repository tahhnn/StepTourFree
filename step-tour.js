class StepTour {
  constructor(options = {}) {
    this.steps = options.steps || [];
    this.currentStep = 0;
    this.onComplete = options.onComplete || (() => { });
    this.onSkip = options.onSkip || (() => { });
    this.onNext = options.onNext || (() => { });
    this.onPrev = options.onPrev || (() => { });

    this.overlay = null;
    this.tooltip = null;
    this.highlightBox = null;

    this.config = {
      overlayColor: options.overlayColor || 'rgba(0, 0, 0, 1)',
      highlightColor: options.highlightColor || '#fff',
      highlightPadding: options.highlightPadding || 10,
      tooltipOffset: options.tooltipOffset || 10,
      showSkipButton: options.showSkipButton !== false,
      showProgress: options.showProgress !== false,
      scrollBehavior: options.scrollBehavior || 'smooth',
      animation: options.animation !== false
    };
  }

  start() {
    if (this.steps.length === 0) {
      console.warn('No steps defined for the tour');
      return;
    }

    this.currentStep = 0;
    this.createOverlay();
    this.showStep(this.currentStep);
  }

  createOverlay() {
    this.overlay = document.createElement('div');
    this.overlay.className = 'step-tour-overlay';
    this.overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 9998;
      transition: opacity 0.3s ease;
      opacity: 0;
    `;

    this.highlightBox = document.createElement('div');
    this.highlightBox.className = 'step-tour-highlight';
    this.highlightBox.style.cssText = `
      position: fixed;
      border: 2px solid #fff;
      border-radius: 8px;
      box-shadow: 0 0 0 9999px ${this.config.overlayColor};
      z-index: 9999;
      transition: all 0.3s ease;
      pointer-events: none;
    `;

    this.tooltip = document.createElement('div');
    this.tooltip.className = 'step-tour-tooltip';
    this.tooltip.style.cssText = `
      position: fixed;
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      z-index: 10000;
      max-width: 400px;
      opacity: 0;
      transform: scale(0.9);
      transition: all 0.3s ease;
    `;

    document.body.appendChild(this.overlay);
    document.body.appendChild(this.highlightBox);
    document.body.appendChild(this.tooltip);

    setTimeout(() => {
      this.overlay.style.opacity = '1';
    }, 10);
  }


  showStep(stepIndex) {
    if (stepIndex < 0 || stepIndex >= this.steps.length) return;

    const step = this.steps[stepIndex];
    const element = document.querySelector(step.element);

    if (!element) {
      console.warn(`Element ${step.element} not found`);
      return;
    }

    element.scrollIntoView({
      behavior: this.config.scrollBehavior,
      block: 'center'
    });

    setTimeout(() => {
      this.highlightElement(element);
      this.showTooltip(element, step);
    }, 300);
  }

  highlightElement(element) {
    const rect = element.getBoundingClientRect();
    const padding = this.config.highlightPadding;

    this.highlightBox.style.top = `${rect.top - padding}px`;
    this.highlightBox.style.left = `${rect.left - padding}px`;
    this.highlightBox.style.width = `${rect.width + padding * 2}px`;
    this.highlightBox.style.height = `${rect.height + padding * 2}px`;
  }

  showTooltip(element, step) {
    const rect = element.getBoundingClientRect();
    const position = step.position || 'bottom';

    this.tooltip.innerHTML = `
      <div class="step-tour-content">
        ${this.config.showProgress ? `
          <div style="
            font-size: 12px;
            color: #666;
            margin-bottom: 10px;
            font-weight: 500;
          ">
            Bước ${this.currentStep + 1} / ${this.steps.length}
          </div>
        ` : ''}
        
        ${step.title ? `
          <h3 style="
            margin: 0 0 10px 0;
            font-size: 18px;
            color: #333;
          ">${step.title}</h3>
        ` : ''}
        
        <p style="
          margin: 0 0 20px 0;
          color: #666;
          line-height: 1.5;
        ">${step.content}</p>
        
        <div style="
          display: flex;
          gap: 10px;
          justify-content: flex-end;
        ">
          ${this.config.showSkipButton ? `
            <button class="step-tour-skip" style="
              padding: 8px 16px;
              background: transparent;
              border: 1px solid #ddd;
              border-radius: 6px;
              cursor: pointer;
              font-size: 14px;
              color: #666;
            ">Bỏ qua</button>
          ` : ''}
          
          ${this.currentStep > 0 ? `
            <button class="step-tour-prev" style="
              padding: 8px 16px;
              background: #f0f0f0;
              border: none;
              border-radius: 6px;
              cursor: pointer;
              font-size: 14px;
              color: #333;
            ">Quay lại</button>
          ` : ''}
          
          <button class="step-tour-next" style="
            padding: 8px 16px;
            background: #007bff;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
            color: white;
            font-weight: 500;
          ">${this.currentStep === this.steps.length - 1 ? 'Hoàn thành' : 'Tiếp theo'}</button>
        </div>
      </div>
    `;

    this.positionTooltip(rect, position);

    this.attachTooltipEvents();

    setTimeout(() => {
      this.tooltip.style.opacity = '1';
      this.tooltip.style.transform = 'scale(1)';
    }, 10);
  }


  positionTooltip(rect, position) {
    const offset = this.config.tooltipOffset;
    const tooltipRect = this.tooltip.getBoundingClientRect();

    let top, left;

    switch (position) {
      case 'top':
        top = rect.top - tooltipRect.height - offset;
        left = rect.left + (rect.width - tooltipRect.width) / 2;
        break;
      case 'bottom':
        top = rect.bottom + offset;
        left = rect.left + (rect.width - tooltipRect.width) / 2;
        break;
      case 'left':
        top = rect.top + (rect.height - tooltipRect.height) / 2;
        left = rect.left - tooltipRect.width - offset;
        break;
      case 'right':
        top = rect.top + (rect.height - tooltipRect.height) / 2;
        left = rect.right + offset;
        break;
      default:
        top = rect.bottom + offset;
        left = rect.left + (rect.width - tooltipRect.width) / 2;
    }

    const maxLeft = window.innerWidth - tooltipRect.width - 10;
    const maxTop = window.innerHeight - tooltipRect.height - 10;

    left = Math.max(10, Math.min(left, maxLeft));
    top = Math.max(10, Math.min(top, maxTop));

    this.tooltip.style.top = `${top}px`;
    this.tooltip.style.left = `${left}px`;
  }


  attachTooltipEvents() {
    const nextBtn = this.tooltip.querySelector('.step-tour-next');
    const prevBtn = this.tooltip.querySelector('.step-tour-prev');
    const skipBtn = this.tooltip.querySelector('.step-tour-skip');

    if (nextBtn) {
      nextBtn.onclick = () => this.next();
    }

    if (prevBtn) {
      prevBtn.onclick = () => this.prev();
    }

    if (skipBtn) {
      skipBtn.onclick = () => this.skip();
    }
  }

  next() {
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep++;
      this.onNext(this.currentStep);
      this.tooltip.style.opacity = '0';
      this.tooltip.style.transform = 'scale(0.9)';
      setTimeout(() => this.showStep(this.currentStep), 300);
    } else {
      this.complete();
    }
  }


  prev() {
    if (this.currentStep > 0) {
      this.currentStep--;
      this.onPrev(this.currentStep);
      this.tooltip.style.opacity = '0';
      this.tooltip.style.transform = 'scale(0.9)';
      setTimeout(() => this.showStep(this.currentStep), 300);
    }
  }


  skip() {
    this.onSkip();
    this.end();
  }


  complete() {
    this.onComplete();
    this.end();
  }

  end() {
    this.overlay.style.opacity = '0';
    this.tooltip.style.opacity = '0';
    this.tooltip.style.transform = 'scale(0.9)';
    this.highlightBox.style.opacity = '0';

    setTimeout(() => {
      if (this.overlay) this.overlay.remove();
      if (this.tooltip) this.tooltip.remove();
      if (this.highlightBox) this.highlightBox.remove();

      this.overlay = null;
      this.tooltip = null;
      this.highlightBox = null;
    }, 300);
  }

  addSteps(steps) {
    this.steps = [...this.steps, ...steps];
  }

  reset() {
    this.currentStep = 0;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = StepTour;
}
