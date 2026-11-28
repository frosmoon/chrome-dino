export const loadTimeData = {
  valueExists(id) {
    return Boolean(window.loadTimeDataRaw && id in window.loadTimeDataRaw);
  },
  getValue(id) {
    return window.loadTimeDataRaw ? window.loadTimeDataRaw[id] : undefined;
  },
  getString(id) {
    const val = this.getValue(id);
    return val !== undefined ? String(val) : '';
  },
  getStringF(id, ...args) {
    let str = this.getString(id);
    args.forEach((arg, index) => {
      str = str.replace(`$${index + 1}`, String(arg));
    });
    return str;
  },
};
