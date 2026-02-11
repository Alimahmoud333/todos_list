import { useMemo, useState, useEffect } from "react";
import Todo from "./Todo";
import TodosProvider, { TodosContext, useTodos, useTodosDispatch } from "../context/todosContext";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import { useToast } from "../context/toastProvider";

export default function TodosList() {
  const [inputs, setInputs] = useState({ title: "", details: "" });

  

//reducer

  const todos =useTodos();
  const dispatch = useTodosDispatch();



  const [displayTodoType, setDisplayTodoType] = useState("all");

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [dialogTodo, setDialogTodo] = useState(null);

  const { showhidetoast } = useToast();

  const completedTodos = useMemo(() => {
    return todos.filter((t) => t.isCompleted);
  }, [todos]);

  const NotcompletedTodos = useMemo(() => {
    return todos.filter((t) => !t.isCompleted);
  }, [todos]);

  let TodosToBeRendered = todos;

  if (displayTodoType === "completed") {
    TodosToBeRendered = completedTodos;
  } else if (displayTodoType === "non-completed") {
    TodosToBeRendered = NotcompletedTodos;
  }

  // ✅ get from localStorage on mount
  useEffect(() => {
    dispatch({ type: "get" });
  }, [dispatch]);

  function handleAddClick() {
    dispatch({
      type: "added",
      payload: { newTitle: inputs.title, newDetails: inputs.details },
    });

    showhidetoast("added successfully");
    setInputs({ title: "", details: "" });
  }

  let emptyMessage = "todo not found";
  if (displayTodoType === "completed") {
    emptyMessage = "completed todos empty";
  } else if (displayTodoType === "non-completed") {
    emptyMessage = "no todos not completed";
  }

  // ===== DELETE =====
  function handleDeleteDialogClose() {
    setShowDeleteDialog(false);
    setDialogTodo(null);
  }

  function openDeleteDialog(todo) {
    setDialogTodo(todo);
    setShowDeleteDialog(true);
  }

  function handleDeleteConfirm() {
    if (!dialogTodo) return;

    // ✅ send correct payload shape (id)
    dispatch({ type: "deleted", payload: { id: dialogTodo.id } });

    handleDeleteDialogClose();
    showhidetoast("todo deleted successfully!");
  }

  // ===== UPDATE =====
  function handleUpdateDialogClose() {
    setShowUpdateDialog(false);
    setDialogTodo(null);
  }

  function openUpdateDialog(todo) {
    setDialogTodo(todo);
    setShowUpdateDialog(true);
  }

  function handleUpdateConfirm() {
    if (!dialogTodo) return;

    // ✅ send correct payload shape (id/title/details)
    dispatch({
      type: "updated",
      payload: {
        id: dialogTodo.id,
        title: dialogTodo.title,
        details: dialogTodo.details,
      },
    });

    handleUpdateDialogClose();
    showhidetoast(`${dialogTodo.title} updated successfully`);
  }

  const todojsx = TodosToBeRendered.map((t) => (
    <Todo
      key={t.id}
      todo={t}
      showDelete={openDeleteDialog}
      showUpdate={openUpdateDialog}
    />
  ));

  return (
    // ✅ Context now provides todos + dispatch
    < >
      {/* DELETE DIALOG */}
      <Dialog
        open={showDeleteDialog}
        onClose={handleDeleteDialogClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description">
        <DialogTitle id="alert-dialog-title">{"Deleted Todo?"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to delete?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDialogClose}>Disagree</Button>
          <Button onClick={handleDeleteConfirm} autoFocus>
            Agree
          </Button>
        </DialogActions>
      </Dialog>

      {/* UPDATE DIALOG */}
      <Dialog
        open={showUpdateDialog}
        onClose={handleUpdateDialogClose}
        aria-labelledby="update-dialog-title"
        aria-describedby="update-dialog-description">
        <DialogTitle id="update-dialog-title">{"Update todo"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="update-dialog-description">
            <TextField
              margin="dense"
              label="Title"
              variant="standard"
              fullWidth
              value={dialogTodo?.title ?? ""}
              onChange={(e) => {
                setDialogTodo((prev) => ({ ...prev, title: e.target.value }));
              }}
            />

            <TextField
              margin="dense"
              label="Details"
              variant="standard"
              fullWidth
              value={dialogTodo?.details ?? ""}
              onChange={(e) => {
                setDialogTodo((prev) => ({
                  ...prev,
                  details: e.target.value,
                }));
              }}
            />
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateDialogClose}>Disagree</Button>
          <Button onClick={handleUpdateConfirm} autoFocus>
            Agree
          </Button>
        </DialogActions>
      </Dialog>

      {/* MAIN UI */}
      <div className="vh-100 d-flex align-items-center ps-5 bg-white justify-content-center">
        <div className="card shadow-lg border-0" style={{ width: "420px" }}>
          <div className="card-header text-center fw-bold fs-4">مهامي</div>

          <div className="d-flex justify-content-center my-3">
            <div className="btn-group" role="group">
              <button
                className={`btn ${
                  displayTodoType === "non-completed"
                    ? "active bg-secondary text-white"
                    : ""
                }`}
                type="button"
                onClick={() => setDisplayTodoType("non-completed")}>
                Not Completed
              </button>

              <button
                className={`btn  ${
                  displayTodoType === "all"
                    ? "active bg-secondary text-white"
                    : ""
                }`}
                type="button"
                onClick={() => setDisplayTodoType("all")}>
                All
              </button>

              <button
                className={`btn  ${
                  displayTodoType === "completed"
                    ? "active bg-secondary text-white"
                    : ""
                }`}
                type="button"
                onClick={() => setDisplayTodoType("completed")}>
                Completed
              </button>
            </div>
          </div>

          <div className="card-body">
            {TodosToBeRendered.length === 0 ? (
              <p className="text-center text-muted fw-semibold">
                {emptyMessage}
              </p>
            ) : (
              todojsx
            )}
          </div>

          <div className="card-footer d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="title..."
              value={inputs.title ?? ""}
              onChange={(e) =>
                setInputs((prev) => ({ ...prev, title: e.target.value }))
              }
            />

            <input
              type="text"
              className="form-control"
              placeholder="details..."
              value={inputs.details ?? ""}
              onChange={(e) =>
                setInputs((prev) => ({ ...prev, details: e.target.value }))
              }
            />

            <button
              className="btn btn-danger px-4"
              onClick={handleAddClick}
              type="button">
              إضافة
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
