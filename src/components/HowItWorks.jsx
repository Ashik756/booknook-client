import { MdSearch, MdEventAvailable, MdAssignmentReturn } from "react-icons/md";
import SectionTitle from "./SectionTitle";

const steps = [
  { Icon: MdSearch, title: "Find a book", text: "Browse shelves shared by neighbours and check live copy availability." },
  { Icon: MdEventAvailable, title: "Borrow for a few days", text: "Confirm your borrow on the due-date slip and get your return date." },
  { Icon: MdAssignmentReturn, title: "Return when finished", text: "Mark the book returned in My Borrows so the next neighbour can read it." },
];

export default function HowItWorks() {
  return (
    <section>
      <SectionTitle title="How Borrowing Works" text="Three simple steps to keep neighbourhood shelves circulating." />
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map(({ Icon, title, text }) => (
          <div key={title} className="rounded-xl border border-line bg-surface p-6">
            <span className="grid h-10 w-10 place-items-center bg-paper text-xl">
              <Icon />
            </span>
            <h3 className="mt-4 font-heading text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
