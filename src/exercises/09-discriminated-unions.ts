/* ============================================================
 * EXERCISE 9
 * ============================================================ */

export type EmailNote = {
  type: "email";
  address: string;
};

export type SmsNote = {
  type: "sms";
  phone: string;
};

export type PushNote = {
  type: "push";
  deviceId: string;
  badge: number;
};

export type Notification = EmailNote | SmsNote | PushNote;

export function describe(n: Notification): string {
  switch (n.type) {
    case "email":
      return `Email to ${n.address}`;

    case "sms":
      return `SMS to ${n.phone}`;

    case "push":
      return `Push to ${n.deviceId} (badge ${n.badge})`;

    default: {
      const _exhaustive: never = n;
      throw new Error(`Unhandled notification: ${_exhaustive}`);
    }
  }
}

export const e: Notification = {
  type: "email",
  address: "a@b.com",
};

export const s: Notification = {
  type: "sms",
  phone: "0820000000",
};

export const p: Notification = {
  type: "push",
  deviceId: "dev-1",
  badge: 3,
};