/* global SwaggerUIBundle, SwaggerUIStandalonePreset */
fetch('./config.json')
  .then(response => response.json())
  .then(({ url }) => {
    window.ui = SwaggerUIBundle({
      url,
      dom_id: '#swagger-ui',
      deepLinking: true,
      validatorUrl: null,
      presets: [SwaggerUIBundle.presets.apis, SwaggerUIStandalonePreset],
      plugins: [SwaggerUIBundle.plugins.DownloadUrl],
      layout: 'StandaloneLayout',
    });
  });
