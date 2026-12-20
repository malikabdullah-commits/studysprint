"use client";

import { useActionState } from "react";
import { addCardAction, type CardFormState } from "./actions";

const initialState: CardFormState = {};

type Field = "front" | "back";

const FIELDS: { name: Field; label: string; placeholder: string }[] = [
  { name: "front", label: "Front (question)", placeholder: "e.g. Hello" },
  { name: "back", label: "Back (answer)", placeholder: "e.g. Hola" },
];

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCardAction.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} noValidate className="flex flex-col gap-3 rounded-lg border border-neutral-200 p-4">
      <h2 className="font-semibold">Add card</h2>
      {FIELDS.map((field) => {
        const error = state.errors?.[field.name];
        const errorId = `card-${field.name}-error`;
        return (
          <div key={field.name} className="flex flex-col gap-1">
            <label htmlFor={`card-${field.name}`} className="text-sm font-medium">
              {field.label}
            </label>
            <textarea
              id={`card-${field.name}`}
              name={field.name}
              rows={2}
              defaultValue={state.values?.[field.name]}
              placeholder={field.placeholder}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              className="rounded-md border border-neutral-300 px-3 py-2"
            />
            {error && (
              <p id={errorId} role="alert" className="text-sm text-red-700">
                {error}
              </p>
            )}
          </div>
        );
      })}
      {state.formError && (
        <p role="alert" className="text-sm text-red-700">
          {state.formError}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-md bg-neutral-900 px-4 py-2 text-white disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save card"}
      </button>
    </form>
  );
}
