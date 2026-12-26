import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const root = process.cwd();

test("Naver ownership verification file is available at the site root", () => {
  const filename = "naver3770f033a3f30479a0de25c0349f049a.html";
  assert.equal(readFileSync(join(root, filename), "utf8").trim(), `naver-site-verification: ${filename}`);
});

test("Google ownership verification file is available at the site root", () => {
  const filename = "googleb7a0997eb2075149.html";
  assert.equal(readFileSync(join(root, filename), "utf8").trim(), `google-site-verification: ${filename}`);
});

test("homepage shell includes the core brand sections", () => {
  const htmlPath = join(root, "index.html");
  assert.equal(existsSync(htmlPath), true, "index.html should exist");

  const html = readFileSync(htmlPath, "utf8");
  for (const text of [
    "김보연",
    "따능AI",
    "AI아트",
    "AI리터러시",
    "AI영화",
    "저서",
    "출강기관",
    "기관 강의 문의하기",
  ]) {
    assert.match(html, new RegExp(text), `missing text: ${text}`);
  }
});

test("homepage references real local media assets", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const requiredAssets = [
    "assets/film-the-switch.jpg",
    "assets/film-the-last-lie.jpg",
    "assets/award-giffi-the-last-lie-2026.jpg",
    "assets/book-hokkaido-solo.jpg",
    "assets/book-first-words-our-stories.png",
    "assets/book-ai-literacy.jpg",
    "assets/art-we-feel-each-other.jpg",
    "assets/hero-film.mp4",
    "assets/qr-blog.png",
    "assets/qr-littly.png",
    "assets/qr-kakao-openchat.jpg",
    "assets/lecture-metro-workshop.jpeg",
    "assets/lecture-gunsan-week6.jpg",
    "assets/lecture-smartcity.JPG",
    "assets/lecture-asan.JPG",
    "assets/lecture-donggu.JPG",
    "assets/lecture-koreatech.JPG",
    "assets/lecture-anyang-babyboomer.JPG",
    "assets/lecture-gunsan-week7.jpg",
    "assets/lecture-gunsan-week8.jpg",
    "assets/review-survey-01.png",
    "assets/review-survey-02.png",
    "assets/review-kakao-ai-class.png",
    "assets/review-blog-comment.png",
    "assets/review-kakao-video-class.jpg",
  ];

  for (const asset of requiredAssets) {
    assert.match(html, new RegExp(asset.replace(".", "\\.")), `missing asset reference: ${asset}`);
    assert.equal(existsSync(join(root, asset)), true, `asset should exist: ${asset}`);
  }

  assert.match(html, /카톡 오픈채팅방 문의/, "contact QR panel should include Kakao open chat inquiry caption");
});

test("homepage hero uses lecture field photos and removes old value cards", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const css = readFileSync(join(root, "styles.css"), "utf8");

  assert.match(html, /lecture-photo-grid/, "hero should use the lecture photo grid");
  assert.match(html, /메트로경제 임직원 대상 따능AI 활용 강의 현장/, "hero should describe lecture photos");
  assert.match(html, /안양시 베이비부머지원센터 생성형AI교육지도사 양성과정 강의/, "hero should include the added Anyang lecture photo");
  for (const week of [6, 7, 8]) {
    assert.match(html, new RegExp(`href="assets/lecture-gunsan-week${week}\\.jpg"`), `Gunsan week ${week} photo should open in full`);
  }
  assert.doesNotMatch(html, /<section class="section value-section"/, "old AI value card section should be removed");
  assert.doesNotMatch(html, />AI로 쓰다</, "old AI writing card should be removed");
  assert.doesNotMatch(html, />AI로 그리다</, "old AI drawing card should be removed");
  assert.doesNotMatch(html, />AI로 만들다</, "old AI making card should be removed");
  assert.match(css, /\.lecture-photo-grid/, "lecture photo grid should have dedicated styling");
  assert.match(css, /\.lecture-photo-grid[\s\S]*grid-template-columns:\s*repeat\(3,\s*1fr\)/, "lecture photo grid should use equal columns");
  assert.match(css, /\.lecture-photo-grid \.photo-feature[\s\S]*grid-row:\s*auto/, "lecture photo feature should not span rows");
});

test("homepage uses updated speaker wording and Korean line-breaking controls", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const css = readFileSync(join(root, "styles.css"), "utf8");

  assert.match(html, /따능AI활용전문강사 · 생성형AI출판콘텐츠작가 · 생성형AI교육지도사 · AI아트작가 · AI영화감독/, "speaker intro should show the requested title and order");
  assert.doesNotMatch(html, /AI출판작가/, "old publishing title should be removed");
  assert.match(html, /AI아트작가/, "speaker intro should include AI아트작가");
  assert.match(html, /ai-digital-tutor-badge\.png/, "speaker profile should display the digital tutor badge");
  assert.equal(existsSync(join(root, "assets", "ai-digital-tutor-badge.png")), true, "digital tutor badge should exist");
  assert.match(css, /\.digital-tutor-badge/, "digital tutor badge should have a bounded size");
  assert.doesNotMatch(html, /출판 작가/, "old speaker wording should be removed");
  assert.match(html, /공직 20년 5개월 · 요양보호사 10년 · AI로 시작한 인생 3막/, "career metric should be grouped clearly");
  assert.match(html, /경력[\s\S]*공직 20년 5개월[\s\S]*요양보호사 10년/, "about section should separate career evidence");
  assert.match(html, /자격[\s\S]*따능AI활용전문강사 1급[\s\S]*GOE마케팅컨설턴트[\s\S]*따능AI활용전문강사 2급/, "new qualifications should lead the list");
  assert.match(html, /2026 AI디지털튜터 양성 과정 강사형 온오프라인 교육 수료 \(시행처: 에이블런\)/, "digital tutor training and provider should be listed");
  assert.match(html, /창작 성과[\s\S]*출간 도서 23권[\s\S]*AI아트 공모전 수상 3회/, "about section should separate creative results");
  assert.match(html, /국제AI영화제 37개 공식 선정·수상/, "film festival count should be current");
  assert.doesNotMatch(html, /30여 개/, "outdated film festival count should be removed");
  assert.doesNotMatch(html, /24\+/, "duplicated AI film count metric should be removed");
  assert.doesNotMatch(html, /AI영화 선정·수상/, "duplicated AI film metric label should be removed");
  assert.match(css, /word-break:\s*keep-all/, "Korean words should not break awkwardly");
  assert.match(css, /\.metric strong[\s\S]*white-space:\s*nowrap/, "metric number should stay on one line");
});

test("homepage includes the published book covers and lecture institutions", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const bookAssets = [
    "book-forty.jpg",
    "book-second-life.jpg",
    "book-between-beyond.jpg",
    "book-self-growth.jpg",
    "book-different-life.jpg",
    "book-movie.jpg",
    "book-growth-school.jpg",
    "book-thunder.jpg",
    "book-living-well.jpg",
    "book-ai-literacy.jpg",
    "book-first-words-our-stories.png",
    "book-crunch.jpg",
    "book-coloring.jpg",
    "book-ai-agent.jpg",
    "book-author-debut.jpg",
    "book-genspark.jpg",
    "book-rainy-bookstore.jpg",
    "book-seaside-village-coloring.jpg",
    "book-everyday-happiness.png",
    "book-caregiver-ai-instructor.png",
    "book-senior-smartphone.png",
    "book-raindrop-wind.png",
    "book-hokkaido-solo.jpg",
  ];

  for (const asset of bookAssets) {
    assert.match(html, new RegExp(asset.replace(".", "\\.")), `missing book asset: ${asset}`);
    assert.equal(existsSync(join(root, "assets", asset)), true, `book asset should exist: ${asset}`);
  }

  for (const institution of [
    "따능스쿨",
    "AI아티스트 클럽",
    "한국안광학산업진흥원",
    "안양시 베이비부머지원센터",
    "디지털융합교육원",
    "한국기술교육대학교 능력개발원",
    "스마트도시협회",
    "연암대학교",
    "상명대학교",
    "메트로경제",
    "부산관광공사",
    "아산시 평생학습관",
    "군산대학교 평생교육원",
    "동구여자중학교",
    "강원대학교 삼척캠퍼스",
    "전북특별자치도 간호사회",
    "전주 양지노인복지관",
    "전북서남상공회의소",
    "경기대학교 미디어영상학과",
    "국립순천대학교 법학과",
  ]) {
    assert.match(html, new RegExp(institution), `missing institution: ${institution}`);
  }

  assert.match(
    html,
    /공공기관·대학·평생학습기관에서 AI 실습과 콘텐츠 창작 강의를 진행 또는 협력했습니다\./,
    "institution section should explain lecture evidence",
  );
  for (const [institution, topic] of [
    ["연암대학교", "따능AI활용"],
    ["메트로경제", "따능AI활용"],
    ["군산대학교 평생교육원", "생성형AI활용 출판"],
    ["동구여자중학교", "AI리터러시와 AI영상콘텐츠 창작"],
    ["한국기술교육대학교 능력개발원", "따능AI실습"],
    ["강원대학교 삼척캠퍼스", "따능AI실습"],
    ["스마트도시협회", "AI활용 업무효율화"],
    ["부산관광공사", "AI활용 업무효율화"],
    ["전북특별자치도 간호사회", "AI활용 홍보 콘텐츠 제작"],
    ["전주 양지노인복지관", "AI로 일상 업그레이드"],
    ["전북서남상공회의소", "소상공인 AI활용 홍보콘텐츠 제작"],
    ["경기대학교 미디어영상학과", "따능AI 활용 콘텐츠 제작 실습"],
    ["국립순천대학교 법학과", "따능AI 활용 콘텐츠 제작 실습"],
  ]) {
    assert.match(html, new RegExp(`<strong>${institution}</strong><em>${topic}</em>`), `${institution} should show its lecture topic`);
  }
  for (const topic of [
    "생성형 AI 실습",
    "AI아트 창작",
    "업무효율화",
    "AI출판",
    "AI활용 업무효율화",
  ]) {
    assert.match(html, new RegExp(topic), `missing institution topic: ${topic}`);
  }
});

test("every displayed book has a destination and recent lecture images open in full", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const bookSection = html.match(/<div class="book-grid"[\s\S]*?<\/div>/)?.[0];
  assert.ok(bookSection, "book grid should exist");
  assert.equal((bookSection.match(/<figure>/g) ?? []).length, 23);
  assert.equal((bookSection.match(/class="book-purchase"/g) ?? []).length, 23);
  assert.equal((bookSection.match(/<a class="book-purchase" href="https:\/\//g) ?? []).length, 23);
  assert.equal((bookSection.match(/에서 찾기/g) ?? []).length, 1, "only the unavailable Blurb product should use a shop search");
  assert.match(bookSection, /book-raindrop-wind\.png[\s\S]*?href="https:\/\/www\.yes24\.com\/product\/goods\/202468973"/, "new book should link to its product page");
  assert.match(bookSection, /book-hokkaido-solo\.jpg[\s\S]*?href="https:\/\/eumssam65342\.tistory\.com\/726"/, "Hokkaido book should link to the author's introduction");
  assert.match(bookSection, /book-first-words-our-stories\.png[\s\S]*?브런치스토리창작소 · 부크크 · 공저[\s\S]*?href="https:\/\/www\.ypbooks\.co\.kr\/books\/202602064848424066"/, "coauthored book should link to its product page");
  assert.match(html, /출간 도서 23권[\s\S]*출간한 책 전체/, "book section should show the complete published count");

  for (const asset of [
    "lecture-kangwon-sports.jpg",
    "lecture-nurses-session1.jpg",
    "lecture-nurses-session2.jpg",
    "lecture-yangji-session1.jpg",
    "lecture-yangji-session2.jpg",
    "lecture-yangji-session3.jpg",
    "lecture-yangji-session4.jpg",
  ]) {
    assert.equal(existsSync(join(root, "assets", asset)), true, `lecture image should exist: ${asset}`);
    assert.match(html, new RegExp(`href="assets/${asset.replace(".", "\\.")}"`), `lecture image should open in full: ${asset}`);
  }
});

test("AI digital tutor and Gunsan lecture photos appear in the compact latest list", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const gallery = html.match(/<section class="latest-lectures"[\s\S]*?<section class="intro-band"/)?.[0];
  assert.ok(gallery, "lecture gallery should exist");
  assert.match(gallery, /AI디지털튜터 양성과정/);
  assert.match(gallery, /군산대학교 평생교육원/);
  assert.match(gallery, /그림책·컬러링북 출판/);

  const assets = [
    "lecture-tutor-gwangju-0805.jpg",
    "lecture-tutor-konkuk-0807.jpg",
    "lecture-gunsan-week1.jpg",
    "lecture-gunsan-week2.jpg",
    "lecture-gunsan-week3.jpg",
    "lecture-gunsan-week4.jpg",
    "lecture-gunsan-week5.jpg",
    "lecture-gunsan-week5-results.jpg",
    "lecture-gunsan-week6.jpg",
    "lecture-gunsan-week6-results.jpg",
    "lecture-gunsan-week7.jpg",
    "lecture-gunsan-week7-results.jpg",
    "lecture-gunsan-week8.jpg",
    "lecture-gunsan-week8-results.jpg",
    "lecture-gunsan-week9.jpg",
    "lecture-gunsan-week10.jpg",
    "lecture-gunsan-week11.jpg",
    "lecture-gunsan-week12.jpg",
    "lecture-gunsan-week12-detail-1.jpg",
    "lecture-gunsan-week12-detail-7.jpg",
    "lecture-gunsan-week12-detail-8.jpg",
    "lecture-gunsan-week12-detail-9.jpg",
    "lecture-gunsan-week13.jpg",
    "lecture-gunsan-week13-detail-12.jpg",
    "lecture-gunsan-week13-detail-13.jpg",
    "lecture-gunsan-week13-detail-15.jpg",
    "lecture-gunsan-week13-detail-20.jpg",
    "lecture-gunsan-week14.jpg",
    "lecture-gunsan-week14-books.jpg",
    "lecture-nurses-session3.jpg",
    "lecture-nurses-session3-detail-7.jpg",
    "lecture-nurses-session3-detail-29.jpg",
    "lecture-nurses-session3-detail-35.jpg",
    "lecture-nurses-session3-detail-36.jpg",
    "lecture-koreatech-1117.jpg",
    "lecture-koreatech-1117-detail-6.jpg",
    "lecture-koreatech-1117-detail-24.jpg",
    "lecture-koreatech-1117-detail-27.jpg",
    "lecture-koreatech-1117-detail-43.jpg",
    "lecture-koreatech-1128.jpg",
    "lecture-koreatech-1128-detail-4.jpg",
    "lecture-koreatech-1128-detail-13.jpg",
    "lecture-koreatech-1128-detail-22.jpg",
    "lecture-koreatech-1128-detail-36.jpg",
    "lecture-nurses-session4.jpg",
    "lecture-nurses-session4-detail-12.jpg",
    "lecture-nurses-session4-detail-18.jpg",
    "lecture-nurses-session4-detail-20.jpg",
  ];
  for (const asset of assets) {
    assert.equal(existsSync(join(root, "assets", asset)), true, `lecture photo should exist: ${asset}`);
    assert.match(gallery, new RegExp(`href="assets/${asset.replace(".", "\\.")}"`), `lecture photo should open in full: ${asset}`);
  }
  assert.equal((gallery.match(/class="latest-lecture-item"/g) ?? []).length, 33);
  assert.doesNotMatch(gallery, /class="lecture-gallery-block"/);
  const institutionArea = html.match(/<section class="section institution-section"[\s\S]*?<div class="review-gallery-block"/)?.[0] ?? "";
  assert.doesNotMatch(institutionArea, /class="lecture-gallery-block"/, "lecture series should not remain below institutions");
});

test("latest lectures are chronological and every card links to the YouTube channel", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const css = readFileSync(join(root, "styles.css"), "utf8");
  const heroEnd = html.indexOf('</section>', html.indexOf('<section class="hero">'));
  const latestStart = html.indexOf('<section class="latest-lectures"');
  const metricsStart = html.indexOf('<section class="intro-band"');
  assert.ok(heroEnd < latestStart && latestStart < metricsStart, "latest lectures should sit between hero and metrics");
  const latest = html.slice(latestStart, metricsStart);
  const lowerGallery = html.match(/<div class="lecture-gallery-block"[\s\S]*?<div class="review-gallery-block"/)?.[0] ?? "";
  assert.match(latest, /<h3>AI로 우리 가게 알리기<\/h3>/);
  assert.match(latest, /href="https:\/\/blog\.naver\.com\/ein30\/224495596528"/);
  assert.match(latest, /href="https:\/\/eumssam65342\.tistory\.com\/707"/);
  assert.match(html, /<time datetime="2026-11-25">2026\.11\.25<\/time>/);
  for (const asset of ["lecture-kangwon-sports.jpg", "lecture-nurses-session1.jpg", "lecture-nurses-session2.jpg", "lecture-yangji-session1.jpg", "lecture-yangji-session2.jpg", "lecture-yangji-session3.jpg", "lecture-yangji-session4.jpg"]) {
    assert.match(latest, new RegExp(`href="assets/${asset.replace(".", "\\.")}"`), `${asset} should move to latest lectures`);
    assert.doesNotMatch(lowerGallery, new RegExp(`assets/${asset.replace(".", "\\.")}`), `${asset} should not be duplicated below`);
  }
  const cards = latest.match(/<article class="latest-lecture-item">[\s\S]*?<\/article>/g) ?? [];
  assert.equal(cards.length, 33);
  const visibleLectures = latest.match(/<div class="latest-lecture-list">([\s\S]*?)<\/div>\s*<details class="latest-lecture-more">/)?.[1];
  const olderLectures = latest.match(/<details class="latest-lecture-more">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(visibleLectures, "recent lectures should have their own grid");
  assert.ok(olderLectures, "older lectures should be inside a native disclosure");
  assert.equal((visibleLectures.match(/class="latest-lecture-item"/g) ?? []).length, 6);
  assert.equal((olderLectures.match(/class="latest-lecture-item"/g) ?? []).length, 27);
  assert.match(olderLectures, /<summary>[\s\S]*지난 강의 더 보기[\s\S]*지난 강의 접기[\s\S]*<\/summary>/);
  assert.doesNotMatch(latest, /<details class="latest-lecture-more" open/);
  assert.match(cards[0], /<time datetime="2026-12-16">2026\.12\.16<\/time>/);
  assert.match(cards[0], /국립순천대학교 법학과/);
  assert.match(cards[0], /따능AI로 만나는 K-컬처와 전통문화/);
  assert.match(cards[0], /AI 활용 및 지적재산권 특강/);
  assert.match(cards[0], /href="https:\/\/blog\.naver\.com\/ein30\/224524212372"/);
  assert.match(cards[0], /href="https:\/\/eumssam65342\.tistory\.com\/741"/);
  assert.match(cards[0], /href="https:\/\/kimboyeon-eum\.blogspot\.com\/2026\/12\/ai-k-ai-ai\.html"/);
  for (const asset of ["lecture-sunchon-law-1216.jpg", "lecture-sunchon-law-1216-detail-13.jpg", "lecture-sunchon-law-1216-detail-25.jpg"]) {
    assert.match(cards[0], new RegExp(`assets/${asset.replace(".", "\\.")}`));
    assert.equal(existsSync(join(root, "assets", asset)), true);
  }
  assert.match(cards[1], /<time datetime="2026-12-10">2026\.12\.10<\/time>/);
  assert.match(cards[1], /군산대학교 평생교육원/);
  assert.match(cards[1], /14주차 출판기념회/);
  assert.match(cards[1], /href="https:\/\/blog\.naver\.com\/ein30\/224516586901"/);
  assert.match(cards[1], /href="https:\/\/eumssam65342\.tistory\.com\/736"/);
  assert.match(cards[1], /href="https:\/\/kimboyeon-eum\.blogspot\.com\/2026\/12\/gpt-70-4-ai-14\.html"/);
  assert.equal((cards[1].match(/class="latest-lecture-extra-photos"/g) ?? []).length, 1);
  assert.match(cards[2], /<time datetime="2026-12-03">2026\.12\.03<\/time>/);
  assert.match(cards[2], /13주차 강의/);
  assert.match(cards[2], /href="https:\/\/blog\.naver\.com\/ein30\/224510423496"/);
  assert.match(cards[2], /href="https:\/\/eumssam65342\.tistory\.com\/729"/);
  assert.match(cards[2], /href="https:\/\/kimboyeon-eum\.blogspot\.com\/2026\/12\/ai-ai-13\.html"/);
  assert.match(cards[3], /<time datetime="2026-12-02">2026\.12\.02<\/time>/);
  assert.match(cards[3], /따능 클래스룸 앱 체험/);
  assert.match(cards[3], /href="https:\/\/blog\.naver\.com\/ein30\/224508091860"/);
  assert.match(cards[3], /href="https:\/\/eumssam65342\.tistory\.com\/725"/);
  assert.match(cards[3], /href="https:\/\/kimboyeon-eum\.blogspot\.com\/2026\/12\/ai-ai-4\.html"/);
  assert.match(cards[3], /href="assets\/lecture-nurses-session4\.mp4"/);
  assert.equal(existsSync(join(root, "assets", "lecture-nurses-session4.mp4")), true);
  assert.equal((cards[3].match(/class="latest-lecture-extra-photos"/g) ?? []).length, 1);
  assert.match(cards[4], /<time datetime="2026-11-28">2026\.11\.28<\/time>/);
  assert.match(cards[4], /따능AI로 바로 써먹는 결과물까지/);
  assert.match(cards[4], /href="https:\/\/blog\.naver\.com\/ein30\/224506078766"/);
  assert.match(cards[4], /href="https:\/\/eumssam65342\.tistory\.com\/721"/);
  assert.match(cards[4], /href="https:\/\/kimboyeon-eum\.blogspot\.com\/2026\/12\/ai-ai-quick-answer-2026-11-28-ai-ai-ai\.html"/);
  assert.match(cards[5], /<time datetime="2026-11-27">2026\.11\.27<\/time>/);
  assert.match(cards[5], /href="https:\/\/blog\.naver\.com\/ein30\/224499223228"/);
  assert.match(cards[5], /href="https:\/\/eumssam65342\.tistory\.com\/716"/);
  assert.match(olderLectures, /<time datetime="2026-11-26">2026\.11\.26<\/time>/);
  assert.match(olderLectures, /href="https:\/\/blog\.naver\.com\/ein30\/224498130800"/);
  assert.match(olderLectures, /<time datetime="2026-11-25">2026\.11\.25<\/time>/);
  const koreatech = cards.find((card) => card.includes('<time datetime="2026-11-17">'));
  assert.ok(koreatech, "Koreatech lecture should appear on November 17");
  assert.match(koreatech, /김보연 협력강사/);
  assert.match(koreatech, /href="https:\/\/blog\.naver\.com\/ein30\/224487035085"/);
  assert.equal((koreatech.match(/lecture-koreatech-1117-detail-/g) ?? []).length, 8);
  for (const card of cards) {
    assert.match(card, /href="https:\/\/www\.youtube\.com\/@eum_aiartnmedia"/);
  }
  const dates = [...latest.matchAll(/<time datetime="(\d{4}-\d{2}-\d{2})">/g)].map((match) => match[1]);
  assert.deepEqual(dates, [...dates].sort().reverse());
  assert.match(latest, /href="https:\/\/eumssam65342\.tistory\.com\/701"/);
  assert.match(latest, /href="https:\/\/eumssam65342\.tistory\.com\/418"/);
  assert.match(latest, /href="https:\/\/blog\.naver\.com\/ein30\/224489872731"/);
  assert.match(latest, /href="https:\/\/blog\.naver\.com\/ein30\/224482385632"/);
  assert.equal(existsSync(join(root, "assets", "lecture-jeonbuk-southwest-chamber-1125.jpg")), true);
  assert.match(css, /\.latest-lecture-item img[\s\S]*aspect-ratio:\s*4 \/ 5/);
  assert.match(css, /\.latest-lecture-list[\s\S]*grid-template-columns:\s*repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(css, /\.latest-lecture-extra-photos[\s\S]*grid-template-columns:\s*repeat\(4, minmax\(0, 1fr\)\)/);
  assert.match(css, /\.latest-lecture-more\[open\] \.latest-lecture-more-close/);
});

test("homepage includes updated lecture details, icons, form CTA, and institution logo assets", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const css = readFileSync(join(root, "styles.css"), "utf8");

  for (const text of [
    "강의기간 : 원데이~8주",
    "주 대상: 성인·중장년",
    "기관 맞춤 가능: 공공기관·평생학습기관·기업",
    "업무효율화와 자동화",
    "소상공인 마케팅",
    "브랜드 이미지와 캐릭터, 로고",
    "그림책, 컬러링북, 자서전",
    "AI영화 제작 및 시나리오 창작",
    "기관 맞춤 가능 주제",
    "기관 강의 문의하기",
    "https://forms.gle/mHuHnCKQ2qnffuE79",
  ]) {
    assert.match(html, new RegExp(text), `missing lecture update: ${text}`);
  }

  assert.match(
    html,
    /<nav class="nav-links"[\s\S]*<a href="https:\/\/forms\.gle\/mHuHnCKQ2qnffuE79"[^>]*>기관 강의 문의하기<\/a>/,
    "header should include unified inquiry menu",
  );
  assert.match(
    html,
    /<div class="lecture-meta"[\s\S]*<a class="lecture-form-link" href="https:\/\/forms\.gle\/mHuHnCKQ2qnffuE79"[^>]*>기관 강의 문의하기<\/a>/,
    "lecture meta should include unified inquiry link",
  );
  assert.doesNotMatch(html, /구글폼문의|구글폼으로 문의하기|>강의 문의</, "mixed inquiry labels should be removed");

  for (const icon of ["⚡", "🤖", "📈", "🎨", "📚", "🎬"]) {
    assert.match(html, new RegExp(icon), `missing icon: ${icon}`);
  }

  for (const asset of [
    "institution-ttaneng.png",
    "institution-ai-artist-club.jpg",
    "institution-koia.png",
    "institution-anyang-babyboomer.png",
    "institution-digital-convergence.jpeg",
    "institution-koreatech.png",
    "institution-smartcity.png",
    "institution-yonam.png",
    "institution-sangmyung-ci.png",
    "institution-metro.png",
    "institution-bto.png",
    "institution-asan.png",
    "institution-gunsan.png",
    "institution-donggu-girls-school.png",
    "institution-kangwon.webp",
    "institution-jbnurse.png",
    "institution-yangji.png",
    "institution-jeonbuk-southwest-chamber.png",
    "institution-kyonggi.png",
    "institution-sunchon.png",
  ]) {
    assert.match(html, new RegExp(`assets/${asset}`), `missing institution logo reference: ${asset}`);
    assert.equal(existsSync(join(root, "assets", asset)), true, `institution logo should exist: ${asset}`);
  }

  assert.doesNotMatch(html, /institution-no-logo/, "all institution cards should display a logo");

  assert.match(css, /\.lecture-meta/, "lecture meta styles should exist");
  assert.match(css, /\.institution-logo/, "institution logo styles should exist");
});

test("homepage includes a collapsible representative lecture example", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const css = readFileSync(join(root, "styles.css"), "utf8");
  const js = readFileSync(join(root, "script.js"), "utf8");

  assert.match(
    html,
    /<button class="lecture-example-toggle" type="button" aria-expanded="false" aria-controls="lecture-example">대표강의 예시<\/button>[\s\S]*<span>🗓️ 원데이~8주<\/span>/,
    "representative lecture button should appear before one-day to eight-week chip",
  );
  assert.match(
    html,
    /<div class="lecture-example-panel" id="lecture-example" hidden>/,
    "representative lecture panel should start collapsed",
  );

  for (const text of [
    "보는 AI에서 만드는 AI로",
    "내 손으로 이미지·영상·책을 완성하다",
    "강의 안에서 이미지·짧은 영상·전자책 아이디어 중 하나를 완성하는 실습형 과정",
    "공공도서관·평생학습관",
    "2시간 특강",
    "4주 과정",
    "10년차 요양보호사에서 AI강사·창작가가 된 김보연",
    "AI 아트 공모전 3회 수상",
    "대상 인원·희망 일정·강의 목적을 알려주시면 기관 맞춤 구성으로 제안드립니다.",
  ]) {
    assert.match(html, new RegExp(text), `missing representative lecture text: ${text}`);
  }

  assert.match(css, /\.lecture-example-panel/, "lecture example panel styles should exist");
  assert.match(js, /lectureExampleToggle/, "lecture example toggle script should exist");
  assert.match(js, /aria-expanded/, "toggle script should update aria-expanded");
});

test("homepage hero focuses on the primary lecture offer", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const css = readFileSync(join(root, "styles.css"), "utf8");

  assert.match(html, /<h1>생성형AI를 활용해 <span class="hero-highlight">일상과 업무의 실질적 변화와 성장<\/span>을 돕습니다\.<\/h1>/, "hero should highlight the requested phrase");
  assert.match(css, /\.hero-highlight\s*\{\s*color:\s*#f7c548;/, "highlighted headline should use the existing yellow accent");
  assert.match(html, /AI가 처음인 성인·중장년도 자신의 이야기로 이미지와 영상, 책이라는 손에 쥐는 결과물을 얻도록 돕습니다\./, "hero intro should match the requested copy");
  assert.doesNotMatch(html, /class="hero-outcome"/, "old hero subheading should be removed");
  assert.match(html, /<a class="button primary hero-primary-cta" href="https:\/\/forms\.gle\/mHuHnCKQ2qnffuE79"[^>]*>기관 강의 문의하기<\/a>/, "hero primary CTA should link to form");
  assert.match(css, /\.hero-primary-cta/, "hero primary CTA should have distinct emphasis styles");
  assert.match(css, /font-size:\s*3\.65rem/, "new hero title should use a restrained display size");
  assert.match(css, /\.hero\s*\{[\s\S]*?min-height:\s*calc\(100svh - 252px\)/, "hero should leave room for the latest lecture section");
  assert.match(css, /@media \(max-width: 1000px\)[\s\S]*?\.profile-panel\s*\{\s*display:\s*none;/, "narrow hero should keep the latest lecture in view");
});

test("homepage expands AI art gallery and award history", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const css = readFileSync(join(root, "styles.css"), "utf8");

  for (const asset of [
    "art-we.jpg",
    "art-love.jpg",
    "art-fan.jpg",
    "art-present.jpg",
    "art-curiosity-window.jpg",
    "art-new-path.jpg",
  ]) {
    assert.match(html, new RegExp(`assets/${asset}`), `missing added art asset: ${asset}`);
    assert.equal(existsSync(join(root, "assets", asset)), true, `added art asset should exist: ${asset}`);
  }

  assert.doesNotMatch(html, /art-curiosity-window\.mp4/, "exhibition video should be replaced by the still image");
  assert.match(html, /Art Symphony Kawasaki 2026 · The Voice of Artists/, "Kawasaki exhibition should be listed");
  assert.match(html, /AI아트 수상 및 전시 이력/, "art history should cover awards and exhibitions");

  for (const text of [
    "2025.02 · 글로벌 AI아트 공모전",
    "은상 · Where am I",
    "2025.11 · 제20회 일본 대판(오사카) 공모전",
    "우수상 · Small Wind Big Hope",
    "2026.06 · 제25회 한국미술대전 입상",
    "우수상1: Harmony · 입선4: 어울림, Love, We, 완벽한 쉼",
    "김보_連(연, 잇닿다)",
    "dream &amp; DREAM",
    "AI 콘텐츠 페스티벌 2025",
    "제26회 올해의 작가 100인 초대전",
    "제25회 한국미술대전 입상자 전시회",
    "따능스쿨 AI아트 전문가 과정",
  ]) {
    assert.match(html, new RegExp(text.replace(/[()]/g, "\\$&")), `missing art award text: ${text}`);
  }

  assert.doesNotMatch(html, /한국-스웨덴 수교 60주년 명작 초대전/, "canceled exhibition should not be presented as completed");

  assert.match(css, /\.art-awards/, "art awards styles should exist");
  assert.match(
    css,
    /\.feature-art img[\s\S]*object-fit:\s*contain/,
    "We feel each other feature image should be fully visible",
  );
});

test("The Last Lie film award is shown with its certificate", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const css = readFileSync(join(root, "styles.css"), "utf8");
  const film = html.match(/<section class="section film-section"[\s\S]*?<section class="section timeline-section"/)?.[0];
  assert.ok(film, "film section should exist");
  assert.match(film, /The Last Lie · 해외 AI영화 부문 3위/);
  assert.match(film, /2026 Global Independent Film Festival of India · 3rd Best AI Film - Foreign/);
  assert.match(film, /href="assets\/award-giffi-the-last-lie-2026\.jpg"/);
  assert.match(film, /src="assets\/award-giffi-the-last-lie-2026\.jpg"/);
  assert.equal(existsSync(join(root, "assets", "award-giffi-the-last-lie-2026.jpg")), true);
  assert.match(css, /\.film-award/);
});

test("homepage includes compact clickable lecture reviews below institutions", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const css = readFileSync(join(root, "styles.css"), "utf8");

  assert.match(html, /<h3>강의후기<\/h3>/, "lecture review heading should exist");
  assert.match(html, /이미지를 클릭하면 크게 볼 수 있습니다\./, "review helper text should explain click-to-enlarge behavior");

  for (const asset of [
    "review-survey-01.png",
    "review-survey-02.png",
    "review-kakao-ai-class.png",
    "review-blog-comment.png",
    "review-kakao-video-class.jpg",
  ]) {
    assert.match(
      html,
      new RegExp(`<a href="assets/${asset.replace(".", "\\.")}"[^>]*>[\\s\\S]*<img src="assets/${asset.replace(".", "\\.")}"`),
      `review thumbnail should link to full image: ${asset}`,
    );
    assert.equal(existsSync(join(root, "assets", asset)), true, `review asset should exist: ${asset}`);
  }

  assert.match(css, /\.review-gallery[\s\S]*grid-template-columns:\s*repeat\(5,\s*1fr\)/, "review thumbnails should be compact and even");
  assert.match(css, /\.review-gallery img[\s\S]*aspect-ratio:\s*4 \/ 3/, "review thumbnails should have uniform dimensions");
});

test("homepage includes GEO metadata, crawl files, and external evidence links", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const css = readFileSync(join(root, "styles.css"), "utf8");
  const robots = readFileSync(join(root, "robots.txt"), "utf8");
  const llms = readFileSync(join(root, "llms.txt"), "utf8");
  const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
  const searchDescription = "생성형AI를 활용해 일상과 업무의 실질적 변화와 성장을 돕는 강사";

  for (const name of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    assert.match(html, new RegExp(`${name}\\s+content="${searchDescription}"`));
  }

  for (const text of [
    '"@type": "FAQPage"',
    '"@type": "Service"',
    '"@type": "Offer"',
    '"dateModified": "2026-11-06"',
    "보도자료",
  ]) {
    assert.match(html, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `missing GEO metadata: ${text}`);
  }

  for (const bot of [
    "GPTBot",
    "ChatGPT-User",
    "ClaudeBot",
    "anthropic-ai",
    "PerplexityBot",
    "Google-Extended",
    "Bytespider",
  ]) {
    assert.match(robots, new RegExp(`User-agent: ${bot}`), `robots.txt should mention ${bot}`);
  }

  assert.match(llms, /# 김보연 이음/);
  assert.match(llms, /성인·중장년/);
  assert.match(html, /<link rel="canonical" href="https:\/\/kimboyeon-eum\.com\/" \/>/);
  assert.match(html, /<meta property="og:url" content="https:\/\/kimboyeon-eum\.com\/" \/>/);
  assert.match(robots, /Sitemap: https:\/\/kimboyeon-eum\.com\/sitemap\.xml/);
  assert.match(robots, /User-agent: Yeti\s+Allow: \//, "Naver Yeti should be allowed explicitly");
  assert.match(sitemap, /<loc>https:\/\/kimboyeon-eum\.com\/<\/loc>/);
  assert.match(sitemap, /<lastmod>2026-11-06<\/lastmod>/);
  assert.match(llms, /\[홈\]\(https:\/\/kimboyeon-eum\.com\/\)/);
  assert.match(llms, /출간 도서 23권/);
  for (const content of [html, robots, llms, sitemap]) {
    assert.doesNotMatch(content, /kim-boyeon-homepage\.vercel\.app/, "old domain should not remain in metadata or crawl files");
  }
  const structuredData = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(structuredData, "structured data should exist");
  assert.equal(JSON.parse(structuredData)["@graph"][0].url, "https://kimboyeon-eum.com/");
  assert.equal(JSON.parse(structuredData)["@graph"].find((entry) => entry["@type"] === "WebPage").description, searchDescription);
  assert.match(css, /\.press-grid/, "external evidence cards should have styles");
  assert.match(css, /\.press-meta/, "press source and date should have styles");
  assert.equal((html.match(/<span>파이낸스투데이<\/span>/g) || []).length, 4, "each article should show its publisher");
  assert.equal((html.match(/<span>AI강사신문<\/span>/g) || []).length, 3, "new articles should show their publisher");

  const pressStart = html.indexOf('<section class="section press-section"');
  const reviewStart = html.indexOf('<section class="section review-section"');
  const press = html.slice(pressStart, reviewStart);
  assert.ok(pressStart > html.indexOf('<section class="section institution-section"'), "press should follow institutions");
  assert.ok(reviewStart > pressStart, "press should appear immediately before reviews");
  const pressDates = [...press.matchAll(/<time datetime="(\d{4}-\d{2}-\d{2})">/g)].map((match) => match[1]);
  assert.deepEqual(pressDates, [...pressDates].sort().reverse(), "press should be newest first");
  assert.match(press, /href="https:\/\/kimboyeon-eum\.blogspot\.com\/2026\/12\/ai-k-ai-ai\.html"/);
  assert.match(press, /<time datetime="2026-12-25">2026\.12\.25<\/time><span>구글 블로거 · 강의 기록<\/span>/);
  assert.match(press, /href="https:\/\/eumssam65342\.tistory\.com\/741"/);
  assert.match(press, /<time datetime="2026-12-20">2026\.12\.20<\/time><span>티스토리 · 강의 기록<\/span>/);
  assert.match(press, /href="https:\/\/blog\.naver\.com\/ein30\/224524212372"/);
  assert.match(press, /<time datetime="2026-12-20">2026\.12\.20<\/time><span>네이버 블로그 · 강의 기록<\/span>/);
  assert.match(press, /따능AI로 만나는 K-컬처와 전통문화｜순천대 법학과 AI 활용 및 지적재산권 특강 후기/);
  assert.match(press, /href="https:\/\/eumssam65342\.tistory\.com\/736"/);
  assert.match(press, /<time datetime="2026-12-15">2026\.12\.15<\/time><span>티스토리 · 강의 기록<\/span>/);
  assert.match(press, /href="https:\/\/kimboyeon-eum\.blogspot\.com\/2026\/12\/gpt-70-4-ai-14\.html"/);
  assert.match(press, /<time datetime="2026-12-14">2026\.12\.14<\/time><span>구글 블로거 · 강의 기록<\/span>/);
  for (const [id, date, title] of [
    ["622329", "2026-12-15", "군산대 평생교육원, AI 그림책·컬러링북 전원 출간"],
    ["620969", "2026-12-14", "경기대 미디어영상학과, 한국형 통합 AI 플랫폼 따능AI"],
    ["615307", "2026-12-08", "김보연 생성형AI강사, “간호사 캐릭터부터 홍보물까지 따능AI로 뚝딱”"],
  ]) {
    assert.match(press, new RegExp(`href="https://www\\.aigangsanews\\.com/news/${id}"`));
    assert.match(press, new RegExp(`<time datetime="${date}">`));
    assert.ok(press.includes(title));
  }

  for (const articleId of ["382638", "381193", "383175", "377164"]) {
    assert.match(
      html,
      new RegExp(`https://www\\.fntoday\\.co\\.kr/news/articleView\\.html\\?idxno=${articleId}`),
      `missing external article link ${articleId}`,
    );
    assert.match(llms, new RegExp(`idxno=${articleId}`), `llms.txt should include article ${articleId}`);
  }

  for (const [date, title] of [
    ["2026-04-19", "AI영화감독 김보연 ‘The Last Lie’, 방콕 영화제 2026 수상작 선정"],
    ["2026-03-31", "디지털융합교육원 김보연 강사 초청 생성형 AI 시대 맞춘 'POD 출판' 실전 강의 진행"],
    ["2026-04-27", "[김진선 人터뷰] POD 출판 기획자며 전문 강사, AI강사사관학교 앰베서더 김보연 강사의 ‘기록하는 삶’이 전하는 울림"],
    ["2026-02-11", "AI강사사관학교, 강남 앙트레블서 '앰배서더 위촉식' 개최"],
  ]) {
    assert.match(html, new RegExp(`<time datetime="${date}">`), `article date ${date} should be visible`);
    assert.ok(html.includes(title), `article title should match its source: ${title}`);
  }
});
