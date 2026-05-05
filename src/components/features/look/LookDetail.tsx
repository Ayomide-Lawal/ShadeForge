"use client";

import {
  KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { Trash2 } from "lucide-react";
import { api } from "../../../../convex/_generated/api";
import type { Id } from "../../../../convex/_generated/dataModel";
import { Badge, Button, ConfirmDialog, useToast } from "@/components/ui";
import { ArmorSlotRow } from "@/components/features/look/ArmorSlotRow";
import { cn } from "@/lib/utils";
import type { GuardianClass, LookArmorSlot } from "@/lib/types";

const NAME_MIN = 1;
const NAME_MAX = 60;

const CLASS_BADGE: Record<GuardianClass, "hunter" | "warlock" | "titan"> = {
  Hunter: "hunter",
  Warlock: "warlock",
  Titan: "titan",
};

type LookDetailLook = {
  _id: Id<"looks">;
  name: string;
  guardianClass: GuardianClass;
  styleRationale: string;
  colorPalette: string[];
  armorSlots: LookArmorSlot[];
  isOwner: boolean;
  ownerUsername: string;
  forgedFromId?: Id<"looks">;
  forgeCount: number;
};

type LookDetailProps = {
  look: LookDetailLook;
};

export function LookDetail({ look }: LookDetailProps) {
  const router = useRouter();
  const { toast } = useToast();
  const renameLook = useMutation(api.looks.rename);
  const deleteLook = useMutation(api.looks.remove);

  // pendingName holds the in-flight rename so we render optimistically while
  // the mutation lands; when null, we render the server-side `look.name`.
  const [pendingName, setPendingName] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(look.name);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const displayName = pendingName ?? look.name;

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const startEdit = useCallback(() => {
    if (!look.isOwner) return;
    setDraft(displayName);
    setEditing(true);
  }, [look.isOwner, displayName]);

  const cancelEdit = useCallback(() => {
    setDraft(displayName);
    setEditing(false);
  }, [displayName]);

  const commitEdit = useCallback(async () => {
    const trimmed = draft.trim();
    if (trimmed.length < NAME_MIN) {
      // Reject empty — keep editor open and refocus.
      inputRef.current?.focus();
      return;
    }
    if (trimmed === displayName) {
      setEditing(false);
      return;
    }
    setPendingName(trimmed);
    setEditing(false);
    try {
      await renameLook({ id: look._id, name: trimmed });
      toast(`Renamed to ${trimmed}`, "success");
    } catch {
      toast("Couldn't rename. Try again.", "error");
    } finally {
      setPendingName(null);
    }
  }, [draft, displayName, renameLook, look._id, toast]);

  const onNameKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      void commitEdit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
    }
  };

  const onConfirmDelete = useCallback(async () => {
    setDeleting(true);
    try {
      await deleteLook({ id: look._id });
      toast("Look deleted.", "default");
      router.push("/vault");
    } catch {
      setDeleting(false);
      setConfirmOpen(false);
      toast("Couldn't delete. Try again.", "error");
    }
  }, [deleteLook, look._id, router, toast]);

  return (
    <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
      <div>
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex-1">
            {editing ? (
              <input
                ref={inputRef}
                value={draft}
                maxLength={NAME_MAX}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onNameKeyDown}
                onBlur={() => void commitEdit()}
                aria-label="Rename look"
                className={cn(
                  "w-full bg-transparent font-heading text-3xl text-ghost outline-none",
                  "border-b border-forge",
                )}
              />
            ) : (
              <h1
                className={cn(
                  "font-heading text-3xl text-ghost sm:text-4xl",
                  look.isOwner &&
                    "cursor-text rounded-sm hover:text-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge",
                )}
                tabIndex={look.isOwner ? 0 : undefined}
                onClick={startEdit}
                onKeyDown={(e) => {
                  if (look.isOwner && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    startEdit();
                  }
                }}
                title={look.isOwner ? "Click to rename" : undefined}
              >
                {displayName}
              </h1>
            )}
            <p className="mt-2 text-sm text-fade">
              by @{look.ownerUsername}
              {look.forgeCount > 0 ? (
                <>
                  {" · "}
                  Forged by {look.forgeCount}{" "}
                  {look.forgeCount === 1 ? "Guardian" : "Guardians"}
                </>
              ) : null}
            </p>
          </div>
          <Badge variant={CLASS_BADGE[look.guardianClass]}>
            {look.guardianClass}
          </Badge>
        </header>

        {look.colorPalette.length > 0 ? (
          <div
            className="mt-6 flex gap-2"
            aria-label="Color palette"
          >
            {look.colorPalette.map((hex, index) => (
              <span
                key={`${hex}-${index}`}
                className="h-6 w-6 rounded-pill border border-edge"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
        ) : null}

        <div className="mt-8 flex flex-col gap-6">
          {look.armorSlots.map((slot) => (
            <ArmorSlotRow
              key={`${slot.slot}-${slot.itemHash}`}
              armorSlot={slot}
              iconSize={64}
              showRationale
            />
          ))}
        </div>

        <p className="mt-8 text-base leading-relaxed text-mist">
          {look.styleRationale}
        </p>
      </div>

      <aside className="flex flex-col gap-3">
        {look.isOwner ? (
          <>
            <Button
              variant="secondary"
              fullWidth
              onClick={startEdit}
              disabled={editing}
            >
              Rename
            </Button>
            <button
              type="button"
              disabled
              title="Sharing lands in Phase 3"
              className={cn(
                "rounded-button border border-edge bg-lift px-6 py-3 text-base font-medium text-fade",
                "cursor-not-allowed opacity-60",
              )}
            >
              Share to Community (soon)
            </button>
            <Button
              variant="secondary"
              fullWidth
              icon={<Trash2 size={16} aria-hidden />}
              onClick={() => setConfirmOpen(true)}
              className="border-crimson/40 text-crimson hover:bg-crimson/10"
            >
              Delete Look
            </Button>
          </>
        ) : (
          <button
            type="button"
            disabled
            title="Forge This lands in Phase 3"
            className={cn(
              "rounded-button border border-edge bg-lift px-6 py-3 text-base font-medium text-fade",
              "cursor-not-allowed opacity-60",
            )}
          >
            Forge This (soon)
          </button>
        )}
      </aside>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this look?"
        message={`Delete ${displayName}? This can't be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        busy={deleting}
        onCancel={() => {
          if (!deleting) setConfirmOpen(false);
        }}
        onConfirm={() => void onConfirmDelete()}
      />
    </div>
  );
}
