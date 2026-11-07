// Must stay the first import: this island is bundled on its own for the
// browser, so the token fixes have to apply here too, before Tokens.tsx.
import "../data/tokenOverrides.ts"
import * as React from "react"
import { FormField } from "../design-system/Components/Molecules/FormField.tsx"
import { Button } from "../design-system/Components/Atoms/Button.tsx"
import { Link } from "../design-system/Components/Atoms/Link.tsx"
import { Surface } from "../design-system/Components/Atoms/Surface.tsx"
import { Text } from "../design-system/Components/Atoms/Text.tsx"
import { theme } from "../design-system/DesignSystem/Tokens.tsx"
import { RadioCards } from "./RadioCards.tsx"
import { TextareaField } from "./Textarea.tsx"
import { contact, form, needOptions, site, type NeedOption } from "../data/content.ts"
import { bindButton, markMotionReady } from "../scripts/motionKit.ts"

// The contact form: the only island on the page (client:visible).
//
// It sits on a light Surface inside the dark contact section, because the
// form atoms (FormLabel, HelperText, ErrorText, the sage focus ring) are
// built for light surfaces.
//
// With an endpoint it posts JSON there with fetch and shows a real success or
// failure message. Without one it never claims to send: it shows the
// composed message with a "Copy message" button and an email link.
//
// "Request this plan" buttons set window.__selectedPlan and fire a
// "plan-selected" event (inline script in index.astro); the form preselects
// that option, also when it hydrates after the click.

declare global {
  interface Window {
    __selectedPlan?: string
  }
}

type Values = { name: string; business: string; email: string; need: NeedOption | ""; message: string }
type FieldKey = "name" | "email"
type Errors = Partial<Record<FieldKey, string>>
type Status = "idle" | "sending" | "sent" | "failed" | "ready"

const FIELD_IDS: Record<keyof Values | "failed", string> = {
  name: "contact-name",
  business: "contact-business",
  email: "contact-email",
  need: "contact-need",
  message: "contact-message",
  failed: "contact-failed",
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isNeed(value: unknown): value is NeedOption {
  return typeof value === "string" && (needOptions as readonly string[]).includes(value)
}

function validate(values: Values): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = form.name.error
  const email = values.email.trim()
  if (!email) errors.email = form.email.errorEmpty
  else if (!EMAIL_PATTERN.test(email)) errors.email = form.email.errorInvalid
  return errors
}

function compose(values: Values): string {
  const lines = [
    "Hello Fernanda,",
    "",
    `${form.name.label}: ${values.name.trim()}`,
    `${form.business.label}: ${values.business.trim() || "Not given"}`,
    `${form.email.label}: ${values.email.trim()}`,
    `${form.need.label}: ${values.need || "Not given"}`,
    "",
    values.message.trim() || "No message added.",
  ]
  return lines.join("\n")
}

const panelStyle = (fill: string, color: string): React.CSSProperties => ({
  display: "grid",
  gap: theme.spacing[4],
  padding: theme.spacing[6],
  borderRadius: theme.radius.container,
  backgroundColor: fill,
  color,
})

export interface ContactFormProps {
  /** PUBLIC_FORM_ENDPOINT. Empty or missing: the copy fallback. */
  endpoint?: string
}

export default function ContactForm(props: ContactFormProps) {
  const endpoint = props.endpoint?.trim() || undefined
  const [values, setValues] = React.useState<Values>({ name: "", business: "", email: "", need: "", message: "" })
  const [errors, setErrors] = React.useState<Errors>({})
  const [submitted, setSubmitted] = React.useState(false)
  const [status, setStatus] = React.useState<Status>("idle")
  const [liveMessage, setLiveMessage] = React.useState("")
  const [copyNote, setCopyNote] = React.useState("")
  const honeypotRef = React.useRef<HTMLInputElement>(null)
  const resultHeadingRef = React.useRef<HTMLHeadingElement>(null)
  const readyAreaRef = React.useRef<HTMLTextAreaElement>(null)

  // Preselect a plan chosen before or after hydration.
  React.useEffect(() => {
    const apply = (value: unknown) => {
      if (isNeed(value)) setValues((v) => ({ ...v, need: value }))
    }
    apply(window.__selectedPlan)
    const onSelect = (event: Event) => apply((event as CustomEvent<string>).detail)
    window.addEventListener("plan-selected", onSelect)
    return () => window.removeEventListener("plan-selected", onSelect)
  }, [])

  React.useEffect(() => {
    if (status === "sent" || status === "ready") resultHeadingRef.current?.focus()
  }, [status])

  // Hover and press on the form's buttons with Motion (motionKit.ts). Each
  // state renders new buttons, so bind again whenever it changes; binding
  // the same button twice does nothing.
  React.useEffect(() => {
    markMotionReady()
    document.querySelectorAll("#contact-form .ds-button").forEach(bindButton)
  }, [status])

  const update = (key: keyof Values) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    set(key, event.target.value)

  const set = (key: keyof Values, value: string) => {
    const next = { ...values, [key]: value } as Values
    setValues(next)
    if (status === "failed") setStatus("idle")
    // After the first submit, errors clear as soon as the value is fixed.
    if (submitted) setErrors(validate(next))
  }

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === "sending") return
    setSubmitted(true)
    if (honeypotRef.current?.value) return

    const found = validate(values)
    setErrors(found)
    const firstInvalid = (["name", "email"] as const).find((key) => found[key])
    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus()
      return
    }

    if (!endpoint) {
      setStatus("ready")
      return
    }

    setStatus("sending")
    setLiveMessage(form.sending)
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          business: values.business.trim(),
          email: values.email.trim(),
          need: values.need,
          message: values.message.trim(),
          _subject: form.subject,
        }),
      })
      if (!response.ok) throw new Error(`Status ${response.status}`)
      setLiveMessage("")
      setStatus("sent")
    } catch {
      setLiveMessage("")
      setStatus("failed")
    }
  }

  const onCopy = async () => {
    const text = compose(values)
    try {
      await navigator.clipboard.writeText(text)
      setCopyNote(form.copied)
    } catch {
      readyAreaRef.current?.select()
      setCopyNote(form.copyFailed)
    }
  }

  const live = (
    <p className="visually-hidden" role="status">
      {liveMessage}
    </p>
  )

  if (status === "sent") {
    return (
      <Surface>
        <div className="form-result" style={panelStyle(theme.colors.semantic.success.soft, theme.colors.text.secondary)}>
          <h3 ref={resultHeadingRef} tabIndex={-1} style={{ margin: 0, outline: "none" }}>
            <Text variant="h3" as="span">
              {form.sentHeading}
            </Text>
          </h3>
          <p>{form.sentBody(values.name.trim(), values.email.trim())}</p>
          <p>{contact.replyTime}</p>
        </div>
      </Surface>
    )
  }

  if (status === "ready") {
    const text = compose(values)
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(text)}`
    return (
      <Surface>
        <div className="form-result" style={{ display: "grid", gap: theme.spacing[4] }}>
          <h3 ref={resultHeadingRef} tabIndex={-1} style={{ margin: 0, outline: "none", color: theme.colors.text.secondary }}>
            <Text variant="h3" as="span">
              {form.readyHeading}
            </Text>
          </h3>
          <p>{form.readyBody}</p>
          <p>{contact.replyTime}</p>
          <TextareaField
            ref={readyAreaRef}
            label={form.readyFieldLabel}
            value={text}
            readOnly
            rows={9}
            id="contact-ready"
          />
          <div className="button-row">
            <Button onClick={onCopy}>{form.copy}</Button>
            <Button variant="secondary" onClick={() => setStatus("idle")}>
              {form.edit}
            </Button>
          </div>
          <p role="status" className="small">
            {copyNote}
          </p>
          <p>
            <Link href={mailto}>{form.openEmail}</Link>
          </p>
        </div>
      </Surface>
    )
  }

  return (
    <Surface>
      <form
        noValidate
        method="post"
        data-contact-form=""
        onSubmit={onSubmit}
        aria-labelledby="contact-form-heading"
        style={{ display: "grid", gap: theme.spacing[6] }}
      >
        <Text variant="h3" color="secondary" id="contact-form-heading">
          {contact.formHeading}
        </Text>
        <FormField
          id={FIELD_IDS.name}
          name="name"
          label={form.name.label}
          placeholder={form.name.placeholder}
          autoComplete="name"
          required
          value={values.name}
          onChange={update("name")}
          error={errors.name}
          announceError={submitted && Boolean(errors.name)}
        />
        <FormField
          id={FIELD_IDS.business}
          name="business"
          label={form.business.label}
          placeholder={form.business.placeholder}
          autoComplete="organization"
          value={values.business}
          onChange={update("business")}
        />
        <FormField
          id={FIELD_IDS.email}
          name="email"
          type="email"
          inputMode="email"
          label={form.email.label}
          placeholder={form.email.placeholder}
          helper={form.email.helper}
          autoComplete="email"
          required
          value={values.email}
          onChange={update("email")}
          error={errors.email}
          announceError={submitted && Boolean(errors.email) && !errors.name}
        />
        <RadioCards
          name="need"
          idPrefix={FIELD_IDS.need}
          legend={form.need.label}
          helper={form.need.helper}
          options={needOptions}
          value={values.need}
          onChange={(value) => set("need", value)}
        />
        <TextareaField
          id={FIELD_IDS.message}
          name="message"
          label={form.message.label}
          placeholder={form.message.placeholder}
          helper={form.message.helper}
          value={values.message}
          onChange={update("message")}
        />
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor="contact-website">{form.honeypot}</label>
          <input ref={honeypotRef} id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        {/* The send failure sits right next to the button that failed and is
            tied to it, so focus on the button reads it again. */}
        <div className="form-submit">
          <Button
            type="submit"
            fullWidth="always"
            loading={status === "sending"}
            aria-describedby={status === "failed" ? FIELD_IDS.failed : undefined}
          >
            {form.submit}
          </Button>
          {status === "failed" ? (
            <div
              id={FIELD_IDS.failed}
              role="alert"
              className="form-result"
              style={panelStyle(theme.colors.semantic.error.soft, theme.colors.semantic.error.strong)}
            >
              <p>{form.failedBody}</p>
            </div>
          ) : null}
        </div>
        {live}
      </form>
    </Surface>
  )
}
