/**
 * Modal Dialog Component
 * Provides a clean, professional alternative to browser's default dialogs
 */

export class Modal {
    constructor() {
        this.overlay = null;
        this.modal = null;
        this.resolveCallback = null;
    }

    /**
     * Show a custom dialog
     * @param {object} options - Dialog options
     * @returns {Promise} Resolves with user's choice or null if cancelled
     */
    show(options) {
        return new Promise((resolve) => {
            this.resolveCallback = resolve;
            this.createModal(options);
        });
    }

    createModal(options) {
        // Remove any existing modal
        this.close();

        // Create overlay
        this.overlay = document.createElement('div');
        this.overlay.className = 'modal-overlay';

        // Create modal container
        this.modal = document.createElement('div');
        this.modal.className = 'modal';

        // Create header
        if (options.title) {
            const header = document.createElement('div');
            header.className = 'modal-header';
            header.textContent = options.title;
            this.modal.appendChild(header);
        }

        // Create content
        const content = document.createElement('div');
        content.className = 'modal-content';

        if (typeof options.content === 'string') {
            content.innerHTML = options.content;
        } else if (options.content instanceof HTMLElement) {
            content.appendChild(options.content);
        }

        this.modal.appendChild(content);

        // Create footer with buttons
        const footer = document.createElement('div');
        footer.className = 'modal-footer';

        if (options.buttons) {
            options.buttons.forEach(btn => {
                const button = document.createElement('button');
                button.className = `modal-btn ${btn.primary ? 'modal-btn-primary' : ''}`;
                button.textContent = btn.text;
                button.onclick = () => {
                    if (btn.onClick) {
                        const result = btn.onClick();
                        if (result !== false) {
                            this.resolveCallback(btn.value !== undefined ? btn.value : result);
                            this.close();
                        }
                    } else {
                        this.resolveCallback(btn.value !== undefined ? btn.value : true);
                        this.close();
                    }
                };
                footer.appendChild(button);
            });
        }

        this.modal.appendChild(footer);
        this.overlay.appendChild(this.modal);
        document.body.appendChild(this.overlay);

        // Focus first input if any
        setTimeout(() => {
            const firstInput = this.modal.querySelector('input');
            if (firstInput) {
                firstInput.focus();
            }
        }, 100);

        // Handle ESC key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                this.resolveCallback(null);
                this.close();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);

        // Handle click outside
        this.overlay.onclick = (e) => {
            if (e.target === this.overlay) {
                this.resolveCallback(null);
                this.close();
            }
        };
    }

    close() {
        if (this.overlay) {
            this.overlay.remove();
            this.overlay = null;
            this.modal = null;
        }
    }

    /**
     * Show a confirmation dialog
     */
    static confirm(message, title = 'Confirm') {
        const modal = new Modal();
        return modal.show({
            title,
            content: `<p>${message}</p>`,
            buttons: [
                { text: 'Cancel', value: false },
                { text: 'OK', value: true, primary: true }
            ]
        });
    }

    /**
     * Show an alert dialog
     */
    static alert(message, title = 'Alert') {
        const modal = new Modal();
        return modal.show({
            title,
            content: `<p>${message}</p>`,
            buttons: [
                { text: 'OK', value: true, primary: true }
            ]
        });
    }

    /**
     * Show a prompt dialog
     */
    static prompt(message, defaultValue = '', title = 'Input') {
        const modal = new Modal();
        const content = document.createElement('div');
        content.innerHTML = `
            <p style="margin-bottom: 12px;">${message}</p>
            <input type="text" class="modal-input" value="${defaultValue}" />
        `;

        return modal.show({
            title,
            content,
            buttons: [
                { text: 'Cancel', value: null },
                {
                    text: 'OK',
                    primary: true,
                    onClick: () => {
                        const input = content.querySelector('input');
                        return input.value;
                    }
                }
            ]
        });
    }
}
