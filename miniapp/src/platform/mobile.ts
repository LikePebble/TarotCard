export const InlineBanner = (_props: { viewingArt: boolean }) => null;
import { send } from "./native";

export const standalone = true;
// 토스와 독립된 앱 전용 오리진. 결제 권한은 여기에 기록하지 않는다.
export const Storage = {
  async getItem(key: string) { return localStorage.getItem(key); },
  async setItem(key: string, value: string) { localStorage.setItem(key, value); },
};

export function listenBack(goBack: () => void) {
  window.addEventListener("arca-back", goBack);
  send("back:on");
  return () => {
    window.removeEventListener("arca-back", goBack);
    send("back:off");
  };
}
