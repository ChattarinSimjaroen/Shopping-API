export class AppError extends Error {
    constructor(
        public code: string,
        public status: number,
        message: string,
        public details?: unknown,
    ) {
        super(message);
    }
}

export const Errors = {
    BadRequest: (msg = 'Bad Request', details?: unknown) =>
        new AppError('BAD_REQUEST', 400, msg, details),
    NotFound: (msg = 'Not Found', details?: unknown) =>
        new AppError('NOT_FOUND', 404, msg, details),
    Conflict: (msg = 'Conflict', details?: unknown) =>
        new AppError('CONFLICT', 409, msg, details),
    Unauthorized: (msg = 'Unauthorized', details?: unknown) =>
        new AppError('UNAUTHORIZED', 401, msg, details),
    Internal: (msg = 'Internal Error', details?: unknown) =>
        new AppError('INTERNAL', 500, msg, details),
    Forbidden: (msg = 'Forbidden', details?: unknown) =>
        new AppError('FORBIDDEN', 403, msg, details),
}