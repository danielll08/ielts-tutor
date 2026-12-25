export interface UserProfile {
  targetBand: number | null;
  examDate: string;
  level: 'beginner' | 'intermediate' | 'advanced' | null;
  focus: 'reading' | 'writing' | 'both' | null;
  dailyGoal: number;
  onboarded: boolean;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  salt: string;
  createdAt: string;
  avatarColor: string;
  profile: UserProfile;
  googleSub?: string;
  picture?: string;
  authProvider?: 'password' | 'google';
}

export type PublicUser = Omit<UserAccount, 'passwordHash' | 'salt' | 'googleSub'>;

const USERS_KEY = 'ielts_users';
const SESSION_KEY = 'ielts_session';
const TARGET_BAND_KEY = 'ielts_target_band';
const EXAM_DATE_KEY = 'ielts_exam_date';
const AUTH_EVENT = 'ielts-auth-change';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const AVATAR_COLORS = ['#2563eb', '#1d4ed8', '#1e40af', '#60a5fa', '#60a5fa', '#6b6b6b'];

const toPublic = (user: UserAccount): PublicUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
  avatarColor: user.avatarColor,
  profile: user.profile,
  ...(user.picture ? { picture: user.picture } : {}),
  ...(user.authProvider ? { authProvider: user.authProvider } : {}),
});

const notifyAuthChange = () => {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(AUTH_EVENT));
};

const readUsers = (): UserAccount[] => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as UserAccount[]) : [];
  } catch {
    return [];
  }
};

const writeUsers = (users: UserAccount[]) => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Storage may be unavailable (private mode or quota); the session simply won't persist.
  }
};

const readSession = (): { userId: string } | null => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { userId?: unknown };
    return typeof parsed?.userId === 'string' ? { userId: parsed.userId } : null;
  } catch {
    return null;
  }
};

const writeSession = (userId: string | null) => {
  try {
    if (userId) localStorage.setItem(SESSION_KEY, JSON.stringify({ userId }));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage failures; auth state stays in memory for this page.
  }
};

const readLegacyTargetBand = (): number | null => {
  try {
    const raw = localStorage.getItem(TARGET_BAND_KEY);
    if (!raw) return null;
    const value = Number(raw);
    return Number.isFinite(value) && value > 0 && value <= 9 ? value : null;
  } catch {
    return null;
  }
};

const readLegacyExamDate = (): string => {
  try {
    return localStorage.getItem(EXAM_DATE_KEY) || '';
  } catch {
    return '';
  }
};

const defaultProfile = (): UserProfile => ({
  targetBand: readLegacyTargetBand(),
  examDate: readLegacyExamDate(),
  level: null,
  focus: null,
  dailyGoal: 2,
  onboarded: false,
});

const requireSubtle = (): SubtleCrypto => {
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    throw new Error('Cần môi trường bảo mật để tạo tài khoản.');
  }
  return crypto.subtle;
};

const hashPassword = async (salt: string, password: string): Promise<string> => {
  const subtle = requireSubtle();
  const bytes = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
};

const randomHex = (byteLength: number): string => {
  if (typeof crypto === 'undefined' || typeof crypto.getRandomValues !== 'function') {
    throw new Error('Cần môi trường bảo mật để tạo tài khoản.');
  }
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
};

const makeId = (): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `user-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
};

export const getCurrentUser = (): PublicUser | null => {
  const session = readSession();
  if (!session) return null;
  const user = readUsers().find((entry) => entry.id === session.userId);
  return user ? toPublic(user) : null;
};

export const signUp = async ({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}): Promise<PublicUser> => {
  const cleanName = name.trim();
  if (cleanName.length < 2 || cleanName.length > 40) {
    throw new Error('Họ tên phải có từ 2 đến 40 ký tự.');
  }

  const cleanEmail = email.trim().toLowerCase();
  if (!EMAIL_PATTERN.test(cleanEmail)) {
    throw new Error('Vui lòng nhập địa chỉ email hợp lệ.');
  }

  if (password.length < 8) {
    throw new Error('Mật khẩu phải có ít nhất 8 ký tự.');
  }

  const users = readUsers();
  if (users.some((entry) => entry.email.toLowerCase() === cleanEmail)) {
    throw new Error('Đã có tài khoản sử dụng địa chỉ email này.');
  }

  const salt = randomHex(16);
  const passwordHash = await hashPassword(salt, password);

  const account: UserAccount = {
    id: makeId(),
    name: cleanName,
    email: cleanEmail,
    passwordHash,
    salt,
    createdAt: new Date().toISOString(),
    avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
    profile: defaultProfile(),
    authProvider: 'password',
  };

  writeUsers([...users, account]);
  writeSession(account.id);
  notifyAuthChange();
  return toPublic(account);
};

export const signInWithGoogle = (p: {
  sub: string;
  email: string;
  name: string;
  picture?: string;
}): { user: PublicUser; isNew: boolean } => {
  const cleanEmail = p.email.trim().toLowerCase();
  const users = readUsers();

  const existingBySub = users.find((entry) => entry.googleSub === p.sub);
  if (existingBySub) {
    let account = existingBySub;

    if (p.picture && p.picture !== existingBySub.picture) {
      account = { ...existingBySub, picture: p.picture };
      const index = users.findIndex((entry) => entry.id === existingBySub.id);
      users[index] = account;
      writeUsers(users);
    }

    writeSession(account.id);
    notifyAuthChange();
    return { user: toPublic(account), isNew: false };
  }

  const existingByEmail = users.find(
    (entry) => entry.email.toLowerCase() === cleanEmail
  );
  if (existingByEmail) {
    const index = users.findIndex((entry) => entry.id === existingByEmail.id);
    const linked: UserAccount = {
      ...existingByEmail,
      googleSub: p.sub,
      ...(p.picture ? { picture: p.picture } : {}),
    };
    users[index] = linked;
    writeUsers(users);
    writeSession(linked.id);
    notifyAuthChange();
    return { user: toPublic(linked), isNew: false };
  }

  const cleanName = (p.name.trim() || cleanEmail.split('@')[0]).slice(0, 40).trim();
  const account: UserAccount = {
    id: makeId(),
    name: cleanName,
    email: cleanEmail,
    passwordHash: '',
    salt: '',
    createdAt: new Date().toISOString(),
    avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
    profile: defaultProfile(),
    googleSub: p.sub,
    ...(p.picture ? { picture: p.picture } : {}),
    authProvider: 'google',
  };

  writeUsers([...users, account]);
  writeSession(account.id);
  notifyAuthChange();
  return { user: toPublic(account), isNew: true };
};

export const signIn = async (email: string, password: string): Promise<PublicUser> => {
  const cleanEmail = email.trim().toLowerCase();
  const user = readUsers().find((entry) => entry.email.toLowerCase() === cleanEmail);
  if (!user) {
    throw new Error('Email hoặc mật khẩu không chính xác.');
  }

  if (!user.passwordHash) {
    throw new Error('Tài khoản này sử dụng đăng nhập bằng Google.');
  }

  const passwordHash = await hashPassword(user.salt, password);
  if (passwordHash !== user.passwordHash) {
    throw new Error('Email hoặc mật khẩu không chính xác.');
  }

  writeSession(user.id);
  notifyAuthChange();
  return toPublic(user);
};

export const signOut = (): void => {
  writeSession(null);
  notifyAuthChange();
};

export const updateProfile = (
  patch: Partial<Pick<UserAccount, 'name'>> & { profile?: Partial<UserProfile> }
): PublicUser => {
  const session = readSession();
  if (!session) throw new Error('Bạn cần đăng nhập để tiếp tục.');

  const users = readUsers();
  const index = users.findIndex((entry) => entry.id === session.userId);
  if (index === -1) throw new Error('Bạn cần đăng nhập để tiếp tục.');

  const current = users[index];
  let nextName = current.name;

  if (patch.name !== undefined) {
    const cleanName = patch.name.trim();
    if (cleanName.length < 2 || cleanName.length > 40) {
      throw new Error('Họ tên phải có từ 2 đến 40 ký tự.');
    }
    nextName = cleanName;
  }

  const nextProfile: UserProfile = { ...current.profile, ...patch.profile };
  const updated: UserAccount = { ...current, name: nextName, profile: nextProfile };
  users[index] = updated;
  writeUsers(users);

  if (patch.profile && 'targetBand' in patch.profile) {
    try {
      if (nextProfile.targetBand === null) localStorage.removeItem(TARGET_BAND_KEY);
      else localStorage.setItem(TARGET_BAND_KEY, String(nextProfile.targetBand));
    } catch {
      // Ignore storage failures.
    }
  }

  if (patch.profile && 'examDate' in patch.profile) {
    try {
      if (!nextProfile.examDate) localStorage.removeItem(EXAM_DATE_KEY);
      else localStorage.setItem(EXAM_DATE_KEY, nextProfile.examDate);
    } catch {
      // Ignore storage failures.
    }
  }

  notifyAuthChange();
  return toPublic(updated);
};

export const changePassword = async (current: string, next: string): Promise<void> => {
  const session = readSession();
  if (!session) throw new Error('Bạn cần đăng nhập để tiếp tục.');

  const users = readUsers();
  const index = users.findIndex((entry) => entry.id === session.userId);
  if (index === -1) throw new Error('Bạn cần đăng nhập để tiếp tục.');

  const user = users[index];
  if (!user.passwordHash) {
    throw new Error('Tài khoản Google không có mật khẩu để đổi tại đây.');
  }

  if (next.length < 8) throw new Error('Mật khẩu phải có ít nhất 8 ký tự.');

  const currentHash = await hashPassword(user.salt, current);
  if (currentHash !== user.passwordHash) {
    throw new Error('Mật khẩu không chính xác.');
  }

  const salt = randomHex(16);
  const passwordHash = await hashPassword(salt, next);
  users[index] = { ...user, salt, passwordHash };
  writeUsers(users);
  notifyAuthChange();
};

export const deleteAccount = async (confirm: string): Promise<void> => {
  const session = readSession();
  if (!session) throw new Error('Bạn cần đăng nhập để tiếp tục.');

  const users = readUsers();
  const user = users.find((entry) => entry.id === session.userId);
  if (!user) throw new Error('Bạn cần đăng nhập để tiếp tục.');

  if (!user.passwordHash) {
    if (confirm.toLowerCase() !== user.email.toLowerCase()) {
      throw new Error('Email không khớp.');
    }
  } else {
    const passwordHash = await hashPassword(user.salt, confirm);
    if (passwordHash !== user.passwordHash) {
      throw new Error('Mật khẩu không chính xác.');
    }
  }

  writeUsers(users.filter((entry) => entry.id !== user.id));
  writeSession(null);
  notifyAuthChange();
};
