
export type AppView = 'user' | 'admin';

export interface User {
  id: string;
  username: string;
  telegramHandle?: string;
  email?: string;
  balance: number;
  totalEarned: number;
  referrals: number;
  joinedAt: string;
  isBanned: boolean;
  lastDailyClaim?: string;
}

export interface Withdrawal {
  id: string;
  userId: string;
  username: string;
  amount: number;
  method: 'Bkash' | 'Nagad';
  number: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
}

export interface Game {
  id: string;
  title: string;
  url: string;
  icon: string;
}

export interface AppSettings {
  adDuration: number;
  rewardPerAd: number;
  rewardPerInterstitial: number;
  rewardPerPopup: number;
  dailyRewardAmount: number;
  inviteReward: number;
  minWithdrawal: number;
  adNetwork: 'AdMob' | 'Unity' | 'Monetag' | 'Adsterra';
  monetagSdkCode: string;
  monetagInterstitialCode: string;
  monetagPopupCode: string;
  adsterraTagCode: string;
  admobBannerId: string;
  admobInterstitialId: string;
  maintenanceMode: boolean;
  announcement: string;
  adminPin: string;
  telegramChannelUrl: string;
  allowedAdminHandles: string[];
  allowedAdminEmails: string[];
}
