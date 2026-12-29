import { MdAutoStories, MdScience, MdHistoryEdu, MdChildCare, MdLibraryBooks } from "react-icons/md";
import SectionTitle from "./SectionTitle";

const categories = [
  { name: "Fiction", Icon: MdAutoStories },
  { name: "Science", Icon: MdScience },
  { name: "History", Icon: MdHistoryEdu },
  { name: "Kids", Icon: MdChildCare },
  { name: "Others", Icon: MdLibraryBooks },
];

export default function TopCategories() {
  return (
    <section>
      <SectionTitle title="Top Categories" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map(({ name, Icon }) => (
          <div key={name} className="rounded-xl border border-line bg-surface p-4">
            <Icon className="text-2xl" />
            <h3 className="mt-2 font-heading text-lg font-semibold">{name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
