const profileInput = document.getElementById('profileInput');
const analyzeBtn = document.getElementById('analyzeBtn');
const sampleBtn = document.getElementById('sampleBtn');
const clearBtn = document.getElementById('clearBtn');
const results = document.getElementById('results');

const profileScore = document.getElementById('profileScore');
const scoreSummary = document.getElementById('scoreSummary');
const quickWins = document.getElementById('quickWins');
const sectionFeedback = document.getElementById('sectionFeedback');
const headlineSuggestion = document.getElementById('headlineSuggestion');
const aboutSuggestion = document.getElementById('aboutSuggestion');

const KEYWORDS = [
  'strategy',
  'leadership',
  'growth',
  'analytics',
  'ai',
  'machine learning',
  'product',
  'sales',
  'operations',
  'marketing',
  'engineering',
];

function analyzeProfile(text) {
  const cleaned = text.trim();
  const lower = cleaned.toLowerCase();
  const words = lower.split(/\s+/).filter(Boolean);

  let score = 35;
  const wins = [];
  const feedback = [];

  const hasHeadline = /headline\s*:/i.test(cleaned) || cleaned.split('\n')[0].length > 20;
  if (hasHeadline) {
    score += 12;
    feedback.push('Headline detected. Keep it benefit-driven and keyword-rich.');
  } else {
    wins.push('Add a clear headline (role + specialty + measurable outcome).');
  }

  const aboutMatch = cleaned.match(/about\s*:(.*?)(experience\s*:|skills\s*:|$)/is);
  const aboutLen = aboutMatch ? aboutMatch[1].trim().split(/\s+/).filter(Boolean).length : 0;
  if (aboutLen >= 80) {
    score += 18;
    feedback.push('About section has solid depth for storytelling.');
  } else {
    wins.push('Expand About section to 80-200 words with strengths, impact, and call-to-action.');
  }

  const quantified = (cleaned.match(/\b\d+%|\$\d+|\b\d+\+?\s*(users|clients|projects|revenue|team)/gi) || []).length;
  if (quantified > 0) {
    score += Math.min(20, quantified * 5);
    feedback.push(`Found ${quantified} quantified achievement(s), which improves credibility.`);
  } else {
    wins.push('Add measurable outcomes to experience bullets (%, $, growth, scale).');
  }

  const keywordHits = KEYWORDS.filter((kw) => lower.includes(kw)).length;
  if (keywordHits >= 4) {
    score += 15;
    feedback.push(`Strong keyword coverage (${keywordHits} relevant terms).`);
  } else {
    wins.push('Add more role-relevant keywords to improve search discoverability.');
  }

  const hasSkills = /skills\s*:/i.test(cleaned);
  if (hasSkills) {
    score += 8;
    feedback.push('Skills section detected. Pin top 3 skills that match target roles.');
  } else {
    wins.push('Add a dedicated Skills section and prioritize target-role competencies.');
  }

  score = Math.max(0, Math.min(score, 100));

  if (wins.length === 0) {
    wins.push('Great foundation. Next step: tailor profile to one target role and industry niche.');
  }

  return {
    score,
    wins,
    feedback,
    keywordHits,
    quantified,
    wordCount: words.length,
  };
}

function generateHeadlineSuggestion(text) {
  const topSkill = KEYWORDS.find((k) => text.toLowerCase().includes(k)) || 'Business Strategy';
  return `Helping teams drive ${topSkill} outcomes | Data-driven professional delivering measurable growth`;
}

function generateAboutSuggestion(analysis) {
  return `I help organizations turn strategy into measurable results through cross-functional collaboration, data-informed decision making, and customer-centric execution. My profile highlights ${analysis.quantified} quantified achievements and ${analysis.keywordHits} relevant role keywords. I am currently focused on scaling impact, improving operational efficiency, and partnering with teams to deliver high-value outcomes. Open to connecting with peers and hiring teams working on ambitious growth initiatives.`;
}

function renderList(node, items) {
  node.innerHTML = '';
  items.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    node.appendChild(li);
  });
}

analyzeBtn.addEventListener('click', () => {
  const text = profileInput.value;
  if (!text.trim()) {
    alert('Please paste profile content first.');
    return;
  }

  const analysis = analyzeProfile(text);
  results.hidden = false;

  profileScore.textContent = String(analysis.score);
  profileScore.classList.toggle('good', analysis.score >= 75);

  if (analysis.score >= 80) {
    scoreSummary.textContent = 'Excellent profile strength. Focus on role-specific tailoring.';
  } else if (analysis.score >= 60) {
    scoreSummary.textContent = 'Good base profile. A few changes can significantly improve impact.';
  } else {
    scoreSummary.textContent = 'Profile needs optimization. Start with the quick wins below.';
  }

  renderList(quickWins, analysis.wins);
  renderList(sectionFeedback, analysis.feedback);
  headlineSuggestion.textContent = generateHeadlineSuggestion(text);
  aboutSuggestion.textContent = generateAboutSuggestion(analysis);
});

sampleBtn.addEventListener('click', () => {
  profileInput.value = `Headline: Product Manager helping SaaS teams grow\n\nAbout: I lead product strategy and execution across B2B SaaS products. I partner with engineering, design, and sales to launch features that improve activation and retention. In my last role, I improved onboarding conversion by 24% and reduced churn by 11%.\n\nExperience: Led roadmap planning for AI analytics module used by 5,000+ users. Collaborated with marketing on go-to-market campaigns and increased trial-to-paid conversions by 18%.\n\nSkills: Product Strategy, Analytics, Leadership, Growth, A/B Testing`;
});

clearBtn.addEventListener('click', () => {
  profileInput.value = '';
  results.hidden = true;
});
