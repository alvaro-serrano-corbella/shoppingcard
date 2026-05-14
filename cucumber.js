export default {
  default: {
    import: ['features/**/*.js'],
    format: [
      'progress',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json'
    ],
    parallel: 1,
    publishQuiet: true
  }
};
