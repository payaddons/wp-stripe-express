const getUrlParams = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const params = {};
  for (const [key, value] of urlParams) {
    params[key] = value;
  }
  return params;
};

const replaceConfigByUrl = (config) => {
  const itemParams = [
    'amount',
    '[name]',
    'description',
    'images',
    'quantity',
    'price',
  ];
  const normalParams = ['currency', 'mode', 'buttonLabel'];
  const params = getUrlParams();
  Object.keys(params).forEach((key) => {
    if (itemParams.includes(key) && config.item) {
      if (key === 'amount' || key === 'quantity') {
        config.item[key] = parseFloat(params[key]);
      }
      if (key === '[name]') {
        config.item.name = params[key];
      } else {
        config.item[key] = params[key];
      }
    }

    if (key === 'amount' && config.amount) {
      config.amount = parseFloat(params[key]);
    }
    if (key.startsWith('metadata') && key.indexOf('.') > -1) {
      const metaKey = key.split('.')[1];
      if (
        !config.metadata ||
        (Array.isArray(config.metadata) && !config.metadata.length)
      ) {
        config.metadata = {};
      }
      config.metadata[metaKey] = params[key];
    }
    if (normalParams.includes(key)) {
      config[key] = params[key];
    }
  });

  return config;
};

export default replaceConfigByUrl;
