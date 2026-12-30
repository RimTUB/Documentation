/** @type {import('@docusaurus/types').Config} */
const {themes: prismThemes} = require('prism-react-renderer');
const config = {
  title: 'RimTUB Docs',
  tagline: 'RimTUB documentation',
  url: 'https://docs.rimtub.app',
  baseUrl: '/',
  favicon: 'img/round_logo.png',
  organizationName: 'RimTUB',
  projectName: 'Documentation',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {hooks:{onBrokenMarkdownLinks:'throw'}},
  i18n: {defaultLocale:'en', locales:['en','ru'], localeConfigs:{en:{label:'English'},ru:{label:'Русский'}}},
  presets: [['classic', {
    docs: {sidebarPath:'./sidebars.js', routeBasePath:'docs', remarkPlugins:[require('./scripts/remark-preserve-heading-id.cjs')], lastVersion:'current', versions:{current:{label:'2.4'},'2.2.2-2':{label:'2.2.2-2'},'2.2.2-1':{label:'2.2.2-1'}}},
    blog: false,
    theme: {customCss:'./src/css/custom.css'},
    sitemap: {changefreq:'weekly', priority:0.5},
  }]],
  plugins: [['@docusaurus/plugin-content-docs', {id:'changelog',path:'changelog',routeBasePath:'changelog',sidebarPath:'./changelog-sidebars.js'}]],
  themes: [['@easyops-cn/docusaurus-search-local', {hashed:true, indexDocs:true, indexBlog:false, indexPages:true, language:['en','ru'], docsRouteBasePath:'/docs'}]],
  themeConfig: {
    image:'img/logo.jpg',
    navbar: {title:'RimTUB Docs',logo:{alt:'RimTUB logo',src:'img/round_logo.png'},items:[
      {type:'docSidebar',sidebarId:'tutorialSidebar',position:'left',label:'Docs'},
      {to:'/changelog',label:'Changelog',position:'left'},
      {type:'docsVersionDropdown',position:'right'},
      {type:'localeDropdown',position:'right'},
      {href:'https://github.com/RimTUB/RimTUB',label:'GitHub',position:'right'},
      {href:'https://t.me/RimMirK',label:'Dev',position:'right'},
      {href:'https://t.me/RimTUB',label:'Telegram Channel',position:'right'},
    ]},
    footer:{style:'dark',links:[
      {title:'Docs',items:[{label:'Tutorial',to:'/docs/intro'}]},
      {title:'Community',items:[
        {label:'Telegram channel',href:'https://t.me/RimTUB'},
        {label:'Telegram chat',href:'https://t.me/RimTUB_chat'},
        {label:'Developer Telegram',href:'https://t.me/RimMirK'},
        {label:'GitHub',href:'https://github.com/RimTUB/RimTUB'},
      ]},
    ],copyright:'Copyright © 2025-2027 RimTUB. Made with Docusaurus.'},
    prism:{theme:prismThemes.github,darkTheme:prismThemes.dracula,additionalLanguages:['python','yaml','bash','json']},
  },
};
module.exports = config;
