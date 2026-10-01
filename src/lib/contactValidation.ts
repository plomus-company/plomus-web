// Shared with the API; limits count UTF-16 code units after trimming.
export const contactFieldLimits = {
  name: 120, email: 254, company: 200, topic: 80, message: 10000, ref: 120,
} as const;

// Follow the visible form order when choosing the first invalid field.
export const contactTextFields = ["name", "company", "email", "message"] as const;
export type ContactTextField = (typeof contactTextFields)[number];
export type ContactFieldErrors = Partial<Record<ContactTextField, string>>;

const labels: Record<ContactTextField, string> = {
  name: "이름", company: "회사·소속", email: "이메일", message: "메시지",
};

export function getContactFieldErrors(values: Record<string, unknown>): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  for (const field of contactTextFields) {
    const value = values[field] ?? "";
    if (typeof value !== "string") {
      errors[field] = `${labels[field]} 항목을 확인해 주세요.`;
      continue;
    }
    const normalized = value.trim();
    if (field !== "company" && !normalized) {
      errors[field] = `${labels[field]} 항목을 입력해 주세요.`;
    } else if (normalized.length > contactFieldLimits[field]) {
      errors[field] = `${labels[field]} 항목은 ${contactFieldLimits[field]}자 이하로 줄여 주세요.`;
    } else if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      errors[field] = "회신받을 이메일을 example@company.com 형식으로 입력해 주세요.";
    }
  }
  return errors;
}

export function focusFirstContactError(form: HTMLFormElement, errors: ContactFieldErrors) {
  for (const field of contactTextFields) {
    if (!errors[field]) continue;
    const control = form.elements.namedItem(field);
    if (control && "focus" in control && typeof control.focus === "function") {
      control.focus();
      return;
    }
  }
}
