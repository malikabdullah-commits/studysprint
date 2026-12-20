"use client";

import { useActionState } from "react";
import { field, fieldError, primaryButton } from "@/app/ui";
import { addCardAction, type CardFormState } from "./actions";

const initialState: CardFormState = {};

type Field = "front" | "back";

const FIELDS: { name: Field; label: string; placeholder: string }[] = [
  { name: "front", label: "Front: the question", placeholder: "e.g. Hello" },
  { name: "back", label: "Back: the answer", placeholder: "e.g. Hola" },
];

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCardAction.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4 rounded-xl bg-ink/[0.04] p-5">
      <h2 className="text-xl font-bold">Add a card</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => {
          const error = state.errors?.[f.name];
          const errorId = `card-${f.name}-error`;
          return (
            <div key={f.name} className="flex flex-col gap-1.5">
              <label htmlFor={`card-${f.name}`} className="font-semibold">
                {f.label}
              </label>
              <textarea
                id={`card-${f.name}`}
                name={f.name}
                rows={2}
                defaultValue={state.values?.[f.name]}
                placeholder={f.placeholder}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={`${field} resize-y`}
              />
              {error && (
                <p id={errorId} role="alert" className={fieldError}>
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {state.formError && (
        <p role="alert" className={fieldError}>
          {state.formError}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${primaryButton} self-start`}>
        {pending ? "Saving…" : "Save card"}
      </button>
    </form>
  );
}
