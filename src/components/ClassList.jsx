import ClassCard from "./ClassCard";

function ClassList({ classes, onBook }) {
  return (
    <div className="class-list">
      {classes.map((classItem) => (
        <ClassCard
          key={classItem.id}
          id={classItem.id}
          className={classItem.className}
          trainer={classItem.trainer}
          slots={classItem.slots}
          onBook={onBook}
        />
      ))}
    </div>
  );
}

export default ClassList;
