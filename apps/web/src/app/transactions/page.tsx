// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from 'next';
import { TransactionHistory } from '@/features/history/transaction-history';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Transaction History',
  description:
    'Review the staking, swap and reward transactions of your connected wallet, with links to the Sepolia explorer.',
  path: '/transactions',
  index: false,
});

export default function TransactionsPage() {
  return <TransactionHistory />;
}
