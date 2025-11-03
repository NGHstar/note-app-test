import { expect, test } from "vitest";
import NoteApp from "../NoteApp";
import { fireEvent, render, screen } from "../../test-utils";
import { NotesProvider } from "../../context/NotesContext";

function addNote(notes) {
  const titleInput = screen.getByPlaceholderText(/note title/i);
  const descInput = screen.getByPlaceholderText(/note description/i);
  const addBtn = screen.getByRole("button");
  notes.forEach((note) => {
    fireEvent.change(titleInput, { target: { value: note.title } });
    fireEvent.change(descInput, {
      target: { value: note.description },
    });
    fireEvent.click(addBtn);
  });
}

test("note app #1: input should be empty after submit", () => {
  // ---
  render(<NoteApp sortBy="latest" />);
  addNote([{ title: "n1 title", description: "n1 description" }]);
  const titleInput = screen.getByPlaceholderText(/note title/i);
  expect(titleInput.textContent).toBe("");
});

test("note app #2: add multiple items", () => {
  // ---
  render(<NoteApp sortBy="latest" />);
  addNote([
    { title: "n1 title", description: "n1 description" },
    { title: "n1 title", description: "n1 description" },
    { title: "n1 title", description: "n1 description" },
  ]);
  const notes = screen.getAllByText(/n1 title/i);
  expect(notes.length).toBe(3);
});

test("note app #3: shouldn't have completed class when init", () => {
  // ---
  render(<NoteApp sortBy="latest" />);
  addNote([{ title: "n1 title", description: "n1 description" }]);
  const note = screen.getByTestId(/note-item/i);
  expect(note).not.toHaveClass("completed");
});

test("note app #4: should have completed class after check", () => {
  // ---
  render(<NoteApp sortBy="latest" />);
  addNote([{ title: "n1 title", description: "n1 description" }]);
  const note = screen.getByTestId(/note-item/i);
  const checkbox = screen.getByRole("checkbox");
  fireEvent.click(checkbox);
  expect(note).toHaveClass("completed");
});
