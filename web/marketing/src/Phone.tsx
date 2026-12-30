import { Live } from './live/Live';
import type { Payment } from './payments';
import { reducedMotion } from './smooth';
import { useTheme } from './theme';

/** Real app screens, rendered from the JamiiPay designs in dark and light. */
export type Screen =
  | 'home' | 'sendmoney' | 'sent' | 'receive' | 'handle' | 'groups' | 'groupchat' | 'groupnew'
  | 'members' | 'mpesawait' | 'claim' | 'guardians' | 'recoveryalert' | 'hidesavings'
  | 'allset' | 'firstopen' | 'receiveamount' | 'activity' | 'sentabroad';

export const screenSrc = (screen: Screen, theme: 'dark' | 'light') =>
  `/screens/${screen}${theme === 'light' ? '-light' : ''}.webp`;

interface ShotProps {
  screen: Screen;
  alt: string;
  eager?: boolean;
  /** False shows the still picture until it is this phone's turn. */
  play?: boolean;
  /** Called as a payment takes off on this phone. */
  onPaid?: (payment: Payment) => void;
  /** What the screen should show. New data plays the screen again. */
  data?: object;
  /** Plays through once and rests on the last frame. */
  once?: boolean;
}

/** A still of the screen for slow networks and reduced motion, with the live screen playing on top. */
export function Shot({ screen, alt, eager, play, onPaid, data, once }: ShotProps) {
  const { theme } = useTheme();
  return (
    <div className="shot">
      <img
        src={screenSrc(screen, theme)}
        alt={alt}
        width={390}
        height={844}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
      />
      {!reducedMotion() && <Live screen={screen} theme={theme} play={play} onPaid={onPaid} data={data} once={once} />}
    </div>
  );
}

export function Phone({ className = '', ...shot }: ShotProps & { className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-glass">
        <Shot {...shot} />
      </div>
    </div>
  );
}
