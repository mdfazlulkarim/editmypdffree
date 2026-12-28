/** The switch for keeping unsaved work on this device. The start page offers to carry on with it. */
import { useState } from "react";
import { clearDraft, setDraftsEnabled } from "../../engine/client";
import { useStore } from "../../store";
import { Button, Check } from "./controls";
import { DRAFT } from "./strings";
import { remember, remembered } from "./uiStore";

// the switch in About is honoured from the first change on
if (!remembered("drafts", true)) void setDraftsEnabled(false);

export function DraftSwitch() {
  const [on, setOn] = useState(() => remembered("drafts", true));
  return (
    <>
      <Check
      label={DRAFT.setting}
      hint={DRAFT.settingHint}
      checked={on}
      onChange={(next) => {
        setOn(next);
        remember("drafts", next);
        void setDraftsEnabled(next);
      }}
      />
      <Button
        block
        onClick={() => {
          void clearDraft();
          useStore.getState().toast(DRAFT.removed);
        }}
      >
        {DRAFT.remove}
      </Button>
    </>
  );
}
