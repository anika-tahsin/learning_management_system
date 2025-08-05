import React, { useState } from "react";
import CourseList from "./CourseList";

function Course({ setCurrentPage, setSelectedCourseId }) {
  const [reload, setReload] = useState(false);

  return (
    <CourseList
      reload={reload}
      setCurrentPage={setCurrentPage}
      onEdit={(id) => {
        setSelectedCourseId(id);
        setCurrentPage("update-course");
      }}
    />
  );
}

export default Course;
