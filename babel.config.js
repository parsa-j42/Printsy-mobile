module.exports = function (api) {
  api.cache(true);
  return {
    presets: [["babel-preset-expo", { jsxImportSource: "nativewind" }], "nativewind/babel"],
    // The worklets plugin powers Reanimated 4 and must stay last in the list.
    plugins: ["react-native-worklets/plugin"],
  };
};
