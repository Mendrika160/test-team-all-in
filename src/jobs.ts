type Status = "Queued" | "Completed" | "Failed";
export type StatusFilter = "All" | Status;

type Job = {
  id: number;
  name: string;
  status: Status;
};

const jobs: readonly Job[] = [
  { id: 1, name: "Refresh coach directory", status: "Completed" },
  { id: 2, name: "Export attendance", status: "Queued" },
  { id: 3, name: "Publish reminder digest", status: "Completed" },
  { id: 4, name: "Sync appointment changes", status: "Failed" },
  { id: 5, name: "Update availability", status: "Completed" },
  { id: 6, name: "Send booking confirmations", status: "Failed" },
  { id: 7, name: "Archive old exports", status: "Failed" },
  { id: 8, name: "Generate weekly review", status: "Failed" },
];

export const pageSize = 3;

export function getJobsPage(status: StatusFilter, page: number) {
  const start = (page - 1) * pageSize;
  const pageRows = status === "All" ? jobs : jobs.filter((job) => job.status === status);
  
  const rows = pageRows.slice(start, start + pageSize);
    

  return { rows, total: pageRows.length };
}
