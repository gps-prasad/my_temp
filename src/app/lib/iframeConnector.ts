type Handlers = {
    closeModal: () => void;
    showSuccess: (message: string) => void;
    showError: (message: string) => void;
    showWarning: (message: string) => void;
    showInfo: (message: string) => void;
  };
  

class IframeConnector {
    private static iframeUrl: string = "*";
    private static handlers: Handlers;

    // parent window methods
    static init(handlers: Handlers) {
      this.handlers = handlers;
      window.addEventListener('message', this.handleMessage);
    }
    private static handleMessage = (event: MessageEvent) => {
        const { type, message } = event.data;

        if (!this.handlers) return;

        switch (type) {
            case 'closeModal':
            this.handlers.closeModal();
            break;
            case 'showSuccess':
            this.handlers.showSuccess(message);
            break;
            case 'showError':
            this.handlers.showError(message);
            break;
            case 'showWarning':
            this.handlers.showWarning(message);
            break;
            case 'showInfo':
            this.handlers.showInfo(message);
            break;
        }
    }

    static destroy() {
        window.removeEventListener('message', this.handleMessage);
    }
    
    // iframe window methods
    static closeIframeModal() {
        window.parent.postMessage({ type: 'closeModal' }, this.iframeUrl);
    }
    static showSuccess(message:string) {
        window.parent.postMessage({ type: 'showSuccess', message }, this.iframeUrl);
    }
    static showError(message:string) {
        window.parent.postMessage({ type: 'showError', message }, this.iframeUrl);
    }
    static showWarning(message:string) {
        window.parent.postMessage({ type: 'showWarning', message }, this.iframeUrl);
    }
    static showInfo(message:string) {
        window.parent.postMessage({ type: 'showInfo', message }, this.iframeUrl);
    }
}

export default IframeConnector
