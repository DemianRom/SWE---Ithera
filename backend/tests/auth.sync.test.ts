import { syncUserToLocal } from '../src/domain/auth/auth.service';
import { supabaseAdmin } from '../src/infrastructure/db/supabase.client';

jest.mock('../src/infrastructure/db/supabase.client', () => ({
  supabaseAuth: {},
  supabaseAdmin: { auth: { getUser: jest.fn() }, from: jest.fn() },
}));
jest.mock('../src/config/env', () => ({ env: { FRONTEND_URL: 'http://localhost:5175' } }));

const admin = supabaseAdmin as unknown as { auth: { getUser: jest.Mock }; from: jest.Mock };

beforeEach(() => {
  jest.resetAllMocks();
  admin.auth.getUser.mockResolvedValue({ data: { user: { id: 'auth-1', email: 'ana@example.test', user_metadata: { full_name: 'Ana' }, app_metadata: { provider: 'google' } } }, error: null });
});

test('recupera el perfil correcto cuando dos solicitudes lo crean a la vez', async () => {
  const profile = { id_usuario: 7, auth_user_id: 'auth-1', nombre: 'Ana' };
  const lookup = jest.fn().mockResolvedValueOnce({ data: null, error: null }).mockResolvedValueOnce({ data: profile, error: null });
  const eq = jest.fn().mockReturnValue({ maybeSingle: lookup });
  admin.from.mockReturnValue({ select: jest.fn().mockReturnValue({ eq }), insert: jest.fn().mockReturnValue({ select: () => ({ single: async () => ({ data: null, error: { code: '23505', message: 'duplicate' } }) }) }) });
  expect(await syncUserToLocal('token')).toEqual({ data: profile, error: null });
  expect(eq).toHaveBeenLastCalledWith('auth_user_id', 'auth-1');
});

test('conserva el error si el conflicto pertenece a otra cuenta', async () => {
  const lookup = jest.fn().mockResolvedValue({ data: null, error: null });
  const conflict = { code: '23505', message: 'duplicate email' };
  admin.from.mockReturnValue({ select: jest.fn().mockReturnValue({ eq: () => ({ maybeSingle: lookup }) }), insert: jest.fn().mockReturnValue({ select: () => ({ single: async () => ({ data: null, error: conflict }) }) }) });
  expect(await syncUserToLocal('token')).toEqual({ data: null, error: conflict });
});
