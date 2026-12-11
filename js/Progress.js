export class Progress {
    constructor(container, options = {}) {
        if (!container) {
            throw new Error('Progress: container element is required')
        }

        this.container = container;
        this.state = {
            value: 0,
            animated: false,
            hidden: false,
        };

        this.radius = 54;
        this.circumference = 2 * Math.PI * this.radius;

        this._render();

        if (options.value !== undefined) this.setValue(options.value);
        if (options.animated !== undefined) this.setAnimated(options.animated);
        if (options.hidden !== undefined) this.setHidden(options.hidden);
    }

    _render() {
        this.root = document.createElement('div')
        this.root.className = 'progress';

    this.root.innerHTML =
    `
    <div class="progress__wrapper">
        <svg class="progress__svg" viewBox="0 0 120 120" width="120" height="120">
            <circle
                class="progress__track"
                cx="60"
                cy="60"
                r="${this.radius}"
            />
            <circle
                class="progress__bar"
                cx="60"
                cy="60"
                r="${this.radius}"
                stroke-dasharray="${this.circumference}"
                stroke-dashoffset="${this.circumference}"
            />
        </svg>
    </div>
    `;

        this.barElement = this.root.querySelector('.progress__bar');
        this.container.appendChild(this.root);
    }

    setValue(value) {
        const num = Number(value);
        const clamped = Number.isNaN(num) ? 0 : Math.min(100, Math.max(0, num));
        this.state.value = clamped;

        const offset = this.circumference - (clamped / 100) * this.circumference;
        this.barElement.style.strokeDashoffset = offset;
    }

    setAnimated(isAnimated) {
        this.state.animated = Boolean(isAnimated);
        this.root.classList.toggle('progress--animated', this.state.animated);
    }

    setHidden(isHidden) {
        this.state.hidden = Boolean(isHidden);
        this.root.classList.toggle('progress--hidden', this.state.hidden);
    }

    getState() {
        return {...this.state};
    }
}