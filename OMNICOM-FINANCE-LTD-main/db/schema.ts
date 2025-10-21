// db/schema.ts
import { pgTable, text, timestamp, varchar, boolean, numeric, integer, uniqueIndex } from "drizzle-orm/pg-core";
import { drizzle } from "drizzle-orm/node-postgres";
import { InferModel, InferSelectModel, relations } from "drizzle-orm";

// Enums
export enum DepositStatusEnum {
  PENDING = 'pending',
  FAILED = 'failed',
  SUCCESSFUL = 'successful'
}

export enum DepositTypeEnum {
  WALLET = 'wallet',
  BANK = 'bank'
}

export type DepositType = `${DepositTypeEnum}`;
export type DepositStatus = `${DepositStatusEnum}`;

// Tables
export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  firstName: varchar("firstName", { length: 255 }),
  lastName: varchar("lastName", { length: 255 }),
  username: varchar("username", { length: 255 }),
  profileImageUrl: text("profileImageUrl"),
  role: varchar("role", { length: 50 }).notNull().default('user'),
  
  omnicomName: varchar("omnicom_name", { length: 255 }),
  accountHolderName: varchar("account_holder_name", { length: 255 }),
  bankName: varchar("bank_name", { length: 255 }),
  accountNumber: varchar("account_number", { length: 255 }),
  hasBankDetails: boolean("has_bank_details").default(false),
  
  walletProvider: varchar("wallet_provider", { length: 255 }),
  walletAddress: varchar("wallet_address", { length: 255 }),
  hasWalletDetails: boolean("has_wallet_details").default(false),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  deposits: many(deposits),
  balances: many(balances),
  paymentMethods: many(paymentMethods),
  withdrawals: many(withdrawals),
  investments: many(investments),
  transactions: many(transactions),
  referralsGiven: many(userReferrals, { relationName: "referrer" }),
  referralsReceived: many(userReferrals, { relationName: "referredUser" }),
}));


export const userReferrals = pgTable("user_referral", {
  id: text("id").primaryKey(),
  referrerId: text("referrer_id").notNull().references(() => users.id),
  referredUserId: text("referred_user_id").notNull().references(() => users.id),
  used: boolean("used").default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (userReferrals) => ({
  referralIndex: uniqueIndex("user_referral_key").on(
    userReferrals.referrerId,
    userReferrals.referredUserId
  ),
}));

// Add this missing relation definition
export const userReferralsRelations = relations(userReferrals, ({ one }) => ({
  referrer: one(users, {
    fields: [userReferrals.referrerId],
    references: [users.id],
    relationName: "referrer"
  }),
  referredUser: one(users, {
    fields: [userReferrals.referredUserId],
    references: [users.id],
    relationName: "referredUser"
  })
}));

export const deposits = pgTable("deposits", {
  id: text("id").primaryKey(),
  userId: text('user_id').references(() => users.id).notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  type: varchar("type", { length: 50 }).$type<DepositType>().notNull(),
  status: varchar("status", { length: 50 }).$type<DepositStatus>().notNull().default(DepositStatusEnum.PENDING),
  
  senderWalletAddress: varchar("sender_wallet_address", { length: 255 }),
  senderAccountName: varchar("sender_account_name", { length: 255 }),
  senderAccountNumber: varchar("sender_account_number", { length: 255 }),
  
  proofImageUrl: text("proof_image_url"),
  transactionDate: timestamp("transaction_date").defaultNow(),
  processedAt: timestamp("processed_at"),
  notes: text("notes"),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
export const depositsRelations = relations(deposits, ({ one }) => ({
  user: one(users, {
    fields: [deposits.userId],
    references: [users.id],
  }),
}));
export const balances = pgTable("balances", {
  id: text("id").primaryKey(),
  userId: text("user_id").references(() => users.id).notNull().unique(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull().default('0'),
  lastUpdated: timestamp("last_updated").defaultNow(),
});
export const balancesRelations = relations(balances, ({ one }) => ({
  user: one(users, {
    fields: [balances.userId],
    references: [users.id],
  }),
}));
// Payment Methods
export const paymentMethods = pgTable("payment_methods", {
  id: text("id").primaryKey(),
  userId: text("user_id").references(() => users.id).notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  omnicomName: varchar("omnicom_name", { length: 255 }),
  accountHolderName: varchar("account_holder_name", { length: 255 }),
  bankName: varchar("bank_name", { length: 255 }),
  accountNumber: varchar("account_number", { length: 255 }),
  walletProvider: varchar("wallet_provider", { length: 255 }),
  walletAddress: varchar("wallet_address", { length: 255 }),
  isDefault: boolean("is_default").default(false),
  isVerified: boolean("is_verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});


export const paymentMethodsRelations = relations(paymentMethods, ({ one, many }) => ({
  user: one(users, {
    fields: [paymentMethods.userId],
    references: [users.id],
  }),
  withdrawals: many(withdrawals)
}));
// db/schema.ts

export const kyc = pgTable("kyc", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  firstName: varchar("first_name", { length: 255 }).notNull(),
  lastName: varchar("last_name", { length: 255 }).notNull(),
  dateOfBirth: timestamp("date_of_birth").notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phoneNumber: varchar("phone_number", { length: 20 }),
  streetAddress: varchar("street_address", { length: 255 }),
  city: varchar("city", { length: 100 }),
  state: varchar("state", { length: 100 }),
  postalCode: varchar("postal_code", { length: 20 }),
  country: varchar("country", { length: 100 }),
  idType: varchar("id_type", { length: 50 }).notNull(), // passport, national_id, drivers_license
  idNumber: varchar("id_number", { length: 255 }).notNull(),
  idDocumentUrl: text("id_document_url"),
  proofOfAddressUrl: text("proof_of_address_url"),
  selfieUrl: text("selfie_url"),
  status: varchar("status", { length: 50 }).notNull().default('pending'), // pending, approved, rejected
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const kycRelations = relations(kyc, ({ one }) => ({
  user: one(users, {
    fields: [kyc.userId],
    references: [users.id],
  }),
}))[1]

// Withdrawals
export const withdrawals = pgTable("withdrawals", {
  id: text("id").primaryKey(),
  userId: text("user_id").references(() => users.id).notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  status: varchar("status", { length: 50 }).notNull().default('pending'),
  paymentMethodId: text("payment_method_id").references(() => paymentMethods.id).notNull(),
  processedAt: timestamp("processed_at"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const withdrawalsRelations = relations(withdrawals, ({ one }) => ({
  user: one(users, {
    fields: [withdrawals.userId],
    references: [users.id],
  }),
  paymentMethod: one(paymentMethods, {
    fields: [withdrawals.paymentMethodId],
    references: [paymentMethods.id],
  })
}));

// Investment Plans
export const investmentPlans = pgTable("investment_plans", {
  id: text("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  minimum: numeric("minimum", { precision: 10, scale: 2 }).notNull(),
  maximum: numeric("maximum", { precision: 10, scale: 2 }),
  roiPercentage: numeric("roi_percentage", { precision: 5, scale: 2 }).notNull(),
  totalProfitPercentage: numeric("total_profit_percentage", { precision: 5, scale: 2 }).notNull(),
  durationInDays: integer("duration_in_days").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const investmentPlansRelations = relations(investmentPlans, ({ many }) => ({
  investments: many(investments)
}));

// Investments
export const investments = pgTable("investments", {
  id: text("id").primaryKey(),
  userId: text("user_id").references(() => users.id).notNull(),
  planId: text("plan_id").references(() => investmentPlans.id).notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status", { length: 50 }).notNull().default('active'),
  profitPaid: numeric("profit_paid", { precision: 10, scale: 2 }).default('0'),
  lastProfitPaidAt: timestamp("last_profit_paid_at"),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const investmentsRelations = relations(investments, ({ one }) => ({
  user: one(users, {
    fields: [investments.userId],
    references: [users.id],
  }),
  plan: one(investmentPlans, {
    fields: [investments.planId],
    references: [investmentPlans.id],
  })
}));

// Transactions
export const transactions = pgTable("transactions", {
  id: text("id").primaryKey(),
  userId: text("user_id").references(() => users.id).notNull(),
  description: text("description").notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  status: varchar("status", { length: 50 }).notNull().default('pending'),
  reference: text("reference"),
  transactionDate: timestamp("transaction_date").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const transactionsRelations = relations(transactions, ({ one }) => ({
  user: one(users, {
    fields: [transactions.userId],
    references: [users.id],
  })
}));

// Types
export const UserRole = {
  USER: 'user',
  ADMIN: 'admin',
} as const;

export type User = InferModel<typeof users>;
export type PaymentMethod = InferModel<typeof paymentMethods>;
export type Withdrawal = InferModel<typeof withdrawals>;
export type InvestmentPlan = InferModel<typeof investmentPlans>;
export type Investment = InferModel<typeof investments>;
export type Transaction = InferModel<typeof transactions>;
export type UserReferral = InferSelectModel<typeof userReferrals>;