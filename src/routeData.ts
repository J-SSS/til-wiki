/**
 * Starlight 라우트 미들웨어: LNB를 현재 영역(CS / Finance)의 분류만 남기고 걸러 낸다.
 * 이전·다음 문서 링크도 다른 영역으로 넘어가면 숨긴다.
 */
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { categories, areaOfPath } from './data/categories.mjs';

export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	const area = areaOfPath(context.url.pathname);
	const labels = new Set(categories.filter((c) => c.area === area).map((c) => c.label));

	route.sidebar = route.sidebar.filter((e) => e.type !== 'group' || labels.has(e.label));

	const { prev, next } = route.pagination;
	if (prev && areaOfPath(prev.href) !== area) route.pagination.prev = undefined;
	if (next && areaOfPath(next.href) !== area) route.pagination.next = undefined;
});
