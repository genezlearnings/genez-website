"use client";

import { Check, ChevronDown } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

export type SelectOption = {
  value: string;
  label: string;
};

type CustomSelectProps = {
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly SelectOption[];
  /** Shown when `value` is empty (no selection). */
  placeholder?: string;
  disabled?: boolean;
  className?: string;
};

export function CustomSelect({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled = false,
  className = "",
}: CustomSelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const labelId = `${selectId}-label`;
  const listboxId = `${selectId}-listbox`;

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : undefined;
  const displayLabel = selectedOption?.label ?? placeholder ?? options[0]?.label ?? "";
  const showingPlaceholder = !selectedOption && Boolean(placeholder);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  const selectIndex = useCallback(
    (index: number) => {
      const option = options[index];
      if (!option) return;
      onChange(option.value);
      close();
    },
    [close, onChange, options],
  );

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const item = listRef.current.children[highlightedIndex] as HTMLElement | undefined;
    item?.scrollIntoView({ block: "nearest" });
  }, [highlightedIndex, open]);

  const openMenu = useCallback(() => {
    setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  }, [selectedIndex]);

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) {
          openMenu();
        } else {
          setHighlightedIndex((index) => Math.min(index + 1, options.length - 1));
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!open) {
          openMenu();
        } else {
          setHighlightedIndex((index) => Math.max(index - 1, 0));
        }
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (open) {
          selectIndex(highlightedIndex);
        } else {
          openMenu();
        }
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          close();
        }
        break;
      case "Home":
        if (open) {
          event.preventDefault();
          setHighlightedIndex(0);
        }
        break;
      case "End":
        if (open) {
          event.preventDefault();
          setHighlightedIndex(options.length - 1);
        }
        break;
      default:
        break;
    }
  };

  return (
    <div
      ref={containerRef}
      className={`custom-select ${open ? "custom-select--open" : ""} ${className}`.trim()}
    >
      <span id={labelId} className="contact-form-label">
        {label}
      </span>

      <button
        ref={triggerRef}
        type="button"
        id={selectId}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelId}
        aria-controls={open ? listboxId : undefined}
        className="custom-select-trigger"
        onClick={() => {
          if (disabled) return;
          if (open) {
            setOpen(false);
          } else {
            openMenu();
          }
        }}
        onKeyDown={handleTriggerKeyDown}
      >
        <span
          className={`custom-select-value${showingPlaceholder ? " custom-select-value--placeholder" : ""}`}
        >
          {displayLabel}
        </span>
        <ChevronDown
          className={`custom-select-chevron ${open ? "custom-select-chevron--open" : ""}`}
          aria-hidden
        />
      </button>

      <ul
        ref={listRef}
        id={listboxId}
        role="listbox"
        aria-labelledby={labelId}
        aria-activedescendant={
          open && options[highlightedIndex]
            ? `${selectId}-option-${options[highlightedIndex].value}`
            : undefined
        }
        className={`custom-select-menu ${open ? "custom-select-menu--open" : ""}`}
        aria-hidden={!open}
      >
        {options.map((option, index) => {
          const isSelected = option.value === value;
          const isHighlighted = index === highlightedIndex;

          return (
            <li
              key={option.value}
              id={`${selectId}-option-${option.value}`}
              role="option"
              aria-selected={isSelected}
              className={[
                "custom-select-option",
                isSelected ? "custom-select-option--selected" : "",
                isHighlighted ? "custom-select-option--highlighted" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onMouseEnter={() => setHighlightedIndex(index)}
              onClick={() => selectIndex(index)}
            >
              <span className="custom-select-option-label">{option.label}</span>
              {isSelected ? (
                <Check className="custom-select-option-check" aria-hidden />
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
