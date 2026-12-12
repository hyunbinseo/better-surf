export default defineContentScript({
	matches: [
		'https://www.youtube.com/shorts/*',
		'https://youtube.com/shorts/*', //
	],
	runAt: 'document_start',
	main: () => {
		// https://youtube.com/shorts/RZ5OtdsXBsg
		const pattern = new URLPattern({ pathname: '/shorts/:id' });
		const match = pattern.exec(window.location.href);
		if (!match) return;

		const { id } = match.pathname.groups;

		// YouTube may redirect `/watch` back to `/shorts`,
		// e.g. 303 for ~1 in 20 cookieless `curl` requests.
		const key = `better-surf:youtube-shorts:${id}`;
		if (sessionStorage.getItem(key)) {
			sessionStorage.removeItem(key);
			return;
		}

		if (!window.confirm('Watch in normal player?')) return;
		sessionStorage.setItem(key, '1');
		window.location.href = `https://www.youtube.com/watch?v=${id}`;
	},
});
