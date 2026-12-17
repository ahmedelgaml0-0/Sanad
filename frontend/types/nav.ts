// Unread markers on the navigation; the backend will compute them per person.
// Only notifications: replies and "helpful" on your own posts. No DMs by design, so no messages badge.
export type NavBadges = {
  notifications: boolean;
};
