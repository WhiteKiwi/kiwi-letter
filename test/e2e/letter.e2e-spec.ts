import { Test } from '@nestjs/testing';
import * as request from 'supertest';
import { RedisService } from '../../src/core';
import { LetterController } from '../../src/modules/letter/letter.controller';
import { LetterService } from '../../src/modules/letter/letter.service';
import { TemplateBuilder } from '../../src/modules/letter/template.builder';

describe('Letter HTTP routes', () => {
	it('rejects missing codes without reading or creating letters', async () => {
		const letters = { getLetters: jest.fn(), createLetter: jest.fn() };
		const redis = { get: jest.fn() };
		const moduleRef = await Test.createTestingModule({
			controllers: [LetterController],
			providers: [
				TemplateBuilder,
				{ provide: LetterService, useValue: letters },
				{ provide: RedisService, useValue: redis },
			],
		}).compile();
		const app = moduleRef.createNestApplication();
		try {
			await app.init();
			const server = request(app.getHttpServer());
			await server.get('/').expect(200, 'Invalid code parameter');
			await server.post('/').send({}).expect(302).expect('Location', '/');
			expect(letters.getLetters).not.toHaveBeenCalled();
			expect(letters.createLetter).not.toHaveBeenCalled();
			expect(redis.get).not.toHaveBeenCalled();
		} finally {
			await app.close();
		}
	});
});
