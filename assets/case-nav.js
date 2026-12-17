const portfolio = new URLSearchParams(location.search).get('from');
if (['solution', 'product', 'ai-delivery', 'developer'].includes(portfolio)) {
  document.querySelectorAll('.back, .footer a').forEach(link => {
    link.href = `./${portfolio}/index.html#work`;
  });
}

if (portfolio === 'product') {
  document.querySelectorAll('a[href="./credit-workbench.html"]').forEach(link => {
    link.href = './credit-workbench.html?from=product';
  });
}
