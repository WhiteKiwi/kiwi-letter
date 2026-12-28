import { TemplateBuilder } from './template.builder';

describe('TemplateBuilder', () => {
	const letter = {
		name: 'fixture-author',
		content: 'first-line\nsecond-line',
		createdAt: '2026-01-01',
		hidden: true,
		sended: false,
	};
	const template = new TemplateBuilder();

	it('hides both author and message on a private letter', () => {
		const page = template.build([letter], true);
		expect(page).toContain('비밀글입니다.');
		expect(page).not.toContain(letter.name);
		expect(page).not.toContain('first-line');
	});

	it('preserves line breaks for a visible letter', () => {
		const page = template.build([{ ...letter, hidden: false }], true);
		expect(page).toContain(letter.name);
		expect(page).toContain('first-line<br>second-line');
	});
});
