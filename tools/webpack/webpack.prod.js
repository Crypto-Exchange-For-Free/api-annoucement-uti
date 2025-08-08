let json = require('../../package.json');

const GeneratePackageJsonPlugin = require('generate-package-json-webpack-plugin');
const path = require('path');

module.exports = function (options, webpack) {
  const basePackage = {
    name: json.name,
    version: json.version,
    description: json.description,
    main: './main.js',
    engines: {
      node: '>= 14',
    },
    dependencies: {
      'reflect-metadata': '0.1.13',
      rxjs: '7.4.0',
      'js-yaml': '4.1.0',
      '@nestjs/platform-express': '8.0.0',
      mysql2: '2.3.3',
      'swagger-ui-express': '^4.3.0',
    },
  };

  return {
    ...options,
    plugins: [
      ...options.plugins,
      new GeneratePackageJsonPlugin(basePackage, {
        debug: true,
        useInstalledVersions: true,
        resolveContextPaths: [__dirname],
        sourcePackageFilenames: [
          path.join(__dirname, '..', '..', 'package.json'),
        ],
        forceWebpackVersion: 'webpack5',
        excludeDependencies: ['aws-sdk'],
      }),
    ],
  };
};
