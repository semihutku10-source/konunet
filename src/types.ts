export type Category =
  | 'Tümü'
  | 'Eğitim'
  | 'Sağlık'
  | 'Çevre'
  | 'Spor'
  | 'Teknoloji'
  | 'Gençlik'
  | 'Hayvan Hakları'
  | 'Afet Yardımı';

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface ProjectUpdate {
  id: string;
  date: string;
  title: string;
  summary: string;
}

export interface SupporterNote {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  amount: number;
  frequency: 'Tek Seferlik' | 'Aylık Düzenli';
  message: string;
  date: string;
  likes: number;
}

export interface Organization {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  missionStory: string[];
  category: Exclude<Category, 'Tümü'>;
  secondaryTags: string[];
  city: string;
  foundedYear: number;
  verificationCode: string;
  verified: boolean;
  coverImage?: string;
  coverCropClass?: string;
  coverArtVariant?: 'spor' | 'genclik' | 'custom';
  logoMonogram: string;
  logoBg: string;
  logoText: string;
  cardTint: string;
  supportersCount: number;
  likesCount: number;
  totalRaisedLabel: string;
  officialUrl: string;
  metrics: ImpactMetric[];
  updates: ProjectUpdate[];
  supporterNotes: SupporterNote[];
  userSubmitted?: boolean;
}

export interface SupportRecord {
  id: string;
  orgId: string;
  orgName: string;
  amount: number;
  frequency: 'Tek Seferlik' | 'Aylık Düzenli';
  method: 'card' | 'redirect';
  date: string;
  donorName: string;
}

export interface DemoUser {
  name: string;
  email: string;
  initials: string;
}

export type InfoTopic =
  | 'hakkimizda'
  | 'dogrulama'
  | 'sss'
  | 'gizlilik'
  | 'iletisim'
  | 'kuruluslar';
