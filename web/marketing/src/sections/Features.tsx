import { useEffect, useState } from 'react';
import {
  ChatsCircleIcon, CoinsIcon, DeviceMobileIcon, HandCoinsIcon, HandTapIcon, MagnifyingGlassIcon, MegaphoneIcon, ScalesIcon,
  TimerIcon,
} from '@phosphor-icons/react';
import CardSwap, { Card } from '../bits/CardSwap';
import SpotlightCard from '../bits/SpotlightCard';
import { Phone, Shot, type Screen } from '../Phone';
import { useTheme } from '../theme';
import { Point } from '../ui';
import { reducedMotion } from '../smooth';

const GROUP_SCREENS: { screen: Screen; alt: string }[] = [
  { screen: 'groupchat', alt: 'Mama Mboga Chama group chat with an open vote to withdraw $120 for stock' },
  { screen: 'groups', alt: 'Groups list showing pooled balances and each member’s share' },
  { screen: 'members', alt: 'Managing the members of a shared account' },
  { screen: 'groupnew', alt: 'Creating a contribution group and choosing voting power' },
];

function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 640px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return narrow;
}

export function Shared() {
  const { theme } = useTheme();
  const narrow = useNarrow();
  const w = narrow ? 212 : 288;
  const [front, setFront] = useState(0);
  // The leaving card keeps its screen until the cards have landed, and only then does the next one start.
  const [playing, setPlaying] = useState(0);
  useEffect(() => {
    const timer = window.setTimeout(() => setPlaying(front), 850);
    return () => window.clearTimeout(timer);
  }, [front]);
  return (
    <section className="shared" id="shared">
      <div className="wrap shared-grid">
        <div className="shared-copy">
          <h2 className="h2" data-reveal>
            One account. Many people. Zero drama.
          </h2>
          <p className="lede" data-reveal>
            Open a shared account with your chama, your family or your team. Everyone puts money in, and money only
            leaves when the group agrees.
          </p>
          <ul className="points points-2">
            <Point icon={<CoinsIcon size={22} />} title="Pool together">
              One pot, with every contribution in plain sight.
            </Point>
            <Point icon={<ScalesIcon size={22} />} title="Spend by vote">
              Every withdrawal needs a majority. No single treasurer.
            </Point>
            <Point icon={<ChatsCircleIcon size={22} />} title="Decide in the chat">
              Talk, vote and see payments in the same place.
            </Point>
            <Point icon={<MegaphoneIcon size={22} />} title="Pay everyone at once">
              Split one payment across the whole team.
            </Point>
          </ul>
        </div>
        <div className="shared-visual">
          <CardSwap
            key={narrow ? 'n' : 'w'}
            width={w}
            height={Math.round((w * 844) / 390)}
            cardDistance={narrow ? 26 : 46}
            verticalDistance={narrow ? 26 : 40}
            cardRadius={narrow ? 30 : 38}
            skewAmount={3}
            delay={9500}
            onChange={setFront}
            autoplay={!reducedMotion()}
            theme={theme}
          >
            {GROUP_SCREENS.map((item, i) => (
              <Card key={item.screen} className="swap-shot">
                <Shot screen={item.screen} alt={item.alt} play={i === playing} once />
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
    </section>
  );
}

export function More() {
  const { theme } = useTheme();
  const spot = { theme, spotlightColor: theme === 'dark' ? '#7FA6FF' : '#1F5BD8', spotlightSize: 320 };
  return (
    <section className="more" id="features">
      <div className="wrap">
        <h2 className="h2" data-reveal>
          And everything else money should do.
        </h2>
        <div className="bento">
          <SpotlightCard {...spot} className="tile t-shop" data-reveal>
            <img
              className="tile-photo"
              src="/img/salon.webp"
              alt="A woman holding her phone while a stylist works on her hair"
              width={1800}
              height={1200}
              loading="lazy"
              decoding="async"
            />
            <div className="tile-over">
              <h3>Get paid at work</h3>
              <p>Show one QR code. Customers pay with JamiiPay or straight from <span className="nb">M-Pesa</span>.</p>
            </div>
          </SpotlightCard>

          <SpotlightCard {...spot} className="tile t-claim" data-reveal>
            <h3>Pay people without the app</h3>
            <p>Send a link. They claim it to <span className="nb">M-Pesa</span>. Not claimed in 72 hours? It comes back to you. Sent it by mistake? Cancel it before they claim.</p>
            <Phone className="phone-sm galaxy" screen="claim" alt="The claim page: You’ve got $25.00, with a Claim now button" />
          </SpotlightCard>

          <SpotlightCard {...spot} className="tile t-topup" data-reveal>
            <DeviceMobileIcon size={30} />
            <h3>Top up with <span className="nb">M-Pesa</span></h3>
            <p>Type an amount, approve the prompt on your phone. Done.</p>
          </SpotlightCard>

          <SpotlightCard {...spot} className="tile t-cash" data-reveal>
            <HandCoinsIcon size={30} />
            <h3>Cash out to <span className="nb">M-Pesa</span></h3>
            <p>See the exact rate and our cut before you confirm.</p>
          </SpotlightCard>

          <SpotlightCard {...spot} className="tile t-hide" data-reveal>
            <div>
              <h3>Savings that disappear</h3>
              <p>Hide your savings from the home screen. Only your secret gesture brings them back.</p>
              <ul className="ways">
                <li>
                  <HandTapIcon size={22} /> Tap your balance a few times
                </li>
                <li>
                  <TimerIcon size={22} /> Press and hold it
                </li>
                <li>
                  <MagnifyingGlassIcon size={22} /> Search a secret phrase
                </li>
              </ul>
            </div>
            <Phone className="phone-sm galaxy" screen="hidesavings" alt="Choosing the secret gesture that reveals hidden savings" />
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
