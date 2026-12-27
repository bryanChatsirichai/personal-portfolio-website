import { StillFrame } from "../ExplainerFrame";
import styles from "./CourseworkFigure.module.scss";

// From the tables in the repo's README.
const YEARS = [
  {
    year: "Year 1",
    courses: [
      ["Computational thinking", "C, Python"],
      ["Linear algebra", "Python"],
      ["Data structures", "C"],
      ["Data science", "Python"],
    ],
  },
  {
    year: "Year 2",
    courses: [
      ["Object-oriented design", "Java"],
      ["Software engineering", "C#, Unity"],
      ["Databases", "SQL"],
    ],
  },
  {
    year: "Year 3",
    courses: [
      ["Algorithms", "Java, C"],
      ["Artificial intelligence", "Prolog"],
    ],
  },
  { year: "Final", courses: [["Camera control system", "Arduino"]] },
];

export function CourseworkFigure() {
  return (
    <StillFrame>
      <dl className={styles.catalogue}>
        {YEARS.map(({ year, courses }) => (
          <div key={year} className={styles.year}>
            <dt>{year}</dt>
            <dd>
              {courses.map(([course, tools]) => (
                <p key={course} className={styles.course}>
                  <span>{course}</span>
                  <span className={styles.tools}>{tools}</span>
                </p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </StillFrame>
  );
}
