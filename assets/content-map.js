const contentSections = [
  { id: 'home', title: '首页', tags: ['体育', '直播', '赛事'], keywords: ['奇异果体育', '体育直播'] },
  { id: 'live', title: '直播中心', tags: ['足球', '篮球', '网球'], keywords: ['奇异果体育', '高清直播'] },
  { id: 'results', title: '赛果查询', tags: ['比分', '数据', '统计'], keywords: ['奇异果体育', '比分查询'] },
  { id: 'highlights', title: '精彩集锦', tags: ['回放', '进球', '扣篮'], keywords: ['奇异果体育', '精彩回放'] },
  { id: 'news', title: '体育资讯', tags: ['新闻', '分析', '深度'], keywords: ['奇异果体育', '体育新闻'] },
  { id: 'rankings', title: '排行榜', tags: ['排名', '积分', '选手'], keywords: ['奇异果体育', '排行榜'] },
  { id: 'about', title: '关于我们', tags: ['介绍', '联系', '帮助'], keywords: ['奇异果体育', '联系我们'] }
];

const baseUrl = 'https://ssl-qiyiguo.com';

function searchContent(query) {
  if (!query || typeof query !== 'string') return [];

  const lowerQuery = query.toLowerCase().trim();

  return contentSections.filter(section => {
    const titleMatch = section.title.toLowerCase().includes(lowerQuery);
    const tagMatch = section.tags.some(tag => tag.toLowerCase().includes(lowerQuery));
    const keywordMatch = section.keywords.some(kw => kw.toLowerCase().includes(lowerQuery));
    return titleMatch || tagMatch || keywordMatch;
  }).map(section => ({
    label: section.title,
    url: `${baseUrl}/${section.id}`,
    matches: getMatchedTerms(section, lowerQuery)
  }));
}

function getMatchedTerms(section, query) {
  const matched = [];
  section.tags.forEach(tag => {
    if (tag.toLowerCase().includes(query)) matched.push(tag);
  });
  section.keywords.forEach(kw => {
    if (kw.toLowerCase().includes(query) && !matched.includes(kw)) matched.push(kw);
  });
  return matched;
}

function getSectionById(id) {
  return contentSections.find(s => s.id === id) || null;
}

function getAllTags() {
  const tagSet = new Set();
  contentSections.forEach(s => s.tags.forEach(t => tagSet.add(t)));
  return Array.from(tagSet);
}

function getAllKeywords() {
  const kwSet = new Set();
  contentSections.forEach(s => s.keywords.forEach(k => kwSet.add(k)));
  return Array.from(kwSet);
}

function generateSiteMap() {
  return contentSections.map(s => ({
    name: s.title,
    url: `${baseUrl}/${s.id}`,
    keywords: s.keywords
  }));
}

function filterByTag(tagName) {
  if (!tagName || typeof tagName !== 'string') return [];
  const lowerTag = tagName.toLowerCase().trim();
  return contentSections.filter(s =>
    s.tags.some(t => t.toLowerCase() === lowerTag)
  ).map(s => ({
    label: s.title,
    url: `${baseUrl}/${s.id}`
  }));
}

function getContentStats() {
  return {
    totalSections: contentSections.length,
    totalTags: getAllTags().length,
    totalKeywords: getAllKeywords().length,
    sections: contentSections.map(s => ({
      id: s.id,
      title: s.title,
      tagCount: s.tags.length,
      keywordCount: s.keywords.length
    }))
  };
}

function searchByKeyword(keyword) {
  if (!keyword || typeof keyword !== 'string') return [];
  const lowerKw = keyword.toLowerCase().trim();
  return contentSections.filter(s =>
    s.keywords.some(k => k.toLowerCase().includes(lowerKw))
  ).map(s => ({
    label: s.title,
    url: `${baseUrl}/${s.id}`,
    matchedKeyword: s.keywords.find(k => k.toLowerCase().includes(lowerKw))
  }));
}

export {
  contentSections,
  baseUrl,
  searchContent,
  getSectionById,
  getAllTags,
  getAllKeywords,
  generateSiteMap,
  filterByTag,
  getContentStats,
  searchByKeyword
};