export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
  SUPERADMIN = 'SUPERADMIN',
}

export enum PaymentProvider {
  CLICK = 'click',
  PAYME = 'payme',
  CARD = 'card',
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export enum OtpPurpose {
  VERIFY = 'verify',
  RESET = 'reset',
}
