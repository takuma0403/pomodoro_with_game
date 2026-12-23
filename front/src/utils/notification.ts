// iPhoneのSafariなど、Notification自体が存在しない環境がある
const isSupported = () => "Notification" in window;

export const requestNotificationPermission = (): void => {
  if (isSupported() && Notification.permission === "default") {
    Notification.requestPermission();
  }
};

export const showNotification = (title: string, body: string): void => {
  if (!isSupported() || Notification.permission !== "granted") return;

  try {
    new Notification(title, { body });
  } catch (error) {
    // Android版Chromeなど、コンストラクタでの通知生成が禁止されている環境
    console.warn("通知を表示できませんでした", error);
  }
};
