export const notificationService = {
  requestPermission: async () => {
    if ("Notification" in window) {
      return await Notification.requestPermission();
    }
  },

  sendNotification: (title: string, options?: NotificationOptions) => {
    if ("Notification" in window && Notification.permission === "granted") {
      return new Notification(title, options);
    }
  },

  playSound: (soundUrl: string) => {
    const audio = new Audio(soundUrl);
    audio.play().catch((error) => console.error("Error playing sound:", error));
  },
};
