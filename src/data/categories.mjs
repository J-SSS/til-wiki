/**
 * 영역: LNB 상단 탭으로 전환한다. 영역마다 홈(마인드맵 + 분류 카드)이 있다.
 * 분류 label은 영역이 달라도 겹치지 않게 짓는다 (LNB 필터가 label로 영역을 구분).
 */
export const areas = [
	{ id: 'cs', label: 'CS', title: 'Computer Science', home: '/' },
	{ id: 'finance', label: 'Finance', title: 'Finance', home: '/finance/' },
];

/** 경로(예: '/finance/stock/per/')가 속한 영역 id. 금융 외에는 모두 CS */
export function areaOfPath(pathname) {
	return areas.find((a) => a.home !== '/' && pathname.startsWith(a.home))?.id ?? 'cs';
}

/**
 * 주제 분류 정의 (LNB · 홈 · 전체 문서 페이지가 모두 이 목록을 사용한다).
 * 새 분류를 추가하려면: 1) 여기에 항목 추가  2) src/content/docs/<dir>/index.md 생성
 *
 * glyph: 24x24 viewBox 기준 SVG 내부 요소 (stroke 방식, 색은 사용하는 곳에서 지정)
 *
 * @typedef {{ dir: string, label: string, glyph: string }} Subgroup
 * @typedef {{ dir: string, area: string, label: string, glyph: string, description: string, subgroups?: Subgroup[] }} Category
 * @type {Category[]}
 */
export const categories = [
	{
		dir: 'network',
		area: 'cs',
		label: 'Network',
		// 서로 연결된 세 노드
		glyph: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18.5" r="2.5"/><circle cx="19" cy="18.5" r="2.5"/><path d="M10.8 7.2 6.2 16.3M13.2 7.2l4.6 9.1M7.5 18.5h9"/>',
		description: 'OSI 7계층, TCP/IP, HTTP, DNS 등 통신의 원리',
	},
	{
		dir: 'os',
		area: 'cs',
		label: 'Operating System',
		// CPU 칩
		glyph: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.5"/><path d="M9.5 2v4M14.5 2v4M9.5 18v4M14.5 18v4M2 9.5h4M2 14.5h4M18 9.5h4M18 14.5h4"/>',
		description: '프로세스·스레드, 스케줄링, 메모리, 동기화',
	},
	{
		dir: 'data-structure',
		area: 'cs',
		label: 'Data Structure',
		// 계층형 트리
		glyph: '<rect x="9" y="2.5" width="6" height="5" rx="1"/><rect x="2.5" y="16.5" width="6" height="5" rx="1"/><rect x="15.5" y="16.5" width="6" height="5" rx="1"/><path d="M12 7.5V12M5.5 16.5V12h13v4.5"/>',
		description: '배열, 리스트, 스택·큐, 트리, 해시, 그래프',
	},
	{
		dir: 'algorithm',
		area: 'cs',
		label: 'Algorithm',
		// 정렬된 막대
		glyph: '<path d="M3 21h18"/><rect x="4" y="15" width="3" height="6" rx="0.5"/><rect x="10.5" y="10" width="3" height="11" rx="0.5"/><rect x="17" y="4" width="3" height="17" rx="0.5"/>',
		description: '정렬, 탐색, DP, 그리디, 그래프 알고리즘',
	},
	{
		dir: 'database',
		area: 'cs',
		label: 'Database',
		// 원통
		glyph: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
		description: '인덱스, 트랜잭션, 정규화, 격리 수준',
	},
	{
		dir: 'web',
		area: 'cs',
		label: 'Web',
		// 지구본
		glyph: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z"/>',
		description: '브라우저 동작, 보안(TLS), 인증, 웹 아키텍처',
	},
	{
		dir: 'java',
		area: 'cs',
		label: 'Java',
		// 커피잔
		glyph: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M17 10.5h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 2.5v3.5M12.5 2.5v3.5"/>',
		description: 'JVM, 메모리 모델, 언어 특성',
	},
	{
		dir: 'spring',
		area: 'cs',
		label: 'Spring',
		// 잎사귀
		glyph: '<path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15z"/><path d="M5 19l8.5-8.5"/>',
		description: 'IoC·DI, AOP, MVC, 트랜잭션 등 Spring 프레임워크',
	},
	{
		dir: 'ai',
		area: 'cs',
		label: 'AI',
		// 반짝이는 별(생성형 AI)
		glyph: '<path d="M10 3.5l1.6 4.4a3 3 0 0 0 1.8 1.8L17.8 11.3l-4.4 1.6a3 3 0 0 0-1.8 1.8L10 19.1l-1.6-4.4a3 3 0 0 0-1.8-1.8L2.2 11.3l4.4-1.6a3 3 0 0 0 1.8-1.8z"/><path d="M18.5 2.5v4M16.5 4.5h4"/>',
		description: 'LLM, 임베딩, RAG 등 AI 활용 기술',
	},
	{
		dir: 'troubleshooting',
		area: 'cs',
		label: 'Troubleshooting',
		// 벌레(버그)
		glyph: '<path d="M9 7.5V7a3 3 0 0 1 6 0v.5"/><rect x="7" y="7.5" width="10" height="13" rx="5"/><path d="M12 12v8.5M7 12.5H3.5M17 12.5h3.5M7.3 17l-3 1.5M16.7 17l3 1.5M7.3 8.5 4.5 6.5M16.7 8.5l2.8-2"/>',
		description: '장애·오류의 원인을 분석하고 해결한 사례',
	},
	{
		dir: 'finance/economics',
		area: 'finance',
		label: 'Economics',
		// 상승 추세 그래프
		glyph: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/><path d="M15 8h4v4"/>',
		description: '금리, 환율, 인플레이션, 경기 순환 등 경제 기초',
	},
	{
		dir: 'finance/stock',
		area: 'finance',
		label: 'Stock',
		// 캔들 차트
		glyph: '<path d="M7 3v4M7 15v6M17 3v6M17 17v4"/><rect x="5" y="7" width="4" height="8" rx="0.5"/><rect x="15" y="9" width="4" height="8" rx="0.5"/>',
		description: '주식 시장 구조, 가치 평가 지표, 배당',
	},
	{
		dir: 'finance/bond',
		area: 'finance',
		label: 'Bond',
		// 이자율이 적힌 증서
		glyph: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 15l6-6"/><circle cx="9.5" cy="9.5" r="1"/><circle cx="14.5" cy="14.5" r="1"/>',
		description: '채권 가격과 금리, 듀레이션, 신용 등급',
	},
	{
		dir: 'finance/accounting',
		area: 'finance',
		label: 'Accounting',
		// 계산기
		glyph: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><rect x="8" y="5.5" width="8" height="4" rx="0.5"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01"/>',
		description: '재무제표 읽기, 손익·현금흐름, 재무 비율',
	},
	{
		dir: 'finance/tax-pension',
		area: 'finance',
		label: 'Tax & Pension',
		// 영수증
		glyph: '<path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2z"/><path d="M9 7.5h6M9 11h6M9 14.5h4"/>',
		description: '소득세, 금융 소득 과세, 연금 제도',
	},
];

/** 분류 안내 페이지(Overview)의 파일 이름. 문서 수 집계와 전체 문서 목록에서 제외한다. */
export const META_PAGES = ['index'];

/** 콘텐츠 id(예: 'web', 'web/tls-handshake')가 분류 안내 페이지인지 판별 */
export function isMetaDoc(id) {
	const dirs = [
		...areas.map((a) => a.home.replace(/^\/|\/$/g, '')).filter(Boolean),
		...categories.flatMap((c) => [c.dir, ...(c.subgroups ?? []).map((s) => s.dir)]),
	];
	return dirs.includes(id) || META_PAGES.includes(id.split('/').pop());
}

/** LNB 링크(예: '/web/')가 분류 안내 페이지인지 판별 */
export function isMetaHref(href) {
	return isMetaDoc(href.replace(/^\/|\/$/g, ''));
}

/** glyph를 완성된 SVG 문자열로 감싼다 */
export function toSvg(glyph) {
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph}</svg>`;
}

/** Starlight sidebar(LNB) 설정으로 변환 */
export function toSidebar() {
	// 하위 그룹이 있는 분류도 폴더 전체를 autogenerate한다 (분류 바로 아래 문서가 빠지지 않게).
	// 하위 그룹 이름(폴더명)은 Sidebar.astro에서 subgroups의 label로 바꾼다.
	// 모든 영역의 분류를 넣고, 현재 영역이 아닌 분류는 src/routeData.ts에서 걸러 낸다.
	return categories.map((c) => ({ label: c.label, items: [{ autogenerate: { directory: c.dir } }] }));
}
