export const app = {
  response(e, success = false, freeze = true) {
    try {
      const response = e.hasOwnProperty('responseText') ? JSON.parse(e.responseText) : e;

      if (response.success) {
        if (success) {
          console.log('Success:', success);
        }
      } else {
        console.error('Error:', response.msg);
        if (response.code === 419) {
          setTimeout(() => {
            window.location.reload();
          }, 2000);
        }
      }
      return response;
    } catch (e) {
      console.error('Response error:', e.message);
      throw e;
    }
  },

  isMobile: {
    Android() {
      return navigator.userAgent.match(/Android/i);
    },
    BlackBerry() {
      return navigator.userAgent.match(/BlackBerry/i);
    },
    iOS() {
      return navigator.userAgent.match(/iPhone|iPad|iPod/i);
    },
    Opera() {
      return navigator.userAgent.match(/Opera Mini/i);
    },
    Windows() {
      return navigator.userAgent.match(/IEMobile/i);
    },
    any() {
      return (this.Android() || this.BlackBerry() || this.iOS() || this.Opera() || this.Windows());
    }
  },

  loadScript(url, callback) {
    const script = document.createElement("script");
    script.type = "text/javascript";
    if (script.readyState) {
      script.onreadystatechange = function() {
        if (script.readyState === "loaded" || script.readyState === "complete") {
          script.onreadystatechange = null;
          callback();
        }
      };
    } else {
      script.onload = function() {
        callback();
      };
    }
    script.src = url;
    document.getElementsByTagName("head")[0].appendChild(script);
  }
};

export const isMobile = app.isMobile;

export const loading = {
  show(modal = false) {
    console.log('Loading show:', modal);
  },
  hide() {
    console.log('Loading hide');
  }
};

export const modal = {
  view(html, hideModal = true, className = "default") {
    console.log('Modal view:', { html, hideModal, className });
  },

  delete(options, ajax = false, ajaxCallback = () => {}) {
    console.log('Modal delete:', { options, ajax });
    if (ajax) {
      ajaxCallback();
    }
  },

  confirm(options, ajax = false, ajaxCallback = () => {}) {
    console.log('Modal confirm:', { options, ajax });
    if (ajax) {
      ajaxCallback();
    }
  }
};

export const popup = {
  open: {
    id: false,
    clicked: false
  },

  init() {
    console.log('Popup init');
  },

  check(gatilho, condition = null) {
    console.log('Popup check:', { gatilho, condition });
  },

  show(popupId) {
    console.log('Popup show:', popupId);
  },

  action(popupId, action) {
    console.log('Popup action:', { popupId, action });
  }
};

export const utils = {
  blurryImageLoad: {
    load() {
      console.log('Blurry image load');
    }
  },

  replaceOptions(selectElement, options) {
    if (!selectElement) return;

    selectElement.innerHTML = '<option></option>';

    Object.entries(options).forEach(([index, option]) => {
      const optionElement = document.createElement('option');
      optionElement.value = index;
      optionElement.textContent = option;
      selectElement.appendChild(optionElement);
    });
  }
};

export default app;
