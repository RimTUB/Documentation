const tutorialSidebar = [
  'intro','glossary','technical_information','module_structure','module','client',
  'commands_handlers','other_handlers','mod/mod-on_ready',
  {type:'category',label:'Data Storages',link:{type:'generated-index',slug:'/category/data-storages'},items:['storages/storages-db','storages/storages-pickle','storages/storages-st']},
  {type:'category',label:'Examples',link:{type:'generated-index',slug:'/category/examples'},items:['examples/examples-intro','examples/examples-hello','examples/examples-buttons','examples/examples-duration','examples/examples-photo-buttons','examples/examples-answer','examples/examples-rich-help','examples/examples-database-counter','examples/examples-multiple-files','examples/examples-worker','examples/examples-temporary-storage','examples/examples-error-handling','examples/examples-filtered-handler']},
  'buttons','logging','working_with_files','get_answer','helplist','formatting','filters',
  'connected_bot','multiclient','errors','utils','config','optimization',
];
module.exports = {tutorialSidebar};
