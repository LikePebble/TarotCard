type Command = "status" | "buy" | "restore" | "privacy" | "banner:on" | "banner:off" | "banner:pause" | "banner:resume" | "back:on" | "back:off" | "theme:dark" | "theme:light";
type Channel = { postMessage(command: Command): void };

export function send(command: Command): boolean {
  const host = window as Window & { Arca?: Channel; webkit?: { messageHandlers?: { arca?: Channel } } };
  const channel = host.Arca ?? host.webkit?.messageHandlers?.arca;
  if (!channel) return false;
  channel.postMessage(command);
  return true;
}
