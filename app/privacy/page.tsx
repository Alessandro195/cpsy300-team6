// CPSY 300 Team Project, Phase 3 — GIVEN TEMPLATE. YOUR TEAM COMPLETES IT.
// Replace EVERY [square-bracket] part with your own words, then delete the yellow box at the top.
// The brief (step 10) says what each part must say, and the report explains which law applies.
import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">
        ← Dashboard
      </Link>
      <h1 className="text-3xl font-bold">Privacy</h1>

      <p className="rounded border border-amber-300 bg-amber-50 p-3 text-sm">
        [DELETE THIS BOX when every square-bracket part below is replaced.]
      </p>

      <p>
        This site is run by Group 6 (Gavin Helboe, Alessandro Pirela Leal,
        Xander Mulligan) as a student project at SAIT. Run as a business in
        Alberta, it would be subject to Alberta&apos;s Personal Information
        Protection Act (PIPA) and Canada&apos;s PIPEDA. PIPA would apply because
        we would be a private organization in Alberta collecting personal
        information (GitHub names and review comments) from people in the
        province. PIPEDA would apply because that information crosses provincial
        and national borders when it is sent to GitHub for sign-in and to Azure
        AI Language (Microsoft) for sentiment analysis.
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>
          When someone signs in and sends a review, the site keeps the following
          and nothing more:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            In the database (Azure Cosmos DB): the reviewer&apos;s GitHub name
            or email address, the rating, the comment, the recipe the review is
            about, the time it was sent, and the sentiment (positive, negative,
            neutral or mixed) and key phrases that Azure AI Language works out
            from the comment.
          </li>
          <li>
            In the logs (Azure Application Insights): the reviewer&apos;s GitHub
            name or email address, written in the log line that the storeReview
            function creates each time a review is stored.
          </li>
          <li>
            In the visitor&apos;s browser: a sign-in cookie, set by the
            container app&apos;s built-in GitHub sign-in so the site remembers
            who is signed in.
          </li>
        </ul>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Why we collect it</h2>
        <p>Each item has one purpose, and we keep nothing we do not need:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            GitHub name or email address: to show who wrote each review and
            display their identity alongside it.
          </li>
          <li>Rating: to show how the recipe was scored.</li>
          <li>
            Comment: to share the reviewer&apos;s opinion of the recipe with
            other visitors.
          </li>
          <li>Recipe: to connect the review to the recipe it is about.</li>
          <li>Time: to show the latest reviews first.</li>
          <li>
            Sentiment and key phrases: to show the mood of each comment on the
            dashboard, worked out by Azure AI Language.
          </li>
          <li>
            GitHub name in the logs: to trace a problem when a review fails to
            be stored, so the team can fix it.
          </li>
          <li>
            Sign-in cookie: to remember that the visitor is signed in, so they
            do not have to sign in again for every page.
          </li>
        </ul>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">
          Who sees it, and where it is stored
        </h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            Anyone who opens the dashboard, signed in or not, can see each
            review&apos;s GitHub name, rating, comment, recipe, time, sentiment
            and key phrases. The sign-in cookie stays in the visitor&apos;s own
            browser, and the team does not see it.
          </li>
          <li>
            The reviews are stored in our Azure Cosmos DB account, in the West
            US 2 Azure region, in the United States. This means the GitHub name,
            rating, comment, recipe, time, sentiment and key phrases are stored
            outside Canada.
          </li>
          <li>
            Each comment is sent to Azure AI Language (a Microsoft service, in
            the Canada Central region) to work out its mood. We do not use it
            for anything else.
          </li>
          <li>
            GitHub, a US company, handles the sign-in, so your GitHub name
            passes through the United States.
          </li>
          <li>
            The logs, which include the GitHub name, are kept in Azure
            Application Insights, in a log workspace in the Canada Central
            region. Only our team can read them.
          </li>
          <li>
            In short: the reviews are stored in the United States, the sign-in
            is handled in the United States, and the mood analysis and the logs
            stay in Canada.
          </li>
        </ul>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            The reviews (GitHub name, rating, comment, recipe, time, sentiment
            and key phrases) are kept until the project is taken down at the end
            of the term. When the team deletes the project&apos;s Azure
            resources, the reviews are deleted with them.
          </li>
          <li>
            The log lines with the GitHub name are kept until the log
            workspace&apos;s retention period ends, which is 30 days. Taking the
            project down does not delete them earlier, so they can outlast the
            reviews.
          </li>
          <li>
            The sign-in cookie stays in the visitor&apos;s browser until it
            expires or the visitor signs out or clears their cookies.
          </li>
        </ul>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Your choices</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            To see the reviews we hold under your GitHub name, or to have one
            deleted, send an email to our privacy contact (below) from the
            address you use with GitHub, and tell us which review you mean (the
            recipe and the time you sent it).
          </li>
          <li>
            We will answer within 30 days. If we delete a review, it disappears
            from the dashboard. The log lines with your GitHub name cannot be
            removed one by one, and they are deleted when the log
            workspace&apos;s retention period ends.
          </li>
          <li>
            You can sign out at any time on the review page, and you can clear
            the sign-in cookie in your browser. If you never sign in, nothing is
            collected about you, because only signed-in visitors can send a
            review.
          </li>
          <li>Privacy contact: Xander Mulligan, Xander.Mulligan@edu.sait.ca</li>
        </ul>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">If something goes wrong</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            If we find out that review data has been seen by someone who should
            not have it, we will first stop the problem, for example by taking
            the site offline or changing the sign-in secret, and then work out
            which reviews and which GitHub names were affected.
          </li>
          <li>
            We will tell our instructor the same day, and tell the people
            affected as soon as we can, and no later than 72 hours after we
            confirm the problem. We would contact them through GitHub or by
            email, and say what happened, what information was involved and what
            they can do.
          </li>
          <li>
            Because the reviews are stored in the United States (Azure West US
            2) and the sign-in is handled by GitHub, we would also tell GitHub
            if the sign-in setup was involved, and tell Microsoft if the problem
            was in Azure.
          </li>
          <li>
            If a real business ran this site, Alberta&apos;s PIPA and PIPEDA
            would require telling the privacy commissioner and the people
            affected when there is a real risk of significant harm. We would
            follow those rules, and we would keep a written record of the
            incident.
          </li>
        </ul>
      </section>
    </main>
  );
}
