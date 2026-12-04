import type { ReactNode } from "react";
import { CONTACT_EMAIL, LAST_UPDATED, type Route } from "../site";

type Section = { heading: string; body: ReactNode };
type Page = { title: string; intro: ReactNode; sections: Section[] };

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

const PAGES: Record<Route, Page> = {
  privacy: {
    title: "Privacy Policy",
    intro: (
      <p>
        Pillo helps you keep track of your medicines. This page explains what Pillo stores, where it is kept, and how you
        can take it with you or delete it. In short: your data is used only to run the app for you. Pillo has no
        analytics, no ads, and does not sell or share your data.
      </p>
    ),
    sections: [
      {
        heading: "Signing in",
        body: (
          <p>
            You sign in with Apple. Pillo receives a private account ID from Apple and, if you choose to share them, your
            name and email address (which may be an Apple private relay address). Sign-in is handled by Firebase
            Authentication, a Google service. Pillo never sees your Apple ID password.
          </p>
        ),
      },
      {
        heading: "Your profile",
        body: (
          <p>
            You can add a display name, a profile photo and a birthday by tapping your name at the top of Account. All three are optional. They are
            shown only to you in the app and are saved with your account so they come back on a new phone.
          </p>
        ),
      },
      {
        heading: "Health information",
        body: (
          <>
            <p>
              Your medicines, doses, schedules and reminder times, the doses you log or skip, pill counts, notes, labels,
              symptom check-ins and photos you take of your medicines are health information. Pillo asks for your
              explicit consent before it stores any of it, and records when you agreed.
            </p>
            <p>This information is used only to show your schedule, remind you, keep your history and back it up.</p>
          </>
        ),
      },
      {
        heading: "Where your data is stored",
        body: (
          <>
            <p>
              Your data is kept on your iPhone. While you are signed in, Pillo also saves a copy in Google Firebase
              (Cloud Firestore for your records and Cloud Storage for medicine photos) so it syncs and can be restored
              on another phone. Access is limited to your own account: no other user can read it.
            </p>
            <p>
              Reminders are scheduled on your iPhone with Apple's notification system. Their content is not sent to
              Pillo.
            </p>
          </>
        ),
      },
      {
        heading: "What Pillo does not do",
        body: (
          <ul>
            <li>No analytics or tracking SDKs, and no advertising.</li>
            <li>No selling, renting or sharing of your data with anyone.</li>
            <li>No use of your data to train models or build profiles.</li>
          </ul>
        ),
      },
      {
        heading: "Export",
        body: (
          <p>
            You can export your dose history as a CSV file any time from Account → Privacy &amp; Data → Backup &amp; Export, and share or
            save it wherever you like.
          </p>
        ),
      },
      {
        heading: "Deleting your data",
        body: (
          <>
            <p>
              <strong>Delete All Data</strong> (Account → Privacy &amp; Data) removes your medicines, history, check-ins, labels and medicine
              photos from your iPhone and from the cloud. Your account and profile stay, so you can start again.
            </p>
            <p>
              <strong>Delete Account</strong> (tap your name at the top of Account) removes everything, including your profile, deletes your sign-in record and
              revokes Pillo's access to your Apple ID. You can also stop using Sign in with Apple for Pillo in your
              iPhone's Settings → Apple Account → Sign in with Apple.
            </p>
            <p>Deleted cloud data is removed right away and cannot be recovered.</p>
          </>
        ),
      },
      {
        heading: "Keeping your data",
        body: <p>Pillo keeps your data until you delete it or delete your account.</p>,
      },
      {
        heading: "Changes",
        body: (
          <p>
            If this policy changes, the date at the top changes too. Important changes will also be shown in the app.
          </p>
        ),
      },
      {
        heading: "Contact",
        body: (
          <p>
            Questions about your privacy or your data: <Mail />.
          </p>
        ),
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    intro: (
      <p>
        By using Pillo you agree to these terms. Please read the medical disclaimer below: it is the most important part.
      </p>
    ),
    sections: [
      {
        heading: "Not medical advice",
        body: (
          <p>
            Pillo is a reminder and tracking tool. It does not give medical advice, diagnose anything or recommend
            treatment. What you enter, and what Pillo shows back, is not a substitute for advice from your doctor or
            pharmacist. Always follow the instructions on your prescription and the medicine's label.
          </p>
        ),
      },
      {
        heading: "Reminders can fail",
        body: (
          <>
            <p>
              Reminders depend on your iPhone. They can be missed or late if notifications are turned off, Focus or Do Not
              Disturb is on, the phone is off or out of battery, the time zone changes, or iOS limits notifications.
              Pill counts and "days left" are estimates based on what you log.
            </p>
            <p>Do not rely on Pillo as your only way to remember a medicine that is important to take on time.</p>
          </>
        ),
      },
      {
        heading: "Ask a professional",
        body: (
          <p>
            Talk to a pharmacist or doctor before you start, stop, skip, double or change a dose, and whenever you are
            unsure about a medicine. In an emergency, call your local emergency number.
          </p>
        ),
      },
      {
        heading: "Your account",
        body: (
          <p>
            You are responsible for the information you enter and for keeping your device secure. You can delete your
            data or your account at any time in the app.
          </p>
        ),
      },
      {
        heading: "The app",
        body: (
          <p>
            Pillo is provided "as is", without warranties of any kind. To the extent the law allows, Pillo is not liable
            for any harm that results from using it, including missed or wrong doses. Features may change over time.
          </p>
        ),
      },
      {
        heading: "Privacy",
        body: (
          <p>
            How Pillo handles your data is described in the <a href="#/privacy">Privacy Policy</a>.
          </p>
        ),
      },
      {
        heading: "Contact",
        body: (
          <p>
            Questions about these terms: <Mail />.
          </p>
        ),
      },
    ],
  },
  support: {
    title: "Support",
    intro: (
      <p>
        Need help? Email <Mail />{" "}
        and include your iPhone model and iOS version. You can also write from the app: Account → Help &amp; Support →
        Email Support.
      </p>
    ),
    sections: [
      {
        heading: "My reminders don't arrive",
        body: (
          <ul>
            <li>Check iPhone Settings → Notifications → Pillo: Allow Notifications should be on.</li>
            <li>In Pillo, open Account → Notifications and make sure dose reminders are on.</li>
            <li>On the medicine's page, check that "Remind me" is on. "Off" next to a time means it is muted.</li>
            <li>Focus and Do Not Disturb can hide notifications. Add Pillo to the allowed apps.</li>
            <li>Open Pillo once after a restore or a new phone, so it can schedule your reminders again.</li>
          </ul>
        ),
      },
      {
        heading: "Restore from a backup",
        body: (
          <ul>
            <li>Install Pillo on the new phone and sign in with the same Apple ID.</li>
            <li>When Pillo finds a backup, choose Restore. Your medicines, history and photos come back.</li>
            <li>
              If you skipped it, go to Account → Privacy &amp; Data → Backup &amp; Export → Restore from backup.
            </li>
          </ul>
        ),
      },
      {
        heading: "Delete my account",
        body: (
          <ul>
            <li>In Pillo, tap your name at the top of Account, then Delete Account, and confirm with Sign in with Apple.</li>
            <li>This removes your data from your phone and the cloud and revokes Pillo's access to your Apple ID.</li>
            <li>
              To keep your account but clear everything else, use Account → Privacy &amp; Data → Delete All Data instead. Export your history
              first if you want a copy.
            </li>
          </ul>
        ),
      },
      {
        heading: "Something else",
        body: (
          <p>
            Write to <Mail />. For questions about your medicines themselves, please ask your pharmacist or doctor.
          </p>
        ),
      },
    ],
  },
};

export default function Legal({ route }: { route: Route }) {
  const page = PAGES[route];
  return (
    <section className="legal">
      <div className="container legal-container">
        <a href="#home" className="legal-back">
          ← Back to Pillo
        </a>
        <h1 className="legal-title">{page.title}</h1>
        <p className="legal-updated">Last updated {LAST_UPDATED}</p>
        <div className="legal-intro">{page.intro}</div>
        {page.sections.map((s) => (
          <article key={s.heading} className="legal-section">
            <h2>{s.heading}</h2>
            {s.body}
          </article>
        ))}
      </div>
    </section>
  );
}
