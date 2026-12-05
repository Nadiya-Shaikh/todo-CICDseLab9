import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  addTodo,
  toggleTodo,
  deleteTodo,
} from "../src/todoUtils.js";

describe("Todo App Tests", () => {

    it("should demonstrate a failing test", () => {
  assert.equal(2 + 2, 5);
});

  it("should add a new task", () => {
    const result = addTodo([], "Study React");

    assert.equal(result.length, 1);
    assert.equal(result[0].title, "Study React");
  });

  it("should mark a task completed", () => {
    const todos = [
      { id: 1, title: "Study", completed: false },
    ];

    const result = toggleTodo(todos, 1);

    assert.equal(result[0].completed, true);
  });

  it("should delete a task", () => {
    const todos = [
      { id: 1, title: "Study", completed: false },
    ];

    const result = deleteTodo(todos, 1);

    assert.equal(result.length, 0);
  });

});