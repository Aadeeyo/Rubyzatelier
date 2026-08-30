"use client";

import { useState } from "react";
import { toast } from "sonner";
import { submitReview } from "@/app/(storefront)/review/actions";
import { HeelIcon } from "@/components/icons";

const HEEL_SIZES = [20, 24, 28, 32, 36];

export function ReviewForm({
  orderId,
  initialRating,
}: {
  orderId: string;
  initialRating?: number;
}) {
  const [rating, setRating] = useState(initialRating && initialRating >= 1 && initialRating <= 5 ? initialRating : 0);
  const [hoverRating, setHoverRating] = useState(0);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (rating < 1) {
      toast.error("Please choose a rating first.");
      return;
    }

    setSaving(true);
    try {
      const result = await submitReview({ orderId, rating, note: note || undefined });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      setSubmitted(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-cocoa/15 bg-cream p-8 text-center">
        <p className="font-display text-2xl text-espresso">Thank you for sharing.</p>
        <p className="mt-2 font-sans text-espresso/60">
          We&apos;re so glad you took the time to tell us how it felt to wear Rubyzatelier.
        </p>
      </div>
    );
  }

  const activeRating = hoverRating || rating;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center gap-8">
      <div className="flex items-end gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setRating(n)}
            onMouseEnter={() => setHoverRating(n)}
            onMouseLeave={() => setHoverRating(0)}
            className="text-terracotta transition-transform hover:scale-110"
            aria-label={`Rate ${n} out of 5`}
          >
            <HeelIcon size={HEEL_SIZES[n - 1]} filled={n <= activeRating} />
          </button>
        ))}
      </div>

      <label className="w-full flex flex-col gap-1 font-sans text-espresso/70">
        Tell us more (optional)
        <textarea
          rows={4}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What did you love? How did it make you feel?"
          className="rounded-lg border border-cocoa/25 bg-ivory px-4 py-2 text-espresso outline-none focus:border-terracotta"
        />
      </label>

      <button
        type="submit"
        disabled={saving}
        className="w-fit rounded-full bg-terracotta px-8 py-3 font-sans text-lg text-ivory transition-transform hover:scale-105 disabled:opacity-50"
      >
        {saving ? "Submitting…" : "Submit Review"}
      </button>
    </form>
  );
}
