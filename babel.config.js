module.exports = function (api) {
  api.cache(true);

  return {
    presets: [["babel-preset-expo"], "nativewind/babel"],

    plugins: [
      [
        "module-resolver",
        {
          root: ["./"],

          alias: {
            "@": "./",
            "tailwind.config": "./tailwind.config.js",
          },
        },
      ],

      // [
      //   "module:react-native-dotenv",
      //   {
      //     moduleName: "@env",
      //     path: ".env",
      //     safe: false,
      //     allowUndefined: true,
      //   },
      // ],
      "react-native-worklets/plugin",
    ],
  };
};
