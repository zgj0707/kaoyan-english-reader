(function () {
  'use strict';

  var years = [
    {
      year: 2010,
      title: '2010年考研英语一',
      ready: true,
      passageCount: 4,
      script: 'data/years/2010.js',
      summary: '艺术评论衰落、商业方法专利、意见领袖理论质疑、公允价值会计准则'
    }
  ];

  for (var y = 2011; y <= 2026; y++) {
    years.push({
      year: y,
      title: y + '年考研英语一',
      ready: false,
      passageCount: 4,
      script: 'data/years/' + y + '.js',
      summary: '待录入四篇精读内容'
    });
  }

  window.KAOYAN_MANIFEST = {
    totalYears: 17,
    totalPlannedPassages: 68,
    years: years
  };
})();
