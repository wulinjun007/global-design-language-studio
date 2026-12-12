(() => {
  const entries = window.GLOBAL_PROJECTS || [];
  const escapeHTML = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const nav = document.querySelector('.topnav');
  const button = document.createElement('button');
  button.className = 'nav-item';
  button.dataset.view = 'projects';
  button.textContent = '全球项目';
  nav.append(button);
  const view = document.createElement('section');
  view.id = 'projectsView';
  view.className = 'view standalone-view projects-view';
  view.innerHTML = `<div class="project-header"><span class="eyebrow">GLOBAL DESIGN RESOURCES</span><h1>从世界各地的设计系统，<br>找到下一步灵感。</h1><p>探索开源组件、官方规范和设计工具。Star 为 2026 年 12 月 13 日的查询快照；流行度不等于质量，使用前请核对授权与维护状态。</p></div>
    <div class="project-searchbar"><label><span>⌕</span><input id="projectSearch" type="search" placeholder="搜索项目、用途或组织" aria-label="搜索全球项目"></label><select id="projectStatus" aria-label="项目状态"><option value="all">全部状态</option><option value="active">未归档</option><option value="archived">已归档</option></select></div>
    <div class="project-count"><strong>GitHub 项目</strong><span id="projectCount"></span></div><div id="projectGrid" class="project-grid"></div>
    <div class="official-sources"><div><span class="eyebrow">OFFICIAL GUIDELINES</span><h2>从官方规范开始。</h2><p>设计原则、组件和无障碍指南，请以各项目官方文档与许可为准。</p></div><div class="official-grid">
    ${[['Apple','Human Interface Guidelines','https://developer.apple.com/design/human-interface-guidelines/'],['Google','Material Design','https://m3.material.io/'],['Microsoft','Fluent 2','https://fluent2.microsoft.design/'],['IBM','Carbon Design System','https://carbondesignsystem.com/'],['GitHub','Primer','https://primer.style/'],['美国政府','U.S. Web Design System','https://designsystem.digital.gov/'],['W3C','WCAG 无障碍标准','https://www.w3.org/WAI/standards-guidelines/wcag/']].map(([owner,name,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer"><small>${owner}</small><b>${name}</b><span>查看官方文档 ↗</span></a>`).join('')}</div></div>
    <p class="project-method">榜单口径：GitHub Search API，<code>"design system" in:description topic:design-systems</code>，按 Star 降序。未匹配该查询的项目不在原榜内；额外收录与本工作台有关的项目。<a href="对标与验收记录.md">查看完整对标与验收记录</a></p>`;
  document.querySelector('main').append(view);
  const search = view.querySelector('#projectSearch'), status = view.querySelector('#projectStatus'), grid = view.querySelector('#projectGrid');
  function render() {
    const q=search.value.trim().toLowerCase();
    const filtered=entries.filter(item => (!q || `${item.name} ${item.description}`.toLowerCase().includes(q)) && (status.value==='all' || (status.value==='archived')===!!item.archived));
    view.querySelector('#projectCount').textContent = `${filtered.length} 个项目`;
    grid.innerHTML = filtered.length ? filtered.map(item=>`<article class="project-card"><div class="project-card-top"><span>${item.archived?'已归档':'未归档'}</span><span>★ ${Number(item.stars||0).toLocaleString()}</span></div><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.description)}</p><div class="project-links"><a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">GitHub 仓库 ↗</a>${item.docs?`<a href="${escapeHTML(item.docs)}" target="_blank" rel="noopener noreferrer">项目文档 ↗</a>`:''}</div></article>`).join('') : '<p class="project-empty">没有找到匹配项目，试试其他关键词。</p>';
  }
  search.addEventListener('input',render); status.addEventListener('change',render); render();
  if (location.hash==='#projects') {document.querySelectorAll('.view').forEach(el=>el.classList.remove('is-active'));view.classList.add('is-active');document.querySelectorAll('.nav-item').forEach(el=>el.classList.toggle('is-active',el===button));}
})();
