interface PendingRegistration {
  name: string;
  email: string;
  password: string;
  otpHash: string;
  expiresAt: Date;
  attempts: number;
}

//Tempory in-memory storage
const pendingRegistrations = new Map<string, PendingRegistration>();

//store expiration timers
const expirationTimers = new Map<string, ReturnType<typeof setTimeout>>();

//Save pending registration
export const savePendingRegistration = (
  email: string,
  registration: PendingRegistration,
): void => {
  // Clear previous timer if registration already exists
  const existingTimer = expirationTimers.get(email);

  if (existingTimer) {
    clearTimeout(existingTimer);
  }

  pendingRegistrations.set(email, registration);

  // Automatically remove expired registration
  const remainingTime = Math.max(
    0,
    registration.expiresAt.getTime() - Date.now(),
  );

  const timer = setTimeout(() => {
    const pending = pendingRegistrations.get(email);

    if (pending?.expiresAt.getTime() === registration.expiresAt.getTime()) {
      pendingRegistrations.delete(email);
      expirationTimers.delete(email);
    }
  }, remainingTime);

  timer.unref?.();

  expirationTimers.set(email, timer);
};

export const getPendingRegistration = (
  email: string,
): PendingRegistration | undefined => {
  const registration = pendingRegistrations.get(email);

  if (!registration) {
    return undefined;
  }

  //Check expiration
  if (registration.expiresAt.getTime() <= Date.now()) {
    deletePendingRegistration(email);
  }

  return registration;
};

// Remove pending registration
export const deletePendingRegistration = (email: string): void => {
  pendingRegistrations.delete(email);

  const timer = expirationTimers.get(email);

  if (timer) {
    clearTimeout(timer);
    expirationTimers.delete(email);
  }
};
