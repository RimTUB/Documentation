module.exports = function preserveHeadingIds() {
  return function transform(tree) {
    function visit(parent) {
      if (!parent.children) return;
      for (let i = 0; i < parent.children.length; i++) {
        const node = parent.children[i];
        const match = node.type === 'html' && node.value.match(/^<!-- id:([^ ]+) -->$/);
        if (match && parent.children[i + 1]?.type === 'heading') {
          const heading = parent.children[i + 1];
          heading.data = {...heading.data, hProperties:{...heading.data?.hProperties, id:match[1]}};
          parent.children.splice(i,1);
          i--;
        } else visit(node);
      }
    }
    visit(tree);
  };
};
