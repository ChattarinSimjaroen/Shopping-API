import { Elysia } from 'elysia';
import { AppError } from '../shared/http/error';
import { fail } from '../shared/http/response';


export const errorPlugin = new Elysia({ name: 'error' })
    .error({
		AppError
	})
    .onError({ as: 'global'}, ({ code, error }) => {
        if (code === 'VALIDATION') {
            const body = fail('BAD_REQUEST', error?.customError ?? 'Validation Error');
            return Response.json(body, { status: 400 });
        }

        if (error instanceof AppError) {
            const body = fail(error.code, error.message, error.details);
            return Response.json(body, { status: error.status });
        }

        const body = fail('INTERNAL', 'Internal Server Error')
        return Response.json(body, { status: 500 });
    });