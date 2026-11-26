import assert from "node:assert/strict";
import { test } from "node:test";
import { getJobsPage } from "./src/jobs.ts";

test("returns all jobs across pages with the full count", () => {
  const firstPage = getJobsPage("All", 1);
  const secondPage = getJobsPage("All", 2);
  const thirdPage = getJobsPage("All", 3);

  assert.deepEqual(firstPage.rows.map((job) => job.id), [1, 2, 3]);
  assert.deepEqual(secondPage.rows.map((job) => job.id), [4, 5, 6]);
  assert.deepEqual(thirdPage.rows.map((job) => job.id), [7, 8]);

  assert.equal(firstPage.total, 8);
  assert.equal(secondPage.total, 8);
  assert.equal(thirdPage.total, 8);
});

test("filters failed jobs before pagination and returns the matching count", () => {
  const firstPage = getJobsPage("Failed", 1);
  const secondPage = getJobsPage("Failed", 2);

  assert.deepEqual(firstPage.rows.map((job) => job.id), [4, 6, 7]);
  assert.deepEqual(secondPage.rows.map((job) => job.id), [8]);

  assert.equal(firstPage.total, 4);
  assert.equal(secondPage.total, 4);
});

test("returns only completed jobs with the matching count", () => {
  const firstPage = getJobsPage("Completed", 1);
  const secondPage = getJobsPage("Completed", 2);

  assert.deepEqual(firstPage.rows.map((job) => job.id), [1, 3, 5]);
  assert.deepEqual(secondPage.rows, []);

  assert.equal(firstPage.total, 3);
  assert.equal(secondPage.total, 3);
});

test("returns only queued jobs with the matching count", () => {
  const firstPage = getJobsPage("Queued", 1);
  const secondPage = getJobsPage("Queued", 2);

  assert.deepEqual(firstPage.rows.map((job) => job.id), [2]);
  assert.deepEqual(secondPage.rows, []);

  assert.equal(firstPage.total, 1);
  assert.equal(secondPage.total, 1);
});

