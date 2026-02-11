import { TodosContext, useTodosDispatch } from "../context/todosContext";
import {  useToast } from "../context/toastProvider";

export default function Todo({ todo, showDelete, showUpdate }) {

  const dispatch = useTodosDispatch();


  const { showhidetoast } = useToast();

  function handleCheckClick() {

    dispatch({ type:"toggledCompleted", payload: todo });

    showhidetoast("comleted successfully");
  }

  function openDeleteDialog() {
    showDelete(todo);
  }

  function openUpdateDialog() {
    showUpdate(todo);
  }

  return (
    <div className="p-3 mb-3 rounded text-white bg-primary d-flex justify-content-between align-items-center">
      <div>
        <div className="fw-bold">{todo.title}</div>
        <small className="opacity-75">{todo.details}</small>
      </div>

      <div className="d-flex gap-2">
        <button
          className={`btn btn-light btn-sm rounded-circle ${todo.isCompleted ? "bg-success" : ""} `}
          onClick={handleCheckClick}>
          ✓
        </button>
        <button
          className="btn btn-warning btn-sm rounded-circle text-white"
          onClick={openUpdateDialog}>
          ✎
        </button>
        <button
          className="btn btn-danger btn-sm rounded-circle"
          onClick={openDeleteDialog}>
          🗑
        </button>
      </div>
    </div>
  );
}
