"use client";

import { useActionState } from "react";
import { createDeckAction, type DeckFormState } from "./actions";
import { field, fieldError, primaryButton } from "./ui";

const initialState: DeckFormState = {};

export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="font-semibold">
        New deck
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          defaultValue={state.name}
          placeholder="e.g. Spanish verbs"
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className={`${field} sm:flex-1`}
        />
        <button type="submit" disabled={pending} className={primaryButton}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.error && (
        <p id="deck-name-error" role="alert" className={fieldError}>
          {state.error}
        </p>
      )}
    </form>
  );
}
