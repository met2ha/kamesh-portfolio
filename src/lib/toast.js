let show = null;

export const registerToast = (fn) => { show = fn; };
export const toast = (message) => { if (show) show(message); };
