// Must stay the first import: this island is bundled on its own for the
// browser, so the token fixes have to apply here too, before Tokens.tsx.
import "../data/tokenOverrides.ts"
import * as React from "react"
import { ArrowUpRight, Check, X } from "lucide-react"
import { FormField } from "../design-system/Components/Molecules/FormField.tsx"
import { Button } from "../design-system/Components/Atoms/Button.tsx"
import { HelperText } from "../design-system/Components/Atoms/HelperText.tsx"
import { Link } from "../design-system/Components/Atoms/Link.tsx"
import { Surface } from "../design-system/Components/Atoms/Surface.tsx"
import { SystemIcon } from "../design-system/Components/Atoms/SystemIcon.tsx"
import { Text } from "../design-system/Components/Atoms/Text.tsx"
import { theme } from "../design-system/DesignSystem/Tokens.tsx"
import { TextareaField } from "./Textarea.tsx"
import { contact, form, plans, PRIVACY_HREF, site } from "../data/content.ts"
import { bindButton, calmSpring, enter, exit, lift, markMotionReady, motionOK, seconds, softSpring } from "../scripts/motionKit.ts"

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
// Three fields: name, email and message, all required. Nothing else is
// asked at first contact (docs/handoff.md, "Client onboarding: two stages").
//
// Package buttons prefill the package ID even before hydration. The
// form shows the corresponding label as a removable line.
//
// Spam: with the same-site endpoint and PUBLIC_TURNSTILE_SITE_KEY set, a
// Cloudflare Turnstile box (managed mode) sits above the send button. Its
// token goes with the inquiry, with the hidden honeypot field's value and
// how long the form was open. The Worker checks all three before saving
// (contact-backend/worker.mjs).

type TurnstileApi = {
  render(container: HTMLElement, options: Record<string, unknown>): string
  reset(widgetId: string): void
  remove(widgetId: string): void
}

declare global {
  interface Window {
    __selectedPackageId?: string
    turnstile?: TurnstileApi
  }
}

const TURNSTILE_SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
/** How long a send waits for Turnstile to finish checking the visitor. */
const TOKEN_WAIT_MS = 15000

let turnstileScript: Promise<TurnstileApi> | undefined

function loadTurnstile(): Promise<TurnstileApi> {
  turnstileScript ??= new Promise((resolve, reject) => {
    const script = document.createElement("script")
    script.src = TURNSTILE_SCRIPT
    script.async = true
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile missing")))
    script.onerror = () => {
      turnstileScript = undefined
      reject(new Error("Turnstile did not load"))
    }
    document.head.append(script)
  })
  return turnstileScript
}

/**
 * Renders the Turnstile box into `ref` when a site key is given. `token()`
 * resolves with the current token, waiting for one if the check is still
 * running, or "" if none comes. `renew()` asks for a fresh one, because a
 * token works only once.
 */
function useTurnstile(siteKey: string | undefined) {
  const ref = React.useRef<HTMLDivElement>(null)
  const widgetRef = React.useRef<string>()
  const tokenRef = React.useRef("")
  const waitersRef = React.useRef<((token: string) => void)[]>([])

  React.useEffect(() => {
    if (!siteKey || !ref.current) return
    let removed = false
    const settle = (token: string) => {
      tokenRef.current = token
      if (token) waitersRef.current.splice(0).forEach((resolve) => resolve(token))
    }
    loadTurnstile()
      .then((api) => {
        if (removed || !ref.current) return
        widgetRef.current = api.render(ref.current, {
          sitekey: siteKey,
          action: "contact",
          theme: "light",
          size: "flexible",
          "response-field": false,
          callback: settle,
          "expired-callback": () => settle(""),
          "error-callback": () => settle(""),
        })
      })
      .catch(() => {})
    return () => {
      removed = true
      if (widgetRef.current) window.turnstile?.remove(widgetRef.current)
      widgetRef.current = undefined
    }
  }, [siteKey])

  const token = () =>
    tokenRef.current
      ? Promise.resolve(tokenRef.current)
      : new Promise<string>((resolve) => {
          waitersRef.current.push(resolve)
          window.setTimeout(() => resolve(tokenRef.current), TOKEN_WAIT_MS)
        })

  const renew = () => {
    tokenRef.current = ""
    if (widgetRef.current) window.turnstile?.reset(widgetRef.current)
  }

  return { ref, token, renew }
}

type Values = {
  name: string
  email: string
  message: string
  packageId: string
}
type FieldKey = "name" | "email" | "message"
const FIELD_KEYS = ["name", "email", "message"] as const
type Errors = Partial<Record<FieldKey, string>>
type Status = "idle" | "sending" | "sent" | "failed" | "ready"

const FIELD_IDS: Record<FieldKey | "failed", string> = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
  failed: "contact-failed",
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function packageLabel(packageId: string) {
  return plans.items.find((plan) => plan.id === packageId)?.need ?? ""
}

function validate(values: Values): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = form.name.error
  const email = values.email.trim()
  if (!email) errors.email = form.email.errorEmpty
  else if (!EMAIL_PATTERN.test(email)) errors.email = form.email.errorInvalid
  if (!values.message.trim()) errors.message = form.message.error
  return errors
}

function compose(values: Values): string {
  const plan = packageLabel(values.packageId)
  const lines = [
    "Hello Fernanda,",
    "",
    `${form.name.label}: ${values.name.trim()}`,
    `${form.email.label}: ${values.email.trim()}`,
    ...(plan ? [`${form.plan.label}: ${plan}`] : []),
    "",
    values.message.trim(),
  ]
  return lines.join("\n")
}

// Motion for messages (motionKit.ts): they fade and rise in, and fade and
// sink out, with transform and opacity only. Instant with reduced motion.
const IN_FROM = () => ({ opacity: 0, translate: lift("--space-2", 1) })
const IN_TO = { opacity: 1, translate: "0 0" }
const OUT_TO = () => ({ opacity: 0, translate: lift("--space-2", 1) })

/** The field's error element, found through its aria-describedby. */
function errorElement(key: FieldKey): HTMLElement | null {
  const ids = document.getElementById(FIELD_IDS[key])?.getAttribute("aria-describedby")?.split(" ") ?? []
  const id = ids.find((value) => value.endsWith("-error"))
  return id ? document.getElementById(id) : null
}

/**
 * Keeps an element mounted while it animates out. Returns whether to render
 * it and a ref for it. It animates in when it mounts.
 */
function usePresence<E extends HTMLElement>(show: boolean) {
  const ref = React.useRef<E>(null)
  const [mounted, setMounted] = React.useState(show)
  React.useEffect(() => {
    if (show) {
      setMounted(true)
      return
    }
    if (!mounted) return
    const el = ref.current
    if (!el || !motionOK()) {
      setMounted(false)
      return
    }
    let cancelled = false
    exit(el, OUT_TO()).then(() => {
      if (!cancelled) setMounted(false)
    })
    return () => {
      cancelled = true
    }
  }, [show])
  React.useLayoutEffect(() => {
    if (show && mounted && ref.current) enter(ref.current, IN_FROM(), IN_TO, calmSpring())
  }, [show, mounted])
  return { mounted: show || mounted, ref }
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
  /** PUBLIC_TURNSTILE_SITE_KEY. Used with the same-site endpoint only. */
  turnstileSiteKey?: string
}

export default function ContactForm(props: ContactFormProps) {
  const endpoint = props.endpoint?.trim() || undefined
  const sameSite = endpoint === "/api/contact"
  const turnstile = useTurnstile(sameSite ? props.turnstileSiteKey?.trim() || undefined : undefined)
  const openedAtRef = React.useRef(0)
  const [values, setValues] = React.useState<Values>({ name: "", email: "", message: "", packageId: "" })
  const plan = packageLabel(values.packageId)
  const [errors, setErrors] = React.useState<Errors>({})
  const [submitted, setSubmitted] = React.useState(false)
  const [status, setStatus] = React.useState<Status>("idle")
  const [liveMessage, setLiveMessage] = React.useState("")
  const [copyNote, setCopyNote] = React.useState("")
  const honeypotRef = React.useRef<HTMLInputElement>(null)
  const lastInquiryRef = React.useRef<{ payload: string; id: string } | null>(null)
  const sendingRef = React.useRef(false)
  const resultHeadingRef = React.useRef<HTMLHeadingElement>(null)
  const readyAreaRef = React.useRef<HTMLTextAreaElement>(null)
  const resultRef = React.useRef<HTMLDivElement>(null)
  const formRef = React.useRef<HTMLFormElement>(null)
  const checkRef = React.useRef<HTMLSpanElement>(null)
  const leavingRef = React.useRef(false)
  const valuesRef = React.useRef(values)
  valuesRef.current = values
  const shownErrors = React.useRef<Errors>({})
  const failed = usePresence<HTMLDivElement>(status === "failed")

  React.useEffect(() => {
    openedAtRef.current = performance.now()
  }, [])

  // Note a plan chosen before or after hydration.
  React.useEffect(() => {
    const apply = (id: string | undefined) => {
      if (id && packageLabel(id)) setValues((v) => ({ ...v, packageId: id }))
    }
    apply(window.__selectedPackageId)
    const onSelect = (event: Event) => apply((event as CustomEvent<string>).detail)
    window.addEventListener("package-selected", onSelect)
    return () => window.removeEventListener("package-selected", onSelect)
  }, [])

  React.useEffect(() => {
    if (status === "sent" || status === "ready") resultHeadingRef.current?.focus()
  }, [status])

  // The sent and ready panels animate in. The form animates back in when
  // the visitor goes back to edit.
  const firstRender = React.useRef(true)
  React.useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const el = status === "sent" || status === "ready" ? resultRef.current : status === "idle" ? formRef.current : null
    if (el && leavingRef.current) {
      leavingRef.current = false
      enter(el, IN_FROM(), IN_TO, calmSpring())
    } else if (el && el === resultRef.current) enter(el, IN_FROM(), IN_TO, calmSpring())
    // Message sent: the check mark scales in just after its panel.
    if (status === "sent" && checkRef.current)
      enter(checkRef.current, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1 }, { ...softSpring(), delay: seconds("--motion-duration-fast") })
  }, [status])

  // Field errors animate in when they appear.
  React.useLayoutEffect(() => {
    FIELD_KEYS.forEach((key) => {
      if (errors[key] && !shownErrors.current[key]) {
        const el = errorElement(key)
        if (el) enter(el, { opacity: 0, translate: lift("--space-1") }, IN_TO, calmSpring())
      }
    })
    shownErrors.current = errors
  }, [errors])

  // Hover and press on the form's buttons with Motion (motionKit.ts). Each
  // state renders new buttons, so bind again whenever it changes; binding
  // the same button twice does nothing.
  React.useEffect(() => {
    markMotionReady()
    document.querySelectorAll("#contact-form .ds-button").forEach(bindButton)
  }, [status])

  const update = (key: FieldKey) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    set(key, event.target.value)

  const set = (key: FieldKey, value: string) => {
    const next = { ...values, [key]: value } as Values
    setValues(next)
    if (status === "failed") setStatus("idle")
    // After the first submit, errors clear as soon as the value is fixed.
    // A fixed field's error animates out first, then goes.
    if (!submitted) return
    const nextErrors = validate(next)
    const fixed = FIELD_KEYS.filter((key) => errors[key] && !nextErrors[key])
    const fading = fixed.map(errorElement).filter((el): el is HTMLElement => el !== null)
    if (!fading.length || !motionOK()) {
      setErrors(nextErrors)
      return
    }
    // Keep the fixed fields' errors until they have faded, update the rest.
    setErrors({ ...nextErrors, ...Object.fromEntries(fixed.map((key) => [key, errors[key]])) })
    Promise.all(fading.map((el) => exit(el, { opacity: 0, translate: lift("--space-1") }))).then(() =>
      setErrors(validate(valuesRef.current)),
    )
  }

  // Back to the form from the ready panel: the panel animates out first.
  const backToForm = () => {
    const el = resultRef.current
    leavingRef.current = true
    if (!el || !motionOK()) {
      setStatus("idle")
      return
    }
    exit(el, OUT_TO()).then(() => setStatus("idle"))
  }

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sendingRef.current) return
    setSubmitted(true)
    if (honeypotRef.current?.value) return

    const found = validate(values)
    setErrors(found)
    const firstInvalid = FIELD_KEYS.find((key) => found[key])
    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus()
      return
    }

    if (!endpoint) {
      setStatus("ready")
      return
    }

    sendingRef.current = true
    setStatus("sending")
    setLiveMessage(form.sending)
    try {
      const inquiry = {
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
        plan,
      }
      let body = JSON.stringify({ ...inquiry, _subject: form.subject })
      if (sameSite) {
        const details = { ...inquiry, packageId: values.packageId }
        const payload = JSON.stringify(details)
        if (lastInquiryRef.current?.payload !== payload) {
          lastInquiryRef.current = { payload, id: crypto.randomUUID() }
        }
        body = JSON.stringify({
          ...details,
          id: lastInquiryRef.current.id,
          website: honeypotRef.current?.value ?? "",
          elapsed: Math.round(performance.now() - openedAtRef.current),
          token: await turnstile.token(),
        })
      }
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body,
      }).finally(() => {
        if (sameSite) turnstile.renew()
      })
      if (!response.ok) throw new Error(`Status ${response.status}`)
      setLiveMessage("")
      setStatus("sent")
    } catch {
      setLiveMessage("")
      setStatus("failed")
    } finally {
      sendingRef.current = false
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
        <div ref={resultRef} className="form-result" style={panelStyle(theme.colors.semantic.success.soft, theme.colors.text.secondary)}>
          <div style={{ display: "flex", alignItems: "center", gap: theme.spacing[3] }}>
            <span ref={checkRef} aria-hidden="true" style={{ display: "inline-flex", color: theme.colors.semantic.success.strong }}>
              <SystemIcon size="md">
                <Check />
              </SystemIcon>
            </span>
            <h3 ref={resultHeadingRef} tabIndex={-1} style={{ margin: 0, outline: "none" }}>
              <Text variant="h3" as="span">
                {form.sentHeading}
              </Text>
            </h3>
          </div>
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
        <div ref={resultRef} className="form-result" style={{ display: "grid", gap: theme.spacing[4] }}>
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
            rows={8}
            id="contact-ready"
          />
          <div className="button-row">
            <Button onClick={onCopy}>{form.copy}</Button>
            <Button variant="secondary" onClick={backToForm}>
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
        ref={formRef}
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
        {plan ? (
          <p className="form-plan">
            <span>
              {form.plan.label}: <strong>{plan}</strong>
            </span>
            <button
              type="button"
              className="form-plan__remove"
              aria-label={`${form.plan.remove}: ${plan}`}
              onClick={() => {
                window.__selectedPackageId = undefined
                setValues((v) => ({ ...v, packageId: "" }))
                document.getElementById(FIELD_IDS.message)?.focus()
              }}
            >
              <SystemIcon size="sm">
                <X />
              </SystemIcon>
            </button>
          </p>
        ) : null}
        <TextareaField
          id={FIELD_IDS.message}
          name="message"
          label={form.message.label}
          placeholder={form.message.placeholder}
          helper={form.message.helper}
          required
          value={values.message}
          onChange={update("message")}
          error={errors.message}
          announceError={submitted && Boolean(errors.message) && !errors.name && !errors.email}
        />
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor="contact-website">{form.honeypot}</label>
          <input ref={honeypotRef} id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        {sameSite && props.turnstileSiteKey ? <div ref={turnstile.ref} className="form-turnstile" /> : null}
        {/* The send failure sits right next to the button that failed and is
            tied to it, so focus on the button reads it again. */}
        <div className="form-submit">
          <Button
            type="submit"
            fullWidth="always"
            loading={status === "sending"}
            aria-describedby={status === "failed" ? FIELD_IDS.failed : undefined}
            icon={<ArrowUpRight />}
          >
            {form.submit}
          </Button>
          <HelperText>
            <Link href={PRIVACY_HREF}>{form.privacyNotice.link}</Link>
            {form.privacyNotice.rest}
          </HelperText>
          {failed.mounted ? (
            <div
              ref={failed.ref}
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
