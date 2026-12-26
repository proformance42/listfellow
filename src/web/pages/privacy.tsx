import { DELETED_LIFETIME, SESSION_LIFETIME } from "../../shared/limits";
import { Icon } from "../parts";
import { links } from "../router";

const days = (ms: number) => ms / (24 * 60 * 60 * 1000);

/** Keep this in step with what the service stores. Change the date when the meaning changes. */
export function PrivacyPage() {
  return (
    <main class="page">
      <nav class="top">
        <a href={links.home} class="icon-button" aria-label="My lists">
          <Icon name="back" />
        </a>
      </nav>
      <h1>Privacy policy</h1>
      <p class="quiet">Last changed December 26, 2026</p>
      <p>
        Listfellow is an app for sharing shopping lists and to-dos. It stores what it needs to do that,
        and nothing for ads. There are no ads, no trackers and no analytics, and we don’t sell your data.
      </p>
      <section>
        <h2>What we store</h2>
        <p>
          <strong>Your lists.</strong> The groups, lists, items, notes and stores you and the people you
          share with add, who added each item, and when things changed.
        </p>
        <p>
          <strong>Your place in a group.</strong> The name you typed, whether you’re an owner, when you
          joined and when you last used the group.
        </p>
        <p>
          <strong>Your account, if you sign in with Google.</strong> Your name and email address, which
          groups you’re in, when the account was made, and when each browser that is signed in was last
          seen. We use the ID Google gives us to find your account. We never see your password, and we
          don’t keep your photo. You can use Listfellow without an account.
        </p>
        <p>
          <strong>On your device.</strong> A copy of your lists, so they work without a signal. If you
          sign in, also a cookie that keeps you signed in for up to {days(SESSION_LIFETIME)} days after
          you last used it.
        </p>
        <p>
          Your internet address is used for a moment to stop floods of requests. We don’t store it with
          your lists or your account.
        </p>
      </section>
      <section>
        <h2>Who can see it</h2>
        <p>
          <strong>People in your group</strong> see its lists and the names of its members, but not your
          email address. They can keep a copy. Someone who is removed from a group gets a private copy of
          its lists as they were. If someone connects Home Assistant, everyone who can use that Home
          Assistant can see and change the group’s lists.
        </p>
        <p>
          <strong>Anyone with an invite link</strong> can see the group’s name and how many people are in
          it, and can join while the link works.
        </p>
        <p>
          <strong>Cloudflare</strong> runs the servers and stores the data for us, and handles your
          internet address to deliver the app. The data may be stored outside your country.
        </p>
        <p>
          <strong>Google</strong> knows that you sign in to Listfellow, if you choose to. It doesn’t get
          your lists.
        </p>
        <p>
          <strong>We</strong> run the service, so we could technically read what is stored. We only do
          that to fix a problem, to answer a request from you, or if the law requires it.
        </p>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>
          Lists and accounts stay until you delete them. We don’t remove unused ones by ourselves yet.
          Items you delete disappear from the lists at once, and are erased after about{" "}
          {days(DELETED_LIFETIME)} days, so that devices that were offline can catch up.
        </p>
        <p>
          When you delete your account or your data, groups only you use are deleted. Shared lists stay
          for the others, with the items you added but without your name. Deleted data can stay in
          Cloudflare’s backups for up to 30 days more.
        </p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          You can download everything the app holds about you, or delete it, at any time under{" "}
          <a href={links.account}>Account</a>. To ask a question, correct something or complain, write to{" "}
          <a href="mailto:proformance42@proton.me">proformance42@proton.me</a>.
        </p>
      </section>
      <section>
        <h2>Who we are, and changes</h2>
        <p>
          Listfellow is a small project run from Canada by proformance42. If this policy changes, the new
          version and its date appear here.
        </p>
      </section>
    </main>
  );
}
