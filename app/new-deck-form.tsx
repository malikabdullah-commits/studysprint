"use client";

import { useActionState } from "react";
import { createDeckAction, type DeckFormState } from "./actions";

const initialState: DeckFormState = {};

export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2 sm:flex-row sm:items-start" noValidate>
      <div className="flex flex-1 flex-col gap-1">
        <label htmlFor="deck-name" className="text-sm font-medium">
          New deck
        </label>
        <input
          id="deck-name"
          name="name"
          defaultValue={state.name}
          placeholder="e.g. Spanish verbs"
          maxLength={200}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className="rounded-md border border-neutral-300 px-3 py-2"
        />
        {state.error && (
          <p id="deck-name-error" role="alert" className="text-sm text-red-700">
            {state.error}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-neutral-900 px-4 py-2 text-white disabled:opacity-60 sm:mt-6"
      >
        {pending ? "Creating…" : "Create deck"}
      </button>
    </form>
  );
}
