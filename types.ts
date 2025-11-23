import React from 'react';

export interface Subscription {
  id: string;
  name: string;
  plan: string;
  price: number;
  currency: string;
  daysLeft: number;
  status: 'ACTIVE' | 'EXPIRED' | 'PENDING';
  isAdmin: boolean;
  iconColor: string;
  logo?: string; // URL or placeholder
}

export interface QuickPaymentItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  discount?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface User {
  name: string;
  email: string;
  phoneNumber: string;
  avatarUrl?: string;
  role?: 'USER' | 'ADMIN';
  preferences?: {
      emailAlerts: boolean;
      smsAlerts: boolean;
      pushNotifications: boolean;
  };
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  currency: string;
  category: 'OTT' | 'Music' | 'Gaming' | 'Education' | 'Utility';
  icon: React.ReactNode;
  color: string;
  discount?: string;
  features: string[];
}

export interface GroupMember {
  id: string;
  name: string;
  avatarUrl?: string;
  status: 'PAID' | 'PENDING' | 'REFUNDED';
  joinedAt: Date;
  isOwner?: boolean;
}

export interface GroupCredentials {
  username?: string;
  password?: string;
  accessCode?: string;
  instructions?: string;
}

export type MessageStatus = 'sending' | 'sent' | 'error';

export interface GroupMessage {
    id: string;
    groupId: string;
    senderId: string; // 'SYSTEM' for system messages
    senderName: string;
    avatarUrl?: string;
    text: string;
    timestamp: Date;
    isSystem?: boolean;
    type: 'TEXT' | 'IMAGE';
    status?: MessageStatus; // For optimistic UI
}

export interface Enquiry {
    id: string;
    groupId: string;
    userId: string; // The potential member
    userName: string;
    userAvatar?: string;
    ownerId: string;
    messages: GroupMessage[];
    lastUpdatedAt: Date;
}

export interface Group {
  id: string;
  productId: string;
  productName: string;
  price: number;
  currency: string;
  maxMembers: number;
  costPerMember: number;
  expiresAt: Date;
  members: GroupMember[];
  status: 'OPEN' | 'FULL' | 'COMPLETED' | 'EXPIRED' | 'CANCELLED';
  color: string;
  credentials?: GroupCredentials;
  proofUrl?: string;
  messages: GroupMessage[];
}

export type TransactionType = 'DEBIT' | 'CREDIT' | 'ESCROW_HOLD' | 'ESCROW_RELEASE' | 'REFUND';

export interface Transaction {
  id: string;
  title: string;
  date: Date;
  amount: number;
  currency: string;
  type: TransactionType;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
}

export interface Wallet {
  balance: number;
  escrowBalance: number;
  currency: string;
  transactions: Transaction[];
}

export interface AppNotification {
    id: string;
    title: string;
    message: string;
    timestamp: Date;
    read: boolean;
    type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
}

export interface Dispute {
    id: string;
    ticketId: string;
    subject: string;
    description: string;
    status: 'OPEN' | 'RESOLVED' | 'IN_PROGRESS';
    createdAt: Date;
    relatedGroupId?: string;
    hasAttachment?: boolean;
}

export interface AuditLog {
    id: string;
    action: string;
    adminName: string;
    details: string;
    timestamp: Date;
    severity: 'INFO' | 'WARNING' | 'CRITICAL';
}

export interface AdminStats {
    activeGroups: number;
    totalEscrow: number;
    failedPayments: number;
    totalUsers: number;
}