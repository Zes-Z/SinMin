import { useEffect, useRef, useState } from 'react';
import {
  AvatarGroup,
  AvatarGroupTooltip,
  AvatarGroupTooltipArrow,
} from '@animate-ui/react/primitives/avatar-group';
import { siteConfig } from '../../SiteConfig';

const { wechat } = siteConfig;

async function copyToClipboard(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const input = document.createElement('textarea');
  input.value = value;
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.appendChild(input);
  input.select();
  const copied = document.execCommand('copy');
  input.remove();
  if (!copied) throw new Error('Clipboard unavailable');
}

export default function WechatAvatarGroup() {
  const [feedback, setFeedback] = useState<string>(wechat.label);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function handleCopy(name: string, id: string) {
    try {
      await copyToClipboard(id);
      setFeedback(`${name} · ${wechat.copiedLabel}`);
    } catch {
      setFeedback(wechat.errorLabel);
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setFeedback(wechat.label), 3000);
  }

  return (
    <div className="wechat-entry">
      <AvatarGroup className="wechat-avatar-group" invertOverlap>
        {wechat.contacts.map((contact) => (
          <button
            key={contact.id}
            type="button"
            className={`wechat-avatar wechat-avatar-${contact.tone}`}
            onClick={() => handleCopy(contact.name, contact.id)}
            aria-label={`复制${contact.name}的微信号${contact.id}${contact.placeholder ? '，示例账号' : ''}`}
          >
            <span aria-hidden="true">{contact.initials}</span>
            <AvatarGroupTooltip className="wechat-tooltip">
              <AvatarGroupTooltipArrow className="wechat-tooltip-arrow" />
              <strong>{contact.name}</strong>
              <small>{contact.placeholder ? '示例 · 待替换' : `微信 ${contact.id}`}</small>
            </AvatarGroupTooltip>
          </button>
        ))}
      </AvatarGroup>
      <span className="wechat-feedback" role="status" aria-live="polite">{feedback}</span>
    </div>
  );
}
