import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { getJobsPage, pageSize, type StatusFilter } from "./jobs.ts";

const statusOptions: StatusFilter[] = ["All", "Queued", "Completed", "Failed"];

function JobsDashboard() {
  const [status, setStatus] = useState<StatusFilter>("All");
  const [page, setPage] = useState(1);
  const { rows, total } = getJobsPage(status, page);
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  useEffect(() => {
    console.log("row", rows)
  },[rows])

  useEffect(() => {
    console.log("page", page)
  },[page])
  return (
    <main>
      <h1>Jobs dashboard</h1>
      <label>
        Status{" "}
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.currentTarget.value as StatusFilter);
            setPage(1);
          }}
        >
          {statusOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <p aria-live="polite">Matching jobs: {total}</p>
      {rows.length ? (
        <ul>
          {rows.map((job) => (
            <li key={job.id}>{job.name} ({job.status})</li>
          ))}
        </ul>
      ) : (
        <p>No jobs found.</p>
      )}
      <nav aria-label="Job pages">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
        {" "}Page {page} of {pageCount}{" "}
        <button disabled={page >= pageCount} onClick={() => setPage(page + 1)}>Next</button>
      </nav>
    </main>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("Jobs dashboard root is missing");
createRoot(root).render(<JobsDashboard />);
