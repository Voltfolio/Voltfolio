const expo = require('eslint-config-expo/flat');
module.exports = [...expo, { ignores: ['dist/*', 'dist-preview/*', 'ios/*', 'android/*', 'scripts/*'] }, { rules: { 'react/no-unescaped-entities': 'off',
  // PanResponders are created once and read the latest props through a ref, which this rule can't follow.
  'react-hooks/refs': 'off' } }];
