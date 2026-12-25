'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ClipboardList,
  Copy,
  PenLine,
  Target,
} from 'lucide-react';
import { QuestionType } from '@/types/reading';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import { READING_STRATEGIES, WRITING_CRITERIA, WRITING_GUIDES } from '@/data/strategyGuides';
import { READING_GUIDE_EXAMPLES } from '@/data/readingGuideExamples';
import { getMistakes, getReviewed, questionTypeName } from '@/lib/mistakes';
import { useCurrentUser } from '@/lib/useCurrentUser';
import '../app/strategy-figma.css';

interface GuidesViewProps {
  onPractiseType: (type: QuestionType) => void;
  onGoWriting: () => void;
  initialType?: QuestionType;
}

type StrategyTab = 'plan' | 'tips' | 'phrases' | 'band';
type TipCategory = 'reading' | 'writing';
type ScoreKey = 'listening' | 'reading' | 'writing' | 'speaking';

const TABS: { id: StrategyTab; label: string; icon: React.ReactNode }[] = [
  { id: 'plan', label: 'Lộ trình học', icon: <ClipboardList aria-hidden="true" /> },
  { id: 'tips', label: 'Mẹo làm bài', icon: <BookOpen aria-hidden="true" /> },
  { id: 'phrases', label: 'Kho cụm từ', icon: <Copy aria-hidden="true" /> },
  { id: 'band', label: 'Tính band', icon: <Target aria-hidden="true" /> },
];

const BANDS = Array.from({ length: 11 }, (_, index) => (4 + index * 0.5).toFixed(1));

const PHASES = [
  'Củng cố nền tảng',
  'Tăng tốc luyện tập',
  'Tập trung kỹ năng viết',
  'Thi thử và rà soát lỗi',
];

const PHRASE_GROUPS = [
  {
    category: 'Mở bài',
    phrases: [
      'It is often argued that...',
      'Nowadays, an increasing number of people...',
      'This essay will discuss both views and give my opinion.',
    ],
  },
  {
    category: 'Nêu ý kiến',
    phrases: ['In my opinion, ...', 'I strongly believe that...', 'From my perspective, ...'],
  },
  {
    category: 'Bổ sung và đưa ví dụ',
    phrases: [
      'Furthermore, ...',
      'In addition to this, ...',
      'For instance, ... / A case in point is...',
    ],
  },
  {
    category: 'Đối lập',
    phrases: ['However, ...', 'On the other hand, ...', 'Although..., ... / Whereas...'],
  },
  {
    category: 'Kết quả',
    phrases: ['As a result, ...', 'Consequently, ...', 'This leads to...'],
  },
  {
    category: 'Mô tả biểu đồ',
    phrases: [
      'rose sharply / fell dramatically',
      'remained stable at...',
      'accounted for 25% of the total',
      'peaked at... before declining',
    ],
  },
  {
    category: 'Kết luận',
    phrases: ['In conclusion, ...', 'To sum up, ...', 'Taking everything into account, ...'],
  },
  {
    category: 'Duy trì mạch nói',
    phrases: [
      'That is a tough question, let me think...',
      'What I mean is...',
      'To be honest, ...',
      'If I had to choose, I would say...',
    ],
  },
];

const estimateReadingBand = (correct: number): number => {
  if (correct >= 39) return 9;
  if (correct >= 37) return 8.5;
  if (correct >= 35) return 8;
  if (correct >= 32) return 7.5;
  if (correct >= 30) return 7;
  if (correct >= 27) return 6.5;
  if (correct >= 23) return 6;
  if (correct >= 19) return 5.5;
  if (correct >= 15) return 5;
  if (correct >= 13) return 4.5;
  if (correct >= 10) return 4;
  if (correct >= 8) return 3.5;
  if (correct >= 6) return 3;
  if (correct >= 4) return 2.5;
  if (correct >= 2) return 2;
  if (correct === 1) return 1;
  return 0;
};

const passageCountByType = (() => {
  const counts: Partial<Record<QuestionType, number>> = {};
  DEFAULT_READING_PASSAGES.forEach((passage) => {
    const types = new Set(
      passage.questionGroups.flatMap((group) =>
        group.questions.map((question) => question.type || group.type)
      )
    );
    types.forEach((type) => {
      counts[type] = (counts[type] || 0) + 1;
    });
  });
  return counts;
})();

export const GuidesView: React.FC<GuidesViewProps> = ({
  onPractiseType,
  onGoWriting,
  initialType,
}) => {
  const currentUser = useCurrentUser();
  const profileTarget = currentUser?.profile?.targetBand;
  const targetBand =
    typeof profileTarget === 'number' && profileTarget > 0 && profileTarget <= 9
      ? profileTarget
      : 6;
  const [activeTab, setActiveTab] = useState<StrategyTab>('plan');
  const [activeType, setActiveType] = useState<QuestionType>(
    initialType ?? 'true_false_not_given'
  );
  const [suggested, setSuggested] = useState<QuestionType>();
  const [tipCategory, setTipCategory] = useState<TipCategory>('reading');
  const [openTip, setOpenTip] = useState<string | null>(initialType ?? 'true_false_not_given');
  const [weeks, setWeeks] = useState(8);
  const [hours, setHours] = useState(2);
  const [currentBand, setCurrentBand] = useState('');
  const [correctAnswers, setCorrectAnswers] = useState(30);
  const [scores, setScores] = useState<Record<ScoreKey, string>>({
    listening: '',
    reading: '',
    writing: '',
    speaking: '',
  });
  const [copyFeedback, setCopyFeedback] = useState<{ phrase: string; copied: boolean } | null>(
    null
  );

  const strategy = READING_STRATEGIES.find((item) => item.type === activeType) || READING_STRATEGIES[0];
  const example = READING_GUIDE_EXAMPLES[strategy.type];
  const availablePassages = passageCountByType[strategy.type] || 0;
  const enteredScores = Object.values(scores).filter(Boolean);
  const overallBand =
    enteredScores.length === 4
      ? (Math.round((enteredScores.reduce((sum, score) => sum + Number(score), 0) / 4) * 2) / 2)
      : null;

  useEffect(() => {
    if (initialType) {
      setActiveType(initialType);
      setOpenTip(initialType);
    }

    const reviewed = getReviewed();
    const counts = new Map<QuestionType, number>();
    for (const mistake of getMistakes()) {
      if (mistake.type && !reviewed.has(mistake.key)) {
        counts.set(mistake.type, (counts.get(mistake.type) ?? 0) + 1);
      }
    }
    const next = Array.from(counts.entries()).sort((a, b) => b[1] - a[1])[0]?.[0];
    if (next) {
      setSuggested(next);
      if (!initialType) {
        setActiveType(next);
        setOpenTip(next);
      }
    }
  }, [initialType]);

  const handleCopy = async (phrase: string) => {
    try {
      await navigator.clipboard.writeText(phrase);
      setCopyFeedback({ phrase, copied: true });
    } catch {
      setCopyFeedback({ phrase, copied: false });
    }
  };

  const selectTipCategory = (category: TipCategory) => {
    setTipCategory(category);
    if (category === 'reading') setOpenTip(activeType);
    else setOpenTip(WRITING_GUIDES[0]?.title ?? null);
  };

  return (
    <div className="strategy-figma">
      <header className="sf-heading">
        <div className="sf-heading__copy">
          <span className="sf-heading__icon" aria-hidden="true">
            <BookOpen />
          </span>
          <div>
            <h1>Chiến lược IELTS</h1>
            <p>
              Công cụ ôn luyện hướng đến band <strong>{targetBand.toFixed(1)}</strong>
            </p>
          </div>
        </div>
        <div className="sf-target-note">
          <span>Mục tiêu của bạn</span>
          <strong>{targetBand.toFixed(1)}</strong>
        </div>
      </header>

      <nav className="sf-tabs" aria-label="Các công cụ chiến lược">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={activeTab === tab.id}
            className={`sf-tab${activeTab === tab.id ? ' is-active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      <section className="sf-panel" aria-live="polite">
        {activeTab === 'plan' && (
          <div className="sf-plan">
            <aside className="sf-plan__settings">
              <div className="sf-section-heading">
                <span className="sf-section-heading__icon sf-icon--lime" aria-hidden="true">
                  <Target />
                </span>
                <div>
                  <h2>Lập lộ trình của bạn</h2>
                  <p>Điều chỉnh theo thời gian bạn có thể học.</p>
                </div>
              </div>

              <label className="sf-field">
                <span>Band hiện tại (ước tính)</span>
                <select
                  value={currentBand}
                  onChange={(event) => setCurrentBand(event.target.value)}
                >
                  <option value="">Chọn band hiện tại</option>
                  {BANDS.map((band) => (
                    <option key={band} value={band}>
                      {band}
                    </option>
                  ))}
                </select>
              </label>

              <div className="sf-target-card">
                <span>Band mục tiêu</span>
                <strong>{targetBand.toFixed(1)}</strong>
              </div>

              <label className="sf-range">
                <span>
                  <strong>Thời gian ôn</strong>
                  <b>{weeks} tuần</b>
                </span>
                <input
                  type="range"
                  min={4}
                  max={16}
                  value={weeks}
                  onChange={(event) => setWeeks(Number(event.target.value))}
                  aria-label="Số tuần ôn tập"
                />
                <span className="sf-range__bounds">
                  <span>4 tuần</span>
                  <span>16 tuần</span>
                </span>
              </label>

              <label className="sf-range">
                <span>
                  <strong>Thời gian học mỗi ngày</strong>
                  <b>{hours} giờ</b>
                </span>
                <input
                  type="range"
                  min={1}
                  max={4}
                  step={1}
                  value={hours}
                  onChange={(event) => setHours(Number(event.target.value))}
                  aria-label="Số giờ học mỗi ngày"
                />
                <span className="sf-range__bounds">
                  <span>1 giờ</span>
                  <span>4 giờ</span>
                </span>
              </label>

              <p className="sf-plan__note">
                {currentBand
                  ? `Bạn cần tăng ${(Math.max(0, targetBand - Number(currentBand))).toFixed(1)} band trong ${weeks} tuần.`
                  : 'Chọn band hiện tại để xem khoảng cách đến mục tiêu của bạn.'}
              </p>
            </aside>

            <div className="sf-timeline" aria-label={`Lộ trình học ${weeks} tuần`}>
              <div className="sf-timeline__intro">
                <h2>Từng bước tiến đến mục tiêu</h2>
                <p>Mỗi tuần kết hợp luyện Đọc và Viết theo nhịp học bạn đã chọn.</p>
              </div>
              <ol className="sf-timeline__list">
                {Array.from({ length: weeks }, (_, index) => {
                  const phaseIndex = Math.min(3, Math.floor((index / weeks) * 4));
                  const readingSessions = Math.max(
                    1,
                    Math.round((phaseIndex < 2 ? 2 : 3) * (hours / 2))
                  );
                  const writingSessions = Math.max(
                    1,
                    Math.round((phaseIndex >= 2 ? 3 : 1) * (hours / 2))
                  );

                  return (
                    <li className="sf-timeline__item" key={index + 1}>
                      <span className="sf-timeline__marker" aria-hidden="true">
                        {index + 1}
                      </span>
                      <article className="sf-week">
                        <div className="sf-week__top">
                          <h3>Tuần {index + 1}</h3>
                          <span className={`sf-phase sf-phase--${phaseIndex}`}>
                            {PHASES[phaseIndex]}
                          </span>
                        </div>
                        <div className="sf-week__actions">
                          <button
                            type="button"
                            disabled={!passageCountByType[activeType]}
                            onClick={() => onPractiseType(activeType)}
                            aria-label={`Luyện Đọc ${readingSessions} buổi ở tuần ${index + 1}`}
                          >
                            <BookOpen aria-hidden="true" />
                            Đọc <span>× {readingSessions} buổi</span>
                            <ArrowRight aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={onGoWriting}
                            aria-label={`Luyện Viết ${writingSessions} buổi ở tuần ${index + 1}`}
                          >
                            <PenLine aria-hidden="true" />
                            Viết <span>× {writingSessions} buổi</span>
                            <ArrowRight aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        )}

        {activeTab === 'tips' && (
          <div className="sf-tips">
            <div className="sf-tab-intro">
              <h2>Mẹo làm bài theo kỹ năng</h2>
              <p>Chọn kỹ năng để xem chiến lược, ví dụ và những lỗi cần tránh.</p>
            </div>
            <div className="sf-category-switch" aria-label="Chọn kỹ năng">
              <button
                type="button"
                aria-pressed={tipCategory === 'reading'}
                className={`sf-category sf-category--reading${tipCategory === 'reading' ? ' is-active' : ''}`}
                onClick={() => selectTipCategory('reading')}
              >
                Đọc
              </button>
              <button
                type="button"
                aria-pressed={tipCategory === 'writing'}
                className={`sf-category sf-category--writing${tipCategory === 'writing' ? ' is-active' : ''}`}
                onClick={() => selectTipCategory('writing')}
              >
                Viết
              </button>
            </div>

            {tipCategory === 'reading' ? (
              <div className="sf-accordion-list">
                {READING_STRATEGIES.map((item, index) => {
                  const itemExample = READING_GUIDE_EXAMPLES[item.type];
                  const isOpen = openTip === item.type;

                  return (
                    <article className={`sf-accordion${isOpen ? ' is-open' : ''}`} key={item.type}>
                      <button
                        type="button"
                        className="sf-accordion__trigger"
                        aria-expanded={isOpen}
                        onClick={() => {
                          setActiveType(item.type);
                          setOpenTip(isOpen ? null : item.type);
                        }}
                      >
                        <span className="sf-accordion__number">{index + 1}</span>
                        <span className="sf-accordion__title">{questionTypeName(item.type)}</span>
                        {suggested === item.type && !initialType && (
                          <span className="sf-recommended">Nên ôn</span>
                        )}
                        <ChevronDown aria-hidden="true" />
                      </button>
                      {isOpen && (
                        <div className="sf-accordion__content">
                          <p className="sf-accordion__summary" lang="en">
                            {item.summary}
                          </p>
                          <h3>Cách làm</h3>
                          <ol className="sf-step-list">
                            {item.steps.map((step) => (
                              <li key={step} lang="en">
                                {step}
                              </li>
                            ))}
                          </ol>
                          <div className="sf-example">
                            <div>
                              <span>Ví dụ</span>
                              <p lang="en">{itemExample.passage}</p>
                              <p className="sf-example__question" lang="en">
                                {itemExample.question}
                              </p>
                            </div>
                            <details>
                              <summary>Xem đáp án và giải thích</summary>
                              <p lang="en">
                                <strong>{itemExample.answer}</strong> — {itemExample.explanation}
                              </p>
                            </details>
                          </div>
                          <div className="sf-traps">
                            <h3>Lỗi thường gặp</h3>
                            <ul>
                              {item.traps.map((trap) => (
                                <li key={trap} lang="en">
                                  {trap}
                                </li>
                              ))}
                            </ul>
                            <p className="sf-time-tip">
                              <strong>Quản lý thời gian:</strong>{' '}
                              <span lang="en">{item.timeTip}</span>
                            </p>
                          </div>
                          <div className="sf-accordion__footer">
                            <p>
                              {availablePassages
                                ? `Có ${availablePassages} bài đọc phù hợp để luyện tập.`
                                : 'Chưa có bài đọc phù hợp với dạng câu hỏi này.'}
                            </p>
                            {availablePassages > 0 && (
                              <button
                                type="button"
                                className="sf-action-button"
                                onClick={() => onPractiseType(item.type)}
                              >
                                Luyện dạng này <ArrowRight aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="sf-accordion-list">
                {WRITING_GUIDES.map((guide) => {
                  const isOpen = openTip === guide.title;
                  return (
                    <article className={`sf-accordion${isOpen ? ' is-open' : ''}`} key={guide.title}>
                      <button
                        type="button"
                        className="sf-accordion__trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenTip(isOpen ? null : guide.title)}
                      >
                        <span className="sf-accordion__number sf-accordion__number--violet">
                          <PenLine aria-hidden="true" />
                        </span>
                        <span className="sf-accordion__title" lang="en">
                          {guide.title}
                        </span>
                        <ChevronDown aria-hidden="true" />
                      </button>
                      {isOpen && (
                        <div className="sf-accordion__content">
                          <p className="sf-accordion__summary" lang="en">
                            {guide.subtitle}
                          </p>
                          <h3>Bố cục gợi ý</h3>
                          <ol className="sf-step-list">
                            {guide.structure.map((step) => (
                              <li key={step.label}>
                                <strong lang="en">{step.label}</strong>
                                <span lang="en">{step.detail}</span>
                              </li>
                            ))}
                          </ol>
                          <h3>Mẹo cần nhớ</h3>
                          <ul className="sf-writing-tips">
                            {guide.tips.map((tip) => (
                              <li key={tip} lang="en">
                                <Check aria-hidden="true" />
                                {tip}
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            className="sf-action-button"
                            onClick={onGoWriting}
                          >
                            Luyện Viết <ArrowRight aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </article>
                  );
                })}
                <section className="sf-criteria">
                  <div className="sf-criteria__heading">
                    <div>
                      <h3>Bốn tiêu chí chấm điểm</h3>
                      <p>Mỗi tiêu chí đóng góp 25% vào điểm Writing.</p>
                    </div>
                    <button type="button" className="sf-text-action" onClick={onGoWriting}>
                      Mở phần luyện Viết <ArrowRight aria-hidden="true" />
                    </button>
                  </div>
                  <div className="sf-criteria__grid">
                    {WRITING_CRITERIA.map((criterion) => (
                      <article key={criterion.name}>
                        <span>25%</span>
                        <h4 lang="en">{criterion.name}</h4>
                        <p lang="en">{criterion.detail}</p>
                      </article>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>
        )}

        {activeTab === 'phrases' && (
          <div className="sf-phrases">
            <div className="sf-tab-intro">
              <h2>Kho cụm từ hữu ích</h2>
              <p>Chọn một cụm từ để sao chép và dùng khi luyện viết hoặc luyện nói.</p>
            </div>
            {copyFeedback && (
              <p className="sf-copy-status" role="status" aria-live="polite">
                {copyFeedback.copied
                  ? 'Đã sao chép cụm từ.'
                  : 'Không thể sao chép trên trình duyệt này. Hãy chọn và sao chép thủ công.'}
              </p>
            )}
            <div className="sf-phrase-grid">
              {PHRASE_GROUPS.map((group) => (
                <article className="sf-phrase-group" key={group.category}>
                  <h3>{group.category}</h3>
                  <ul>
                    {group.phrases.map((phrase) => {
                      const isCopied = copyFeedback?.phrase === phrase && copyFeedback.copied;
                      return (
                        <li key={phrase}>
                          <button
                            type="button"
                            lang="en"
                            onClick={() => void handleCopy(phrase)}
                            aria-label={`${isCopied ? 'Đã sao chép' : 'Sao chép'}: ${phrase}`}
                          >
                            <span>{phrase}</span>
                            {isCopied ? (
                              <Check aria-hidden="true" />
                            ) : (
                              <Copy aria-hidden="true" />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'band' && (
          <div className="sf-band">
            <div className="sf-tab-intro">
              <h2>Ước tính band điểm</h2>
              <p>Nhập kết quả để xem mức điểm tham khảo và khoảng cách tới mục tiêu.</p>
            </div>
            <div className="sf-band__grid">
              <section className="sf-band-card">
                <h3>Đúng bao nhiêu câu để đạt band?</h3>
                <p>Ước tính cho bài Đọc hoặc Nghe gồm 40 câu.</p>
                <label className="sf-correct-range">
                  <span>
                    <strong>Số câu đúng</strong>
                    <b>{correctAnswers} / 40</b>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    value={correctAnswers}
                    onChange={(event) => setCorrectAnswers(Number(event.target.value))}
                    aria-label="Số câu đúng trên 40"
                  />
                  <span className="sf-range__bounds">
                    <span>0 câu</span>
                    <span>40 câu</span>
                  </span>
                </label>
                <div className="sf-estimate">
                  <span>Band ước tính</span>
                  <strong>{estimateReadingBand(correctAnswers).toFixed(1)}</strong>
                </div>
                <p className="sf-disclaimer">
                  Bảng quy đổi chỉ mang tính tham khảo; ngưỡng điểm có thể thay đổi theo đề thi.
                </p>
              </section>

              <section className="sf-band-card">
                <h3>Tính điểm tổng quát</h3>
                <p>Nhập band từng kỹ năng để xem điểm tổng quát gần đúng.</p>
                <div className="sf-score-grid">
                  {(
                    [
                      ['listening', 'Nghe'],
                      ['reading', 'Đọc'],
                      ['writing', 'Viết'],
                      ['speaking', 'Nói'],
                    ] as [ScoreKey, string][]
                  ).map(([key, label]) => (
                    <label key={key}>
                      <span>{label}</span>
                      <select
                        value={scores[key]}
                        onChange={(event) =>
                          setScores((previous) => ({ ...previous, [key]: event.target.value }))
                        }
                      >
                        <option value="">Chọn điểm</option>
                        {BANDS.map((band) => (
                          <option key={band} value={band}>
                            {band}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>
                <div className="sf-overall">
                  <span>Điểm tổng quát (làm tròn đến 0.5)</span>
                  <strong>{overallBand === null ? '—' : overallBand.toFixed(1)}</strong>
                </div>
                <p className="sf-goal-status" aria-live="polite">
                  {overallBand === null
                    ? 'Chọn band cho cả bốn kỹ năng để tính điểm tổng quát.'
                    : overallBand >= targetBand
                      ? `Bạn đã đạt mục tiêu band ${targetBand.toFixed(1)}.`
                      : `Còn ${(targetBand - overallBand).toFixed(1)} band để đạt mục tiêu ${targetBand.toFixed(1)}.`}
                </p>
              </section>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
