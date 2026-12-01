import { GateIcon } from './AppNavigation'
import './GateButton.css'

type GateButtonProps = {
  availability: 'checking' | 'available' | 'unavailable' | 'unknown'
  opening: boolean
  cooldownSeconds: number
  debtBlocked: boolean
  onOpen: () => void
}

export function GateButton({ availability, opening, cooldownSeconds, debtBlocked, onOpen }: GateButtonProps) {
  const seconds = Math.max(0, Math.ceil(cooldownSeconds))
  const state = opening ? 'opening'
    : availability === 'unavailable' ? 'unavailable'
    : debtBlocked ? 'blocked'
    : seconds > 0 ? 'cooldown'
    : availability
  const disabled = opening || seconds > 0 || debtBlocked || availability === 'checking' || availability === 'unavailable'
  const hints = {
    unavailable: 'Не в сети',
    available: 'В сети',
    checking: 'Проверяем связь…',
    unknown: 'Проверка при открытии',
    opening: 'Отправляем команду…',
    cooldown: `Подождите ${seconds} сек.`,
    blocked: 'Недоступно при долге от 5 000 ₽',
  }
  const hint = hints[state]

  return (
    <button className="gate-open-button" data-state={state} type="button" disabled={disabled}
      onClick={onOpen} aria-label={`Открыть ворота. ${hint}`} title={hint}
      aria-busy={state === 'opening' || state === 'checking'}>
      <span className="gate-open-button__main">
        <GateIcon />
        <span>Открыть ворота</span>
      </span>
      <span className="gate-open-button__hint">{hint}</span>
      {state !== 'unknown' && <span className="gate-open-button__indicator" aria-hidden="true">
        {state === 'cooldown' ? <span>{seconds > 99 ? '99+' : seconds}</span>
          : state === 'opening' || state === 'checking' ? <span className="gate-open-button__spinner" />
          : state === 'unavailable' ? <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><path d="m6 18 12-12" /></svg>
          : state === 'blocked' ? <svg viewBox="0 0 24 24"><path d="M6 10h12v11H6Zm3 0V6a3 3 0 0 1 6 0v4" /></svg>
          : <span className="gate-open-button__online-dot" />}
      </span>}
    </button>
  )
}
