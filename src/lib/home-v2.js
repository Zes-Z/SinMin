import { home } from './site.js';

const teachers = `<section class="section feature-preview" id="teachers-preview"><div class="container preview-split"><div><div class="eyebrow"><span class="tiny-line"></span><span>教学名师</span><em>THE PEOPLE BEHIND THE LESSONS</em></div><h2>好的教学，<br><em>从真实的人开始。</em></h2><p>在这里认识授课老师与升学顾问：他们负责什么、擅长什么，以及如何陪伴学习。正式资料确认后，将展示本人照片、履历与教学方式。</p><a class="inline-more" href="/teachers/">认识教学团队 <span aria-hidden="true">↗</span></a></div><div class="portrait-composition" aria-label="师资介绍区域示意"><div class="portrait-card"><span>TEACHER PROFILE</span><strong>把每一课，<br>讲到真正理解。</strong><small>真实师资资料即将补充</small></div><div class="portrait-accent">教</div></div></div></section>`;

const stories = `<section class="section stories-preview" id="stories-preview"><div class="container preview-split"><div class="story-visual"><span>先輩の声</span><small>THE VOICES OF THOSE WHO WENT BEFORE</small></div><div><div class="eyebrow"><span class="tiny-line"></span><span>先辈有话说</span><em>STORIES & OUTCOMES</em></div><h2>结果有价值，<br><em>走过的路也一样。</em></h2><p>将以经授权的学员分享、可核验的进学成果和清楚口径的数据，呈现真实的成长过程。现在先展示栏目结构，不使用虚构评价或录取数字。</p><a class="inline-more" href="/stories/">看看这个栏目 <span aria-hidden="true">↗</span></a></div></div></section>`;

const resources = `<section class="section resources-preview" id="resources-preview"><div class="container"><div class="preview-heading"><div><div class="eyebrow"><span class="tiny-line"></span><span>清晰日本</span><em>A CLEARER WAY INTO JAPAN</em></div><h2>想了解日本，<br><em>从这里开始。</em></h2></div><p>免费的基础知识，用更容易探索的方式呈现。先学一句日语，再看文化、学校和时间线。</p></div><div class="resource-preview-grid"><a href="/resources/#language"><span>あ</span><strong>日语入门第一课</strong><small>从一句问候开始</small></a><a href="/resources/#culture"><span>礼</span><strong>日本文化第一课</strong><small>理解场景与礼貌</small></a><a href="/resources/#map"><span>地</span><strong>日本学校大地图</strong><small>按区域探索的原型</small></a><a href="/resources/#timeline"><span>時</span><strong>日本进学时间线</strong><small>切换学部与修士路径</small></a></div><a class="inline-more" href="/resources/">进入清晰日本 <span aria-hidden="true">↗</span></a></div></section>`;

const shop = `<section class="objects" id="shop-preview"><div class="container objects-grid"><div><div class="eyebrow"><span class="tiny-line"></span><span>喜物</span><em>OBJECTS & DAILY LIFE</em></div><h2>把喜欢的日常，<br><em>慢慢带进生活。</em></h2><p>手作小电子、文创与生活用品的精选角落。现在展示选物方向，商品、授权与销售条件确定后再开放购买。</p><a class="inline-more" href="/shop/">逛逛喜物 <span aria-hidden="true">↗</span></a></div><div class="object-scene"><div class="object-sun"></div><div class="object-device"><span></span><b>komorebi</b><i></i></div><div class="object-paper"></div><small>AN IDEA FOR THE FUTURE</small></div></div></section>`;

export function homeV2() {
  return home()
    .replace('你现在，<br><em>想走向哪里？</em>', '从学习日语，<br><em>到日本升学。</em>')
    .replace('不同的目标，需要不同的准备。<br>从你当下的位置出发，选择最贴近的方向。', '先看清可选择的服务，再从你当下的位置出发。<br><a class="inline-more" href="/services/">查看全部服务 <span aria-hidden="true">↗</span></a>')
    .replace('<section class="section journal" id="journal">', teachers + stories + '<section class="section journal" id="journal">')
    .replace(/<section class="section journal" id="journal">[\s\S]*?<\/section>/, resources)
    .replace(/<section class="objects" id="objects">[\s\S]*?<\/section>/, shop);
}
