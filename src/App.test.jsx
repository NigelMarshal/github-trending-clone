import { readFileSync } from "node:fs";
import axios from "axios";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import App from "./App";
import DeveloperList from "./components/Developers/DeveloperList";
import RepoList from "./components/Repositories/RepoList";

//The real icons come from an outside service
vi.mock("@iconify/react", () => ({ Icon: () => null }));

//Answers with the real sample files, unless a test gives another answer
let answer;
beforeEach(() => {
  answer = (address) => JSON.parse(readFileSync("public" + address, "utf8"));
  vi.spyOn(axios, "get").mockImplementation(async (address) => ({
    data: answer(address),
  }));
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const show = (list) =>
  render(
    <QueryClientProvider
      client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
    >
      <MemoryRouter>{list}</MemoryRouter>
    </QueryClientProvider>
  );

test("the repositories page shows all sample repositories", async () => {
  show(<RepoList />);
  expect(await screen.findAllByRole("article")).toHaveLength(8);
  expect(screen.getByRole("link", { name: /tiny-router/ })).toBeTruthy();
  expect(screen.getByText("12,840")).toBeTruthy();
});

test("the developers page shows all sample developers", async () => {
  show(<DeveloperList />);
  expect(await screen.findAllByRole("article")).toHaveLength(8);
  expect(screen.getByRole("link", { name: "Sample Ana" })).toBeTruthy();
  expect(screen.getByRole("link", { name: /tiny-router/ })).toBeTruthy();
});

test("a failed request shows the error text", async () => {
  answer = () => {
    throw new Error("Network Error");
  };
  show(<RepoList />);
  expect(await screen.findByText("Network Error")).toBeTruthy();
});

const repo = {
  rank: 1,
  username: "ana",
  repositoryName: "router",
  url: "https://github.com/ana/router",
  totalStars: 0,
  forks: 0,
  starsSince: 0,
};

test.each([
  ["a web page", "<!doctype html><p>index</p>"],
  ["an object", { message: "rate limit" }],
  ["an empty item", [null]],
  ["an item without its fields", [{ rank: 1 }]],
  ["a repository without a star count", [{ ...repo, totalStars: undefined }]],
  ["a repository with an empty builder", [{ ...repo, builtBy: [null] }]],
])("a wrong answer shows the error text: %s", async (_, wrong) => {
  answer = () => wrong;
  show(<RepoList />);
  expect(await screen.findByText(/not a complete list/)).toBeTruthy();
  cleanup();
  show(<DeveloperList />);
  expect(await screen.findByText(/not a complete list/)).toBeTruthy();
});

test("a repository with zero stars and no builders is shown", async () => {
  answer = () => [repo];
  show(<RepoList />);
  expect(await screen.findAllByRole("article")).toHaveLength(1);
});

test("a developer without a popular repository is shown", async () => {
  answer = () => [
    { rank: 1, username: "ana", name: "Ana", url: "https://github.com/ana" },
  ];
  show(<DeveloperList />);
  expect(await screen.findByRole("link", { name: "Ana" })).toBeTruthy();
  expect(screen.queryByText("Popular repo")).toBeNull();
});

test("the language filter shows only the repositories in that language", async () => {
  show(<RepoList />);
  await screen.findAllByRole("article");
  const choose = (option) => {
    fireEvent.keyDown(screen.getByRole("combobox", { name: "Language" }), {
      key: "ArrowDown",
    });
    fireEvent.click(screen.getByRole("option", { name: option }));
  };

  choose("TypeScript");
  const cards = screen.getAllByRole("article");
  expect(cards).toHaveLength(2);
  cards.forEach((card) =>
    expect(within(card).getByText("TypeScript")).toBeTruthy()
  );

  choose("Any language");
  expect(screen.getAllByRole("article")).toHaveLength(8);
});

test.each(["/trending", "/developers"])(
  "%s has one main heading and a name on every link",
  async (address) => {
    window.history.pushState({}, "", address);
    render(<App />);
    await screen.findAllByRole("article");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.queryAllByRole("link", { name: "" })).toHaveLength(0);
  }
);

test("an unknown address leads to the repositories page", async () => {
  window.history.pushState({}, "", "/nothing-here");
  render(<App />);
  expect(await screen.findAllByRole("article")).toHaveLength(8);
  expect(window.location.pathname).toBe("/trending");
});
